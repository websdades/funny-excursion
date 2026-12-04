<?php
/**
 * Product Form View (Create/Edit)
 * @var array|null $product
 * @var array $translationsByLang
 * @var array $languages
 * @var string $action
 * @var string $currentPage
 * @var string $title
 * @var string $description
 * @var array $breadcrumbs
 */

$isEdit = $product !== null;
$typeLabels = [
    'excursion' => 'Excursion',
    'desert_tour' => 'Desert Tour',
    'activity' => 'Activity',
    'blog' => 'Blog Post',
];
$type = $product['type_id'] ?? $currentPage;
$typeLabel = $typeLabels[$type] ?? 'Product';
$idPrefix = $type === 'excursion' ? 'EXC' : ($type === 'desert_tour' ? 'DES' : ($type === 'activity' ? 'ACT' : 'BLOG'));
$newId = $isEdit ? '' : \generateId($idPrefix);
$pricing = json_decode($product['pricing_data'] ?? '[]', true) ?: [];
$productImageUrl = $isEdit && is_array($product) ? adminProductImage($product) : '';
$mainPrice = $type === 'activity' ? ($pricing['person'] ?? '') : ($pricing['private']['amount'] ?? '');
$groupPrice = $pricing['group']['amount'] ?? '';
$existingTransport = is_array($pricing['transport'] ?? null) ? $pricing['transport'] : [];
$defaultPickupIncluded = $type === 'activity'
    ? (($existingTransport['type'] ?? 'none') === 'free')
    : true;
$pickupIncludedValue = old('pickup_included', $pricing['pickup_included'] ?? $defaultPickupIncluded);
$formLines = static function ($value): string {
    if (is_array($value)) return implode("\n", $value);
    $decoded = json_decode((string)$value, true);
    return is_array($decoded) ? implode("\n", $decoded) : (string)$value;
};
?>

<form method="POST" action="<?= e($action) ?>" enctype="multipart/form-data" class="space-y-6" id="product-form">
    <?= csrf_field() ?>
    <input type="hidden" name="gallery_submitted" value="1">
    <?php if ($isEdit): ?>
        <input type="hidden" name="id" value="<?= e($product['id']) ?>">
    <?php endif; ?>
    
    <!-- Product ID (only on create) -->
    <?php if (!$isEdit): ?>
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Product Identity</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="id" class="block text-sm font-semibold text-ink mb-1.5">Unique ID <span class="text-brand">*</span></label>
                    <input type="text" id="id" name="id" required
                           value="<?= e(old('id', $newId)) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition font-mono text-sm"
                           placeholder="<?= $type === 'excursion' ? 'EXC-001' : ($type === 'desert_tour' ? 'DES-001' : ($type === 'activity' ? 'ACT-001' : 'BLOG-001')) ?>"
                           pattern="[A-Z]{3,4}-\d{3,}">
                    <p class="mt-1 text-xs text-slate2">Format: EXC-001, DES-001, ACT-001, or BLOG-001. Must be unique.</p>
                </div>
                <div>
                    <label for="slug" class="block text-sm font-semibold text-ink mb-1.5">URL Slug (EN) <span class="text-brand">*</span></label>
                    <input type="text" id="slug" name="slug" required
                           value="<?= e(old('slug')) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                           placeholder="marrakech-atlas-mountains"
                           pattern="[a-z0-9-]+">
                    <p class="mt-1 text-xs text-slate2">Lowercase, hyphens only. Used in URLs.</p>
                </div>
            </div>
        </div>
    <?php endif; ?>
    
    <!-- Main Settings -->
    <div class="bg-white rounded-2xl border border-line p-6">
        <h3 class="font-display text-lg font-bold text-ink mb-4">General Settings</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label for="status" class="block text-sm font-semibold text-ink mb-1.5">Status</label>
                <select id="status" name="status" class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                    <option value="draft" <?= (old('status', $product['status'] ?? 'draft')) === 'draft' ? 'selected' : '' ?>>Draft</option>
                    <option value="published" <?= (old('status', $product['status'] ?? '')) === 'published' ? 'selected' : '' ?>>Published</option>
                    <option value="archived" <?= (old('status', $product['status'] ?? '')) === 'archived' ? 'selected' : '' ?>>Archived</option>
                </select>
            </div>
            <div>
                <label for="sort_order" class="block text-sm font-semibold text-ink mb-1.5">Display Order</label>
                <input type="number" id="sort_order" name="sort_order" min="0" max="9999"
                       value="<?= e(old('sort_order', $product['sort_order'] ?? 0)) ?>"
                       class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
            </div>
            <div>
                <label for="is_featured" class="block text-sm font-semibold text-ink mb-1.5">Featured</label>
                <div class="flex items-center gap-2">
                    <input type="hidden" name="is_featured" value="0">
                    <input type="checkbox" id="is_featured" name="is_featured" value="1"
                           <?= old('is_featured', $product['is_featured'] ?? false) ? 'checked' : '' ?>
                           class="w-4 h-4 rounded border-line text-brand focus:ring-brand">
                    <label for="is_featured" class="text-sm text-slate2">Show in featured section</label>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Main Image -->
    <div class="bg-white rounded-2xl border border-line p-6">
        <h3 class="font-display text-lg font-bold text-ink mb-4">Main Image</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="md:col-span-2">
                <label for="image" class="block text-sm font-semibold text-ink mb-1.5">Upload Image</label>
                <input type="file" id="image" name="image" accept="image/*"
                       class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand file:text-white file:font-medium hover:file:bg-brand-600 transition">
                <p class="mt-1 text-xs text-slate2">JPG, PNG, WebP. Max 5MB. Recommended: 1200x800px</p>
            </div>
            <div>
                <label class="block text-sm font-semibold text-ink mb-1.5">Current Image</label>
                <?php if ($productImageUrl !== ''): ?>
                    <div class="relative">
                        <img src="<?= e($productImageUrl) ?>" alt="<?= e($translationsByLang['en']['title'] ?? '') ?>" class="w-full h-32 object-cover rounded-xl border border-line">
                        <div class="absolute top-2 right-2">
                            <input type="checkbox" name="remove_image" id="remove_image" value="1" class="sr-only peer">
                            <label for="remove_image" class="bg-red-600 text-white px-2 py-1 rounded text-xs font-medium hover:bg-red-700 cursor-pointer peer-checked:bg-red-700">Remove</label>
                        </div>
                    </div>
                <?php else: ?>
                    <div class="w-full h-32 rounded-xl border-2 border-dashed border-line flex items-center justify-center text-slate2">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>
    
    <!-- Gallery Images -->
    <div class="bg-white rounded-2xl border border-line p-6">
        <div class="flex items-center justify-between mb-4">
            <h3 class="font-display text-lg font-bold text-ink">Gallery Images</h3>
            <button type="button" id="add-gallery" class="px-3 py-1.5 text-sm font-medium text-brand hover:text-brand-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                Add Image
            </button>
        </div>
        <div id="gallery-container" class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <?php 
            $gallery = $product['gallery_images'] ?? [];
            $oldProductForm = $_SESSION['old'] ?? [];
            if (is_array($oldProductForm) && array_key_exists('gallery', $oldProductForm)) {
                $gallery = is_array($oldProductForm['gallery']) ? $oldProductForm['gallery'] : [];
            } elseif (is_string($gallery)) {
                $gallery = json_decode($gallery, true) ?? [];
            }
            foreach ($gallery as $index => $img): ?>
                <div class="relative group gallery-item" data-index="<?= $index ?>">
                    <input type="hidden" name="gallery[<?= $index ?>]" value="<?= e($img) ?>">
                    <div class="aspect-video rounded-xl border border-line overflow-hidden bg-mist relative">
                        <img src="<?= e(adminImageUrl((string)$img)) ?>" alt="Gallery" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button type="button" onclick="removeGalleryItem(this)" class="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition" title="Remove">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                        <input type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onchange="updateGalleryImage(this, <?= $index ?>)">
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
        <p class="mt-2 text-xs text-slate2">Click on an image to replace it. Drag to reorder (coming soon).</p>
    </div>
    
    <!-- Type-specific fields -->
    <?php if ($type !== 'blog'): ?>
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Pricing & Details</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                    <label for="price" class="block text-sm font-semibold text-ink mb-1.5"><?= $type === 'activity' ? 'Price (per person)' : 'Private Price (per trip)' ?> <span class="text-brand">*</span></label>
                    <div class="relative">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate2">€</span>
                        <input type="number" id="price" name="price" step="0.01" min="0" required
                               value="<?= e(old('price', $mainPrice)) ?>"
                               class="w-full pl-8 pr-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                    </div>
                </div>
                <?php if ($type !== 'activity'): ?><div>
                    <label for="price_group" class="block text-sm font-semibold text-ink mb-1.5">Group Price (per person)</label>
                    <div class="relative">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate2">€</span>
                        <input type="number" id="price_group" name="price_group" step="0.01" min="0"
                               value="<?= e(old('price_group', $groupPrice)) ?>"
                               class="w-full pl-8 pr-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                    </div>
                </div><?php endif; ?>
                <div>
                    <label for="duration" class="block text-sm font-semibold text-ink mb-1.5">Duration <span class="text-brand">*</span></label>
                    <input type="text" id="duration" name="duration" required
                           value="<?= e(old('duration', $product['duration'] ?? '')) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                </div>
                <div>
                    <label for="max_guests" class="block text-sm font-semibold text-ink mb-1.5">Max Guests</label>
                    <input type="number" id="max_guests" name="max_guests" min="1"
                           value="<?= e(old('max_guests', $pricing['max_guests'] ?? '')) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                </div>
            </div>
            
            <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="pickup_included" class="block text-sm font-semibold text-ink mb-1.5">Pickup Included</label>
                    <div class="flex items-center gap-2">
                        <input type="hidden" name="pickup_included" value="0">
                        <input type="checkbox" id="pickup_included" name="pickup_included" value="1"
                               <?= $pickupIncludedValue ? 'checked' : '' ?>
                               class="w-4 h-4 rounded border-line text-brand focus:ring-brand">
                        <label for="pickup_included" class="text-sm text-slate2">Hotel pickup available</label>
                    </div>
                </div>
                <div>
                    <label for="pickup_areas" class="block text-sm font-semibold text-ink mb-1.5">Pickup Areas</label>
                    <input type="text" id="pickup_areas" name="pickup_areas"
                           value="<?= e(old('pickup_areas', $pricing['pickup_areas'] ?? '')) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                           placeholder="Marrakech city center, Guéliz, Hivernage">
                </div>
            </div>
        </div>
    <?php endif; ?>
    
    <!-- Multilingual Content Tabs -->
    <div class="bg-white rounded-2xl border border-line overflow-hidden">
        <!-- Language Tabs -->
        <div class="border-b border-line">
            <nav class="flex gap-1 px-4" aria-label="Language tabs">
                <?php foreach ($languages as $index => $lang): ?>
                    <button type="button" 
                            class="lang-tab px-4 py-3 text-sm font-medium rounded-t-xl transition
                                   <?= $index === 0 ? 'bg-white text-ink border-b-2 border-brand' : 'text-slate2 hover:bg-mist' ?>"
                            data-lang="<?= $lang['code'] ?>"
                            role="tab"
                            aria-selected="<?= $index === 0 ? 'true' : 'false' ?>">
                        <span class="flex items-center gap-1.5">
                            <span class="text-xs px-2 py-0.5 rounded bg-brand/10 text-brand font-semibold"><?= strtoupper($lang['code']) ?></span>
                            <?= e($lang['native_name']) ?>
                        </span>
                    </button>
                <?php endforeach; ?>
            </nav>
        </div>
        
        <!-- Tab Panels -->
        <div class="p-6">
            <?php foreach ($languages as $index => $lang): ?>
                <?php 
                $t = $translationsByLang[$lang['code']] ?? [];
                $isDefault = $lang['code'] === 'en';
                ?>
                <div class="lang-panel <?= $index === 0 ? '' : 'hidden' ?>" data-lang="<?= $lang['code'] ?>" role="tabpanel">
                    <div class="space-y-5">
                        <!-- Title -->
                        <div>
                            <label for="title_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5">
                                Title <span class="text-brand">*</span>
                                <?php if ($isDefault): ?><span class="text-xs text-slate2 ml-1">(Default language)</span><?php endif; ?>
                            </label>
                            <input type="text" id="title_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][title]"
                                   value="<?= e(old("translations.{$lang['code']}.title", $t['title'] ?? '')) ?>"
                                   class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                                   placeholder="<?= $isDefault ? 'Enter title in English' : 'Enter title in ' . $lang['native_name'] ?>">
                        </div>
                        
                        <!-- Slug is needed on both create and edit so saved routes are preserved. -->
                        <div>
                            <label for="slug_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5">
                                URL Slug <span class="text-brand">*</span>
                            </label>
                            <input type="text" id="slug_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][slug]"
                                   value="<?= e(old("translations.{$lang['code']}.slug", !empty($t['slug']) ? $t['slug'] : ($lang['code'] === 'en' ? ($product['slug'] ?? '') : ''))) ?>"
                                   class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                                   placeholder="<?= $isDefault ? 'marrakech-atlas-mountains' : 'marrakech-mountains-atlas' ?>"
                                   pattern="[a-z0-9-]+">
                            <p class="mt-1 text-xs text-slate2">Lowercase, hyphens only. Keep this unchanged to preserve the current page URL.</p>
                        </div>
                        
                        <!-- Short Description -->
                        <div>
                            <label for="short_description_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5">Short Description</label>
                            <textarea id="short_description_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][short_description]" rows="3"
                                      class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none"
                                      placeholder="Brief summary for cards and listings..."><?= e(old("translations.{$lang['code']}.short_description", $t['short_description'] ?? '')) ?></textarea>
                        </div>
                        
                        <!-- Full Description -->
                        <div>
                            <label for="description_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5"><?= $type === 'blog' ? 'Article Content (HTML supported)' : 'Full Description' ?></label>
                            <textarea id="description_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][description]" rows="<?= $type === 'blog' ? '16' : '6' ?>"
                                      class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none"
                                      placeholder="<?= $type === 'blog' ? 'Paste your article HTML or write plain text...' : 'Detailed description for the product page...' ?>"><?= e(old("translations.{$lang['code']}.description", $t['description'] ?? '')) ?></textarea>
                            <?php if ($type === 'blog'): ?>
                                <p class="mt-2 text-xs leading-relaxed text-slate2">HTML headings, paragraphs, bold text, quotations and links are supported. Example link: <code>&lt;a href=&quot;https://example.com&quot;&gt;linked words&lt;/a&gt;</code>. Unsafe tags and attributes are removed.</p>
                            <?php endif; ?>
                        </div>
                        
                        <?php if ($type !== 'blog'): ?>
                        <!-- Highlights -->
                        <div>
                            <label class="block text-sm font-semibold text-ink mb-1.5">Highlights <span class="text-slate2">(one per line)</span></label>
                            <textarea id="highlights_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][highlights]" rows="4"
                                      class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none font-mono text-sm"
                                      placeholder="Camel ride in the palm grove&#10;Traditional Berber lunch&#10;Sunset over the dunes"><?= e($formLines(old("translations.{$lang['code']}.highlights", $t['highlights'] ?? ''))) ?></textarea>
                        </div>
                        
                        <!-- Includes -->
                        <div>
                            <label class="block text-sm font-semibold text-ink mb-1.5">Includes <span class="text-slate2">(one per line)</span></label>
                            <textarea id="includes_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][includes]" rows="4"
                                      class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none font-mono text-sm"
                                      placeholder="Hotel pickup & drop-off&#10;English-speaking guide&#10;Lunch & drinks"><?= e($formLines(old("translations.{$lang['code']}.includes", $t['includes'] ?? ''))) ?></textarea>
                        </div>
                        
                        <!-- Excludes -->
                        <div>
                            <label class="block text-sm font-semibold text-ink mb-1.5">Excludes <span class="text-slate2">(one per line)</span></label>
                            <textarea id="excludes_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][excludes]" rows="4"
                                      class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none font-mono text-sm"
                                      placeholder="Personal expenses&#10;Tips for guide/driver&#10;Travel insurance"><?= e($formLines(old("translations.{$lang['code']}.excludes", $t['not_included'] ?? $t['excludes'] ?? ''))) ?></textarea>
                        </div>
                        <?php endif; ?>
                        
                        <!-- SEO -->
                        <details class="border-t border-line pt-4">
                            <summary class="font-medium text-ink cursor-pointer">SEO Settings</summary>
                            <div class="mt-4 space-y-4">
                                <div>
                                    <label for="meta_title_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5">Meta Title</label>
                                    <input type="text" id="meta_title_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][meta_title]"
                                           value="<?= e(old("translations.{$lang['code']}.meta_title", $t['meta_title'] ?? '')) ?>"
                                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                                           maxlength="60"
                                           placeholder="Page title for search results">
                                </div>
                                <div>
                                    <label for="meta_description_<?= $lang['code'] ?>" class="block text-sm font-semibold text-ink mb-1.5">Meta Description</label>
                                    <textarea id="meta_description_<?= $lang['code'] ?>" name="translations[<?= $lang['code'] ?>][meta_description]" rows="2"
                                              class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none"
                                              maxlength="160"
                                              placeholder="Description for search results"><?= e(old("translations.{$lang['code']}.meta_description", $t['meta_description'] ?? '')) ?></textarea>
                                </div>
                            </div>
                        </details>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
    
    <!-- Submit Actions -->
    <div class="flex items-center justify-end gap-3 bg-white rounded-2xl border border-line p-4 sticky bottom-0 z-10">
        <a href="<?= route($currentPage) ?>" class="px-5 py-2.5 rounded-xl border border-line text-sm font-medium text-slate2 hover:bg-mist transition">Cancel</a>
        <button type="submit" class="px-6 py-2.5 rounded-xl bg-brand text-white font-medium hover:bg-brand-600 transition">
            <?= $isEdit ? 'Update' : 'Create' ?> <?= $typeLabel ?>
        </button>
    </div>
</form>

<script>
// Language tabs
document.querySelectorAll('.lang-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const lang = tab.dataset.lang;
        document.querySelectorAll('.lang-tab').forEach(t => {
            t.classList.remove('bg-white', 'text-ink', 'border-b-2', 'border-brand');
            t.classList.add('text-slate2', 'hover:bg-mist');
            t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('bg-white', 'text-ink', 'border-b-2', 'border-brand');
        tab.classList.remove('text-slate2', 'hover:bg-mist');
        tab.setAttribute('aria-selected', 'true');
        
        document.querySelectorAll('.lang-panel').forEach(p => {
            p.classList.toggle('hidden', p.dataset.lang !== lang);
        });
    });
});

// Auto-generate slug from title (EN tab only)
const titleEn = document.getElementById('title_en');
const slugEn = document.getElementById('slug_en');
const canAutoGenerateSlug = <?= $isEdit ? 'false' : 'true' ?>;
if (titleEn && slugEn && canAutoGenerateSlug) {
    let slugEdited = false;
    slugEn.addEventListener('input', () => { slugEdited = true; });
    titleEn.addEventListener('input', () => {
        if (!slugEdited) {
            slugEn.value = titleEn.value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');
        }
    });
}

// Gallery management
let galleryIndex = document.querySelectorAll('.gallery-item').length;

document.getElementById('add-gallery')?.addEventListener('click', () => {
    const container = document.getElementById('gallery-container');
    const div = document.createElement('div');
    div.className = 'relative group gallery-item';
    div.dataset.index = galleryIndex;
    div.innerHTML = `
        <input type="hidden" name="gallery[${galleryIndex}]" value="">
        <div class="aspect-video rounded-xl border-2 border-dashed border-line flex items-center justify-center text-slate2 bg-mist">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            <input type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onchange="updateGalleryImage(this, ${galleryIndex})">
        </div>
    `;
    container.appendChild(div);
    galleryIndex++;
});

function updateGalleryImage(input, index) {
    const file = input.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const item = input.closest('.gallery-item');
        item.querySelector('input[type="hidden"]').value = e.target.result; // Store as data URL for preview
        item.innerHTML = `
            <input type="hidden" name="gallery[${index}]" value="${e.target.result}">
            <div class="aspect-video rounded-xl border border-line overflow-hidden bg-mist relative">
                <img src="${e.target.result}" alt="Gallery" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button type="button" onclick="removeGalleryItem(this)" class="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition" title="Remove">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
                <input type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onchange="updateGalleryImage(this, ${index})">
            </div>
        `;
    };
    reader.readAsDataURL(file);
}

function removeGalleryItem(btn) {
    const item = btn.closest('.gallery-item');
    if (confirm('Remove this image?')) {
        item.remove();
    }
}
</script>
