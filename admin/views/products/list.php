<?php
/**
 * Products List View
 * @var array $products
 * @var int $total
 * @var int $page
 * @var int $perPage
 * @var string $search
 * @var string $status
 * @var string $currentPage
 * @var string $title
 * @var string $description
 * @var array $breadcrumbs
 * @var string $headerActions
 */

$totalPages = ceil($total / $perPage);
$typeLabels = [
    'excursion' => 'Excursion',
    'desert_tour' => 'Desert Tour',
    'activity' => 'Activity',
    'blog' => 'Blog Post',
];
?>

<!-- Filters -->
<div class="bg-white rounded-2xl border border-line p-4 mb-6">
    <form method="GET" class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
            <label for="search" class="sr-only">Search</label>
            <div class="relative">
                <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input type="text" id="search" name="search" value="<?= e($search) ?>" placeholder="Search by ID, title, or slug..."
                       class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
            </div>
        </div>
        
        <div class="flex items-center gap-2">
            <select name="status" class="px-4 py-2.5 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                <option value="">All Statuses</option>
                <option value="draft" <?= $status === 'draft' ? 'selected' : '' ?>>Draft</option>
                <option value="published" <?= $status === 'published' ? 'selected' : '' ?>>Published</option>
                <option value="archived" <?= $status === 'archived' ? 'selected' : '' ?>>Archived</option>
            </select>
            
            <?php if ($search || $status): ?>
                <a href="<?= route($currentPage) ?>" class="px-4 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist transition">Clear</a>
            <?php endif; ?>
        </div>
    </form>
</div>

<!-- Products Table -->
<div class="bg-white rounded-2xl border border-line overflow-hidden">
    <?php if (empty($products)): ?>
        <div class="p-12 text-center">
            <svg class="w-16 h-16 mx-auto text-line mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <h3 class="text-lg font-medium text-ink mb-1">No products found</h3>
            <p class="text-slate2 mb-4"><?= $search || $status ? 'Try adjusting your filters' : 'Get started by creating your first product' ?></p>
            <a href="<?= route($currentPage . '/create') ?>" class="inline-flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-xl font-medium hover:bg-brand-600 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                Add <?= $typeLabels[$currentPage] ?? 'Product' ?>
            </a>
        </div>
    <?php else: ?>
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-mist">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-12">ID</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Image</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Title (EN)</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Translations</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-24">Status</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-28">Featured</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-36">Order</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-48">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-line">
                    <?php foreach ($products as $product): ?>
                        <?php $productImageUrl = adminProductImage($product); ?>
                        <tr class="hover:bg-mist transition">
                            <td class="px-6 py-4">
                                <code class="text-sm font-mono text-ink"><?= e($product['id']) ?></code>
                            </td>
                            <td class="px-6 py-4">
                                <?php if ($productImageUrl !== ''): ?>
                                    <img src="<?= e($productImageUrl) ?>" alt="<?= e($product['title_en'] ?? '') ?>" class="w-16 h-10 rounded-lg object-cover border border-line" loading="lazy">
                                <?php else: ?>
                                    <div class="w-16 h-10 rounded-lg bg-mist border border-line flex items-center justify-center">
                                        <svg class="w-6 h-6 text-line" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    </div>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4">
                                <div class="font-medium text-ink"><?= e($product['title_en'] ?? '—') ?></div>
                                <div class="text-sm text-slate2">Slug: <?= e($product['slug_en'] ?? $product['slug']) ?></div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex flex-wrap gap-1">
                                    <?php foreach (['en', 'fr', 'es', 'de'] as $lang): ?>
                                        <?php $titleKey = 'title_' . $lang; ?>
                                        <?php if (!empty($product[$titleKey])): ?>
                                            <span class="px-2 py-0.5 rounded text-xs font-medium bg-brand/10 text-brand" title="<?= langNativeName($lang) ?>"><?= strtoupper($lang) ?></span>
                                        <?php else: ?>
                                            <span class="px-2 py-0.5 rounded text-xs font-medium bg-line text-slate2" title="<?= langNativeName($lang) ?>"><?= strtoupper($lang) ?></span>
                                        <?php endif; ?>
                                    <?php endforeach; ?>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <?php
                                $statusColors = [
                                    'draft' => 'bg-gray-100 text-gray-800',
                                    'published' => 'bg-green-100 text-green-800',
                                    'archived' => 'bg-red-100 text-red-800',
                                ];
                                $color = $statusColors[$product['status']] ?? 'bg-gray-100 text-gray-800';
                                ?>
                                <span class="inline-flex px-2.5 py-1 rounded-full text-xs font-medium <?= $color ?>">
                                    <?= ucfirst($product['status']) ?>
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <?php if ($product['is_featured']): ?>
                                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                                        Featured
                                    </span>
                                <?php else: ?>
                                    <span class="text-slate2 text-sm">—</span>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4">
                                <form method="POST" action="<?= route($currentPage . '/reorder') ?>" class="flex items-center gap-2">
                                    <input type="hidden" name="id" value="<?= e($product['id']) ?>">
                                    <input type="number" name="sort_order" value="<?= (int)$product['sort_order'] ?>" min="0" max="9999"
                                           class="w-20 px-2 py-1.5 rounded-lg border border-line text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent">
                                    <button type="submit" class="p-1.5 text-slate2 hover:text-brand" title="Update order">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                                    </button>
                                </form>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-1">
                                    <a href="<?= route($currentPage . '/{id}/edit', ['id' => $product['id']]) ?>" class="p-2 rounded-lg text-slate2 hover:bg-mist hover:text-ink transition" title="Edit">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                    </a>
                                    
                                    <?php $siteProductUrl = $product['type_id'] === 'blog'
                                        ? projectUrl('blog.html?article=' . rawurlencode((string)$product['id']))
                                        : '/' . ($product['slug_en'] ?? $product['slug']) . '/'; ?>
                                    <a href="<?= e($siteProductUrl) ?>" target="_blank" rel="noopener" class="p-2 rounded-lg text-slate2 hover:bg-mist hover:text-ink transition" title="View on site">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                    </a>
                                    
                                    <?php if (can('admin', 'super_admin')): ?>
                                        <form method="POST" action="<?= route($currentPage . '/{id}/archive', ['id' => $product['id']]) ?>" class="inline">
                                            <?= csrf_field() ?>
                                            <button type="submit" data-confirm-title="Archive this product?"
                                                    data-confirm-message="<?= e(($product['title_en'] ?? $product['id']) . ' will be hidden from the public catalog. You can restore it later.') ?>"
                                                    data-confirm-label="Archive" data-confirm-kind="neutral"
                                                    class="p-2 rounded-lg text-slate2 hover:bg-mist hover:text-ink transition" title="Archive" aria-label="Archive <?= e($product['title_en'] ?? $product['id']) ?>">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7H4m2 0 1 13h10l1-13M9 7V4h6v3m-5 4v5m4-5v5"/></svg>
                                            </button>
                                        </form>
                                        <form method="POST" action="<?= route($currentPage . '/{id}/delete', ['id' => $product['id']]) ?>" class="inline">
                                            <?= csrf_field() ?>
                                            <button type="submit" data-confirm-title="Delete this product permanently?"
                                                    data-confirm-message="<?= e(($product['title_en'] ?? $product['id']) . ' and all its translations will be permanently removed. Existing booking records will stay.') ?>"
                                                    data-confirm-label="Delete permanently" data-confirm-kind="danger"
                                                    class="p-2 rounded-lg text-red-600 hover:bg-red-50 transition" title="Delete permanently" aria-label="Delete <?= e($product['title_en'] ?? $product['id']) ?> permanently">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6"/></svg>
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                </div>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
        
        <!-- Pagination -->
        <?php if ($totalPages > 1): ?>
            <div class="px-6 py-4 border-t border-line">
                <div class="flex items-center justify-between">
                    <p class="text-sm text-slate2">
                        Showing <?= ($page - 1) * $perPage + 1 ?> to <?= min($page * $perPage, $total) ?> of <?= $total ?> results
                    </p>
                    <nav class="flex items-center gap-1" aria-label="Pagination">
                        <?php if ($page > 1): ?>
                            <a href="<?= route($currentPage, array_merge($_GET, ['page' => $page - 1])) ?>" class="px-3 py-1.5 rounded-lg border border-line text-sm text-slate2 hover:bg-mist transition">Previous</a>
                        <?php endif; ?>
                        
                        <?php
                        $start = max(1, $page - 2);
                        $end = min($totalPages, $page + 2);
                        for ($i = $start; $i <= $end; $i++): ?>
                            <a href="<?= route($currentPage, array_merge($_GET, ['page' => $i])) ?>" 
                               class="px-3 py-1.5 rounded-lg text-sm font-medium <?= $i === $page ? 'bg-brand text-white' : 'text-slate2 hover:bg-mist' ?>">
                                <?= $i ?>
                            </a>
                        <?php endfor; ?>
                        
                        <?php if ($page < $totalPages): ?>
                            <a href="<?= route($currentPage, array_merge($_GET, ['page' => $page + 1])) ?>" class="px-3 py-1.5 rounded-lg border border-line text-sm text-slate2 hover:bg-mist transition">Next</a>
                        <?php endif; ?>
                    </nav>
                </div>
            </div>
        <?php endif; ?>
    <?php endif; ?>
</div>

