<?php
/**
 * Product Controller
 * Handles CRUD operations for all product types
 */

namespace FunnyExcursions\Admin\Controllers;

use FunnyExcursions\Admin\Core\Database;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Csrf;
use FunnyExcursions\Admin\Core\Helpers;

class ProductController
{
    private $validTypes = ['excursion', 'desert_tour', 'activity', 'blog'];
    
    public function __construct()
    {
        Auth::requireRole('super_admin', 'admin', 'editor');
    }
    
    /**
     * Store a new product
     */
    public function store(string $type): void
    {
        Csrf::requireValid();
        
        if (!in_array($type, $this->validTypes)) {
            Flash::error('Invalid product type');
            Helpers::redirect(route($this->productListPath($type)));
        }
        
        $data = $_POST;
        $translations = $data['translations'] ?? [];
        $missingLanguages = $this->missingLanguages($translations);
        
        // Validate required fields
        $errors = $this->validateProduct($data, $translations, $type, true);
        if (!empty($errors)) {
            setOld($data);
            foreach ($errors as $error) {
                Flash::error($error);
            }
            Helpers::redirect(route($this->productListPath($type) . '/create'));
        }
        
        // Generate ID if not provided
        $id = $data['id'] ?? $this->generateNextId($type);
        
        // Check ID uniqueness
        if (Database::fetch("SELECT id FROM products WHERE id = :id", ['id' => $id])) {
            Flash::error('Product ID already exists');
            Helpers::redirect(route($this->productListPath($type) . '/create'));
        }
        
        // Handle image upload
        try {
            $imagePath = $this->handleImageUpload('image');
            $gallery = $this->handleGalleryUpload();
        } catch (\Throwable $e) {
            Flash::error('Image upload failed: ' . $e->getMessage());
            Helpers::redirect(route($this->productListPath($type) . '/create'));
        }
        
        try {
            Database::beginTransaction();
            
            // Insert product
            $productData = [
                'id' => $id,
                'type_id' => $type,
                'slug' => $data['slug'] ?? $this->slugify($translations['en']['title'] ?? ''),
                'status' => $data['status'] ?? 'draft',
                'sort_order' => (int)($data['sort_order'] ?? 0),
                'is_featured' => (string)($data['is_featured'] ?? '0') === '1' ? 1 : 0,
                'image' => $imagePath,
                'gallery_images' => json_encode($gallery),
            ];
            
            // Add type-specific fields
            if ($type !== 'blog') {
                $productData['pricing_data'] = json_encode($this->pricingData($type, $data), JSON_UNESCAPED_UNICODE);
                $productData['duration'] = (string)($data['duration'] ?? '');
            }
            
            Database::insert('products', $productData);
            
            // Insert translations
            foreach ($translations as $langCode => $translation) {
                if (empty($translation['title']) || empty($translation['slug'])) {
                    continue; // Skip empty translations
                }
                
                $translationData = [
                    'product_id' => $id,
                    'language_code' => $langCode,
                    'title' => $translation['title'],
                    'slug' => $translation['slug'],
                    'tagline' => $translation['short_description'] ?? '',
                    'short_description' => $translation['short_description'] ?? '',
                    'description' => $type === 'blog'
                        ? \sanitizeBlogHtml((string)($translation['description'] ?? ''))
                        : ($translation['description'] ?? ''),
                    'highlights' => json_encode($this->lines($translation['highlights'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'includes' => json_encode($this->lines($translation['includes'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'not_included' => json_encode($this->lines($translation['excludes'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'meta_title' => $translation['meta_title'] ?? '',
                    'meta_description' => $translation['meta_description'] ?? '',
                ];
                
                Database::insert('product_translations', $translationData);
            }
            
            Database::commit();

            if ($missingLanguages) {
                Flash::warning('Saved as a draft. Complete all four language versions before publishing: ' . implode(', ', $missingLanguages));
            }
            
            Flash::success("$type created successfully");
            Helpers::redirect(route($this->productListPath($type)));
            
        } catch (\Exception $e) {
            Database::rollBack();
            // Clean up uploaded files on error
            if ($imagePath) {
                $imageFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $imagePath);
                if (is_file($imageFile)) @unlink($imageFile);
            }
            foreach ($gallery as $img) {
                $galleryFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $img);
                if (is_file($galleryFile)) @unlink($galleryFile);
            }
            error_log('Product creation failed: ' . $e->getMessage());
            if (str_contains($e->getMessage(), 'uk_slug_lang')) {
                Flash::error('That translated URL slug is already used in the same language. Choose a different slug.');
            } elseif (str_contains($e->getMessage(), 'uk_slug')) {
                Flash::error('That English URL slug is already used by another product. Choose a different slug.');
            } else {
                Flash::error('Failed to create product. Check the details and try again.');
            }
            Helpers::redirect(route($this->productListPath($type) . '/create'));
        }
    }
    
    /**
     * Update an existing product
     */
    public function update(string $type, string $id): void
    {
        Csrf::requireValid();
        
        if (!in_array($type, $this->validTypes)) {
            Flash::error('Invalid product type');
            Helpers::redirect(route($this->productListPath($type)));
        }
        
        $product = Database::fetch("SELECT * FROM products WHERE id = :id AND type_id = :type", [
            'id' => $id,
            'type' => $type
        ]);
        
        if (!$product) {
            http_response_code(404);
            exit('Product not found');
        }
        
        $data = $_POST;
        $translations = $data['translations'] ?? [];
        $existingTranslations = Database::fetchAll(
            'SELECT * FROM product_translations WHERE product_id = :id',
            ['id' => $id]
        );
        $existingTranslationsByLanguage = [];
        foreach ($existingTranslations as $existingTranslation) {
            $language = $existingTranslation['language_code'];
            $saved = [
                'title' => $existingTranslation['title'] ?? '',
                'slug' => $existingTranslation['slug'] ?? '',
                'short_description' => $existingTranslation['short_description'] ?? $existingTranslation['tagline'] ?? '',
                'description' => $existingTranslation['description'] ?? '',
                'highlights' => $existingTranslation['highlights'] ?? [],
                'includes' => $existingTranslation['includes'] ?? [],
                'excludes' => $existingTranslation['not_included'] ?? [],
                'meta_title' => $existingTranslation['meta_title'] ?? '',
                'meta_description' => $existingTranslation['meta_description'] ?? '',
            ];
            foreach (['highlights', 'includes', 'excludes'] as $lineField) {
                if (is_string($saved[$lineField])) {
                    $decodedLines = json_decode($saved[$lineField], true);
                    if (is_array($decodedLines)) $saved[$lineField] = $decodedLines;
                }
            }
            $existingTranslationsByLanguage[$language] = $saved;
        }
        if (!is_array($translations)) $translations = [];
        foreach ($existingTranslationsByLanguage as $language => $saved) {
            $submitted = is_array($translations[$language] ?? null) ? $translations[$language] : [];
            // Keep required saved text when an older form or an incomplete tab
            // submits an empty value; users can replace it, but not erase it by accident.
            foreach (['title', 'slug', 'description'] as $requiredField) {
                if (trim((string)($submitted[$requiredField] ?? '')) === '' && trim((string)($saved[$requiredField] ?? '')) !== '') {
                    unset($submitted[$requiredField]);
                }
            }
            $translations[$language] = array_replace($saved, $submitted);
        }
        // Older products may keep their English URL only in products.slug.
        // Use it as a fallback so editing other fields does not require re-entry.
        if (empty($translations['en']['slug']) && !empty($product['slug'])) {
            $translations['en']['slug'] = $product['slug'];
        }
        $data['translations'] = $translations;
        $missingLanguages = $this->missingLanguages($translations);
        
        // Validate
        $wasPublished = ($product['status'] ?? '') === 'published';
        $errors = $this->validateProduct($data, $translations, $type, false, $wasPublished);
        if (!empty($errors)) {
            setOld($data);
            foreach ($errors as $error) {
                Flash::error($error);
            }
            Helpers::redirect(route($this->productListPath($type) . '/{id}/edit', ['id' => $id]));
        }
        
        // Handle image upload
        $imagePath = $product['image'];
        $previousImage = $imagePath;
        $newImagePath = null;
        try {
            if (isset($data['remove_image']) && $data['remove_image']) {
                $imagePath = null;
            } elseif (isset($_FILES['image']) && $_FILES['image']['error'] !== UPLOAD_ERR_NO_FILE) {
                $imagePath = $this->handleImageUpload('image');
                $newImagePath = $imagePath;
            }
            $gallery = $this->handleGalleryUpload(json_decode($product['gallery_images'] ?? '[]', true) ?: []);
        } catch (\Throwable $e) {
            Flash::error('Image upload failed: ' . $e->getMessage());
            setOld($data);
            Helpers::redirect(route($this->productListPath($type) . '/{id}/edit', ['id' => $id]));
        }
        
        try {
            Database::beginTransaction();
            
            // Update product
            $productData = [
                'status' => $data['status'] ?? 'draft',
                'sort_order' => (int)($data['sort_order'] ?? 0),
                'is_featured' => (string)($data['is_featured'] ?? '0') === '1' ? 1 : 0,
                'image' => $imagePath,
                'gallery_images' => json_encode($gallery),
            ];
            
            if ($type !== 'blog') {
                $existingPricing = json_decode($product['pricing_data'] ?? '{}', true);
                if (!is_array($existingPricing)) $existingPricing = [];
                $productData['pricing_data'] = json_encode($this->pricingData($type, $data, $existingPricing), JSON_UNESCAPED_UNICODE);
                $productData['duration'] = (string)($data['duration'] ?? '');
            }
            
            Database::update('products', $productData, 'id = :id', ['id' => $id]);
            
            // Update translations
            $existingLangs = array_column($existingTranslations, 'language_code');
            
            foreach ($translations as $langCode => $translation) {
                if (empty($translation['title']) || empty($translation['slug'])) {
                    // An empty form field must never erase an existing translation.
                    continue;
                }
                
                $translationData = [
                    'title' => $translation['title'],
                    'slug' => $translation['slug'],
                    'tagline' => $translation['short_description'] ?? '',
                    'short_description' => $translation['short_description'] ?? '',
                    'description' => $type === 'blog'
                        ? \sanitizeBlogHtml((string)($translation['description'] ?? ''))
                        : ($translation['description'] ?? ''),
                    'highlights' => json_encode($this->lines($translation['highlights'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'includes' => json_encode($this->lines($translation['includes'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'not_included' => json_encode($this->lines($translation['excludes'] ?? ''), JSON_UNESCAPED_UNICODE),
                    'meta_title' => $translation['meta_title'] ?? '',
                    'meta_description' => $translation['meta_description'] ?? '',
                ];
                
                if (in_array($langCode, $existingLangs)) {
                    Database::update('product_translations', $translationData, 
                        'product_id = :id AND language_code = :lang', 
                        ['id' => $id, 'lang' => $langCode]
                    );
                } else {
                    $translationData['product_id'] = $id;
                    $translationData['language_code'] = $langCode;
                    Database::insert('product_translations', $translationData);
                }
            }
            
            Database::commit();

            if ($previousImage && $previousImage !== $imagePath) {
                $oldImageFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $previousImage);
                if (is_file($oldImageFile)) @unlink($oldImageFile);
            }

            if ($missingLanguages && ($data['status'] ?? 'draft') !== 'published') {
                Flash::warning('Saved as a draft. Complete all four language versions before publishing: ' . implode(', ', $missingLanguages));
            }
            
            Flash::success("$type updated successfully");
            Helpers::redirect(route($this->productListPath($type)));
            
        } catch (\Exception $e) {
            Database::rollBack();
            if ($newImagePath) {
                $newImageFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $newImagePath);
                if (is_file($newImageFile)) @unlink($newImageFile);
            }
            Flash::error('Failed to update product: ' . $e->getMessage());
            setOld($data);
            Helpers::redirect(route($this->productListPath($type) . '/{id}/edit', ['id' => $id]));
        }
    }
    
    /** Archive a product so it can be restored later. */
    public function archive(string $type, string $id): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        
        Csrf::requireValid();
        Auth::requireRole('super_admin', 'admin');
        
        if (!in_array($type, $this->validTypes, true)) {
            http_response_code(400);
            exit('Invalid product type');
        }
        
        $product = Database::fetch("SELECT * FROM products WHERE id = :id AND type_id = :type", [
            'id' => $id,
            'type' => $type
        ]);
        
        if (!$product) {
            http_response_code(404);
            exit('Product not found');
        }
        
        try {
            Database::beginTransaction();
            
            Database::update('products', ['status' => 'archived'], 'id = :id', ['id' => $id]);
            Database::commit();
            Flash::success('Product archived. You can restore it by changing its status.');
        } catch (\Throwable $e) {
            Database::rollBack();
            error_log('Product archive failed: ' . $e->getMessage());
            Flash::error('Could not archive this product. Please try again.');
        }

        Helpers::redirect(route($this->productListPath($type)));
    }

    /** Permanently remove a product and its translations. */
    public function delete(string $type, string $id): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }

        Csrf::requireValid();
        Auth::requireRole('super_admin', 'admin');

        if (!in_array($type, $this->validTypes, true)) {
            http_response_code(400);
            exit('Invalid product type');
        }

        $product = Database::fetch(
            'SELECT id FROM products WHERE id = :id AND type_id = :type',
            ['id' => $id, 'type' => $type]
        );
        if (!$product) {
            Flash::error('Product not found.');
            Helpers::redirect(route($this->productListPath($type)));
        }

        try {
            Database::beginTransaction();
            Database::delete('product_translations', 'product_id = :id', ['id' => $id]);
            Database::delete('products', 'id = :id AND type_id = :type', ['id' => $id, 'type' => $type]);
            Database::commit();

            Flash::success('Product permanently deleted. Existing bookings were kept.');
        } catch (\Throwable $e) {
            Database::rollBack();
            error_log('Product deletion failed: ' . $e->getMessage());
            Flash::error('Could not delete this product. Please try again.');
        }

        Helpers::redirect(route($this->productListPath($type)));
    }

    private function productListPath(string $type): string
    {
        return [
            'excursion' => 'excursions',
            'desert_tour' => 'desert-tours',
            'activity' => 'activities',
            'blog' => 'blog',
        ][$type] ?? 'excursions';
    }
    
    /**
     * Reorder product
     */
    public function reorder(string $type): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        
        Csrf::requireValid();
        Auth::requireRole('super_admin', 'admin', 'editor');
        
        $id = $_POST['id'] ?? '';
        $sortOrder = (int)($_POST['sort_order'] ?? 0);
        
        if (!$id) {
            http_response_code(400);
            exit('Missing ID');
        }
        
        $product = Database::fetch("SELECT id FROM products WHERE id = :id AND type_id = :type", [
            'id' => $id,
            'type' => $type
        ]);
        
        if (!$product) {
            http_response_code(404);
            exit('Product not found');
        }
        
        Database::update('products', ['sort_order' => $sortOrder], 'id = :id', ['id' => $id]);
        
        if (isset($_SERVER['HTTP_X_REQUESTED_WITH']) && $_SERVER['HTTP_X_REQUESTED_WITH'] === 'XMLHttpRequest') {
            Helpers::jsonResponse(['success' => true]);
        }
        
        Helpers::redirect(route($this->productListPath($type)));
    }
    
    /**
     * Validate product data
     */
    private function validateProduct(array $data, array $translations, string $type, bool $isCreate, bool $wasPublished = false): array
    {
        $errors = [];
        
        // Validate ID on create
        if ($isCreate) {
            $id = $data['id'] ?? '';
            if (empty($id)) {
                $errors[] = 'Product ID is required';
            } elseif (!preg_match('/^[A-Z]{3,4}-\d{3,}$/', $id)) {
                $errors[] = 'Product ID must be in format EXC-001, DES-001, ACT-001, or BLOG-001';
            }
            
            $slug = $data['slug'] ?? '';
            if (empty($slug)) {
                $errors[] = 'URL slug is required';
            } elseif (!preg_match('/^[a-z0-9-]+$/', $slug)) {
                $errors[] = 'URL slug must contain only lowercase letters, numbers, and hyphens';
            } elseif (Database::fetch('SELECT id FROM products WHERE slug = :slug', ['slug' => $slug])) {
                $errors[] = 'English URL slug "' . $slug . '" is already used by another product. Choose a different slug.';
            }
        }
        
        // Validate English translation (required)
        $enTranslation = $translations['en'] ?? [];
        $requiresCompleteEnglish = $isCreate || (($data['status'] ?? 'draft') === 'published' && !$wasPublished);
        if ($requiresCompleteEnglish && empty($enTranslation['title'])) {
            $errors[] = 'English title is required';
        }
        if ($requiresCompleteEnglish && empty($enTranslation['slug'])) {
            $errors[] = 'English slug is required';
        }

        $productId = $isCreate ? null : ($data['id'] ?? null);
        foreach ($translations as $language => $translation) {
            $translationSlug = trim((string)($translation['slug'] ?? ''));
            if ($translationSlug === '') continue;
            if (!preg_match('/^[a-z0-9-]+$/', $translationSlug)) {
                $errors[] = strtoupper((string)$language) . ' slug must contain only lowercase letters, numbers, and hyphens';
                continue;
            }

            $sql = 'SELECT product_id FROM product_translations WHERE slug = :slug AND language_code = :language';
            $params = ['slug' => $translationSlug, 'language' => $language];
            if ($productId) {
                $sql .= ' AND product_id <> :product_id';
                $params['product_id'] = $productId;
            }
            if (Database::fetch($sql, $params)) {
                $errors[] = strtoupper((string)$language) . ' slug "' . $translationSlug . '" is already used. Choose a different slug.';
            }
        }

        if (($data['status'] ?? 'draft') === 'published' && !$wasPublished) {
            $missing = $this->missingLanguages($translations);
            if ($missing) {
                $errors[] = 'Publishing is blocked until title, URL slug, and description are complete in: ' . implode(', ', $missing);
            }
        }
        
        // Validate type-specific fields
        if ($type !== 'blog') {
            $price = (float)($data['price'] ?? 0);
            if ($price <= 0) {
                $errors[] = 'Price must be greater than 0';
            }
            
            if (trim((string)($data['duration'] ?? '')) === '') $errors[] = 'Duration is required';
        }
        
        return $errors;
    }
    
    /**
     * Generate next available ID for type
     */
    private function generateNextId(string $type): string
    {
        $prefixes = [
            'excursion' => 'EXC',
            'desert_tour' => 'DES',
            'activity' => 'ACT',
            'blog' => 'BLOG',
        ];
        
        $prefix = $prefixes[$type] ?? 'PRD';
        $ids = Database::fetchAll("SELECT id FROM products WHERE type_id = :type", ['type' => $type]);
        $max = 0;
        foreach ($ids as $row) {
            if (preg_match('/-(\d+)$/', $row['id'], $match)) $max = max($max, (int)$match[1]);
        }
        return $prefix . '-' . sprintf('%03d', $max + 1);
    }
    
    /**
     * Handle image upload
     */
    private function handleImageUpload(string $fieldName): ?string
    {
        if (!isset($_FILES[$fieldName]) || $_FILES[$fieldName]['error'] === UPLOAD_ERR_NO_FILE) {
            return null;
        }
        
        $file = $_FILES[$fieldName];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            throw new \Exception('The upload did not complete. Please try a smaller image.');
        }
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        $maxSize = 5 * 1024 * 1024; // 5MB

        $detectedType = (new \finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
        if (!in_array($detectedType, $allowedTypes, true)) {
            throw new \Exception('Invalid file type. Only JPG, PNG, and WebP are allowed.');
        }
        
        if ($file['size'] > $maxSize) {
            throw new \Exception('File size exceeds 5MB limit.');
        }
        
        $ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$detectedType];
        $filename = 'product_' . bin2hex(random_bytes(8)) . '.' . $ext;
        $uploadDir = __DIR__ . '/../../images/products/';
        
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        
        $destination = $uploadDir . $filename;
        
        if (!move_uploaded_file($file['tmp_name'], $destination)) {
            throw new \Exception('Failed to upload file.');
        }
        
        return 'images/products/' . $filename;
    }
    
    /**
     * Handle gallery upload
     */
    private function handleGalleryUpload(array $existing = []): array
    {
        $gallery = [];

        // The submitted list is authoritative so removed images stay removed.
        // If an older form did not send the marker/list, keep the stored images.
        $submittedGallery = $_POST['gallery'] ?? null;
        $galleryValues = is_array($submittedGallery)
            ? $submittedGallery
            : ((isset($_POST['gallery_submitted']) || array_key_exists('gallery', $_POST)) ? [] : $existing);
        $projectRoot = realpath(PROJECT_ROOT);

        foreach ($galleryValues as $value) {
            if (!is_string($value) || $value === '') continue;
            if (str_starts_with($value, 'data:')) {
                $gallery[] = $this->saveDataUrlImage($value);
                continue;
            }

            $relative = str_replace('\\', '/', $value);
            if (str_starts_with($relative, '/') || preg_match('#(^|/)\.\.(/|$)#', $relative)) continue;
            $absolute = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $relative);
            $resolved = realpath($absolute);
            if ($resolved && $projectRoot && str_starts_with(strtolower($resolved), strtolower($projectRoot . DIRECTORY_SEPARATOR))) {
                $gallery[] = $relative;
            }
        }

        return $gallery;
    }
    
    /**
     * Save data URL as image file
     */
    private function saveDataUrlImage(string $dataUrl): string
    {
        if (!preg_match('/^data:image\/(jpeg|png|webp);base64,(.+)$/', $dataUrl, $matches)) {
            throw new \Exception('Invalid image data');
        }
        
        $ext = $matches[1] === 'jpeg' ? 'jpg' : $matches[1];
        $data = base64_decode($matches[2]);
        
        $filename = 'gallery_' . bin2hex(random_bytes(8)) . '.' . $ext;
        $uploadDir = __DIR__ . '/../../images/products/';
        
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        
        $destination = $uploadDir . $filename;
        file_put_contents($destination, $data);
        
        return 'images/products/' . $filename;
    }
    
    /**
     * Slugify string
     */
    private function slugify(string $text): string
    {
        $text = preg_replace('~[^\pL\d]+~u', '-', $text);
        $text = iconv('utf-8', 'us-ascii//TRANSLIT', $text);
        $text = preg_replace('~[^-\w]+~', '', $text);
        $text = trim($text, '-');
        $text = preg_replace('~-+~', '-', $text);
        $text = strtolower($text);
        
        if (empty($text)) {
            return 'product-' . bin2hex(random_bytes(4));
        }
        
        return $text;
    }

    private function lines(mixed $value): array
    {
        if (is_array($value)) {
            return array_values(array_filter(array_map('trim', $value), static fn($line) => $line !== ''));
        }
        return array_values(array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', (string)$value)), static fn($line) => $line !== ''));
    }

    private function missingLanguages(array $translations): array
    {
        $names = ['en' => 'English', 'fr' => 'French', 'es' => 'Spanish', 'de' => 'German'];
        $missing = [];
        foreach ($names as $code => $name) {
            $t = $translations[$code] ?? [];
            if (trim((string)($t['title'] ?? '')) === '' || trim((string)($t['slug'] ?? '')) === '' || trim((string)($t['description'] ?? '')) === '') {
                $missing[] = $name;
            }
        }
        return $missing;
    }

    private function pricingData(string $type, array $data, array $existing = []): array
    {
        $pricing = $existing;
        $amount = max(0, (float)($data['price'] ?? 0));
        if ($type === 'activity') {
            if (array_key_exists('price', $data)) $pricing['person'] = $amount;
            if (!is_array($pricing['transport'] ?? null)) $pricing['transport'] = ['type' => 'none'];
        } else {
            if (array_key_exists('price', $data)) {
                $private = is_array($pricing['private'] ?? null) ? $pricing['private'] : [];
                $private['amount'] = $amount;
                $private['per'] = $private['per'] ?? 'trip';
                $pricing['private'] = $private;
            }
            if (array_key_exists('price_group', $data)) {
                $group = max(0, (float)$data['price_group']);
                if ($group > 0) {
                    $groupPricing = is_array($pricing['group'] ?? null) ? $pricing['group'] : [];
                    $groupPricing['amount'] = $group;
                    $groupPricing['per'] = $groupPricing['per'] ?? 'person';
                    $pricing['group'] = $groupPricing;
                } else {
                    $pricing['group'] = null;
                }
            }
        }

        if (array_key_exists('max_guests', $data)) {
            if (trim((string)$data['max_guests']) === '') unset($pricing['max_guests']);
            else $pricing['max_guests'] = max(1, (int)$data['max_guests']);
        }
        if (array_key_exists('pickup_areas', $data)) {
            if (trim((string)$data['pickup_areas']) === '') unset($pricing['pickup_areas']);
            else $pricing['pickup_areas'] = trim((string)$data['pickup_areas']);
        }
        if (array_key_exists('pickup_included', $data)) {
            $pickupIncluded = (string)$data['pickup_included'] === '1';
            $previousPickupIncluded = array_key_exists('pickup_included', $existing)
                ? (bool)$existing['pickup_included']
                : ($type === 'activity'
                    ? (($existing['transport']['type'] ?? 'none') === 'free')
                    : true);
            $pricing['pickup_included'] = $pickupIncluded;
            // The checkbox cannot represent options/contact transport modes; preserve those
            // unless the administrator actually changes the checkbox state.
            if ($type === 'activity' && $pickupIncluded !== $previousPickupIncluded) {
                $pricing['transport'] = ['type' => $pickupIncluded ? 'free' : 'none'];
            }
        }

        return $pricing;
    }
}
