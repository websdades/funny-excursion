<?php
/**
 * Read-only catalog feed for the public site's static JavaScript pages.
 * It deliberately fails closed: the static site keeps rendering its own data
 * if the database or dashboard is unavailable.
 */
require_once __DIR__ . '/bootstrap.php';

use FunnyExcursions\Admin\Core\Database;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60, stale-while-revalidate=300');

$language = strtolower((string)($_GET['lang'] ?? 'en'));
if (!in_array($language, ['en', 'fr', 'es', 'de'], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Unsupported language']);
    exit;
}

try {
    $rows = Database::fetchAll(
        "SELECT p.id, p.legacy_key, p.type_id, p.status, p.image, p.gallery_images, p.duration,
                p.distance, p.pricing_data, p.is_featured, p.sort_order,
                t.language_code, t.slug, t.title, t.short_description, t.description,
                t.highlights, t.includes, t.not_included, t.meta_title, t.meta_description
         FROM products p
         LEFT JOIN product_translations t ON t.product_id = p.id AND t.language_code = :language
         WHERE (p.status = 'published' AND t.language_code IS NOT NULL)
            OR (p.status = 'archived' AND p.legacy_key IS NOT NULL)
         ORDER BY p.sort_order, p.id",
        ['language' => $language]
    );

    $products = [];
    foreach ($rows as $row) {
        $key = $row['legacy_key'] ?: $row['id'];
        if ($row['status'] === 'archived') {
            $products[] = ['id' => $row['id'], 'key' => $key, 'type' => $row['type_id'], 'slug' => $row['slug'], 'isLegacy' => (bool)$row['legacy_key'], 'status' => 'archived'];
            continue;
        }
        $pricing = json_decode((string)$row['pricing_data'], true);
        $imageUrl = static function (?string $path): string {
            $path = trim((string)$path);
            if ($path === '') return '';
            if (preg_match('#^https?://#i', $path)) return $path;

            $relative = ltrim(str_replace('\\', '/', $path), '/');
            if (!preg_match('#^(images|uploads|wp-content)/#i', $relative)) $relative = 'images/' . $relative;
            $absolute = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $relative);
            return is_file($absolute) ? projectUrl($relative) : '';
        };
        $galleryImages = json_decode((string)$row['gallery_images'], true) ?: [];
        if (!is_array($galleryImages)) $galleryImages = [];
        $products[] = [
            'id' => $row['id'],
            'key' => $key,
            'type' => $row['type_id'],
            'slug' => $row['slug'],
            'isLegacy' => (bool)$row['legacy_key'],
            'status' => $row['status'],
            'title' => $row['title'],
            'tag' => $row['short_description'] ?: '',
            'description' => $row['type_id'] === 'blog'
                ? sanitizeBlogHtml((string)($row['description'] ?: $row['short_description']))
                : ($row['description'] ?: $row['short_description']),
            'image' => $imageUrl($row['image'] ?? null),
            'gallery' => array_values(array_filter(array_map($imageUrl, $galleryImages))),
            'duration' => $row['duration'] ?: '',
            'distance' => $row['distance'] ?: '',
            'pricing' => is_array($pricing) ? $pricing : [],
            'highlights' => json_decode((string)$row['highlights'], true) ?: [],
            'includes' => json_decode((string)$row['includes'], true) ?: [],
            'notIncluded' => json_decode((string)$row['not_included'], true) ?: [],
            'metaTitle' => $row['meta_title'] ?: $row['title'],
            'metaDescription' => $row['meta_description'] ?: $row['short_description'],
            'sortOrder' => (int)$row['sort_order'],
        ];
    }

    echo json_encode(['language' => $language, 'products' => $products], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
} catch (Throwable $error) {
    http_response_code(503);
    echo json_encode(['error' => 'Catalog temporarily unavailable']);
}
