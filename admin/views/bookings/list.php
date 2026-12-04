<?php
/**
 * Bookings List View
 * @var array $bookings
 * @var int $total
 * @var int $page
 * @var int $perPage
 * @var string $status
 * @var string $search
 */

$totalPages = ceil($total / $perPage);
$statusLabels = [
    'pending' => 'Pending',
    'confirmed' => 'Confirmed',
    'cancelled' => 'Cancelled',
    'completed' => 'Completed',
];
$statusColors = [
    'pending' => 'bg-yellow-100 text-yellow-800',
    'confirmed' => 'bg-green-100 text-green-800',
    'cancelled' => 'bg-red-100 text-red-800',
    'completed' => 'bg-blue-100 text-blue-800',
];
?>

<!-- Filters -->
<div class="bg-white rounded-2xl border border-line p-4 mb-6">
    <form method="GET" class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
            <label for="search" class="sr-only">Search</label>
            <div class="relative">
                <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input type="text" id="search" name="search" value="<?= e($search) ?>" placeholder="Search by reference, name, email, or product..."
                       class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
            </div>
        </div>
        
        <div class="flex items-center gap-2">
            <select name="status" class="px-4 py-2.5 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                <option value="">All Statuses</option>
                <?php foreach ($statusLabels as $key => $label): ?>
                    <option value="<?= $key ?>" <?= $status === $key ? 'selected' : '' ?>><?= $label ?></option>
                <?php endforeach; ?>
            </select>
            
            <?php if ($search || $status): ?>
                <a href="<?= route('bookings') ?>" class="px-4 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist transition">Clear</a>
            <?php endif; ?>
        </div>
    </form>
</div>

<!-- Bookings Table -->
<div class="bg-white rounded-2xl border border-line overflow-hidden">
    <?php if (empty($bookings)): ?>
        <div class="p-12 text-center">
            <svg class="w-16 h-16 mx-auto text-line mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
            <h3 class="text-lg font-medium text-ink mb-1">No bookings found</h3>
            <p class="text-slate2"><?= $search || $status ? 'Try adjusting your filters' : 'No bookings have been made yet' ?></p>
        </div>
    <?php else: ?>
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-mist">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-40">Reference</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Customer</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Product</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-36">Date</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-28">Guests</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-32">Amount</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-36">Status</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-40">Created</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider w-32">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-line">
                    <?php foreach ($bookings as $booking): ?>
                        <tr class="hover:bg-mist transition">
                            <td class="px-6 py-4">
                                <a href="<?= route('bookings/{id}', ['id' => $booking['id']]) ?>" class="font-mono text-sm font-medium text-ink hover:text-brand"><?= e($booking['reference']) ?></a>
                            </td>
                            <td class="px-6 py-4">
                                <div class="text-sm font-medium text-ink"><?= e($booking['customer_name']) ?></div>
                                <div class="text-sm text-slate2"><?= e($booking['customer_email']) ?></div>
                                <?php if ($booking['customer_phone']): ?>
                                    <div class="text-sm text-slate2"><?= e($booking['customer_phone']) ?></div>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4">
                                <div class="text-sm text-ink max-w-xs truncate"><?= e($booking['product_title']) ?></div>
                                <?php if ($booking['product_type']): ?>
                                    <div class="text-xs text-slate2 capitalize"><?= str_replace('_', ' ', $booking['product_type']) ?></div>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4 text-sm text-slate2"><?= e($booking['date'] ?: '—') ?></td>
                            <td class="px-6 py-4 text-sm text-ink">
                                <?= (int)$booking['adults'] ?> adult<?= $booking['adults'] > 1 ? 's' : '' ?>
                                <?php if ($booking['children'] > 0): ?>
                                    , <?= (int)$booking['children'] ?> child<?= $booking['children'] > 1 ? 'ren' : '' ?>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4 text-sm font-medium text-ink"><?= e($booking['total_amount'] ?: '—') ?> <?= e($booking['currency'] ?? '') ?></td>
                            <td class="px-6 py-4">
                                <span class="inline-flex px-2.5 py-1 rounded-full text-xs font-medium <?= $statusColors[$booking['status']] ?? 'bg-gray-100 text-gray-800' ?>">
                                    <?= $statusLabels[$booking['status']] ?? ucfirst($booking['status']) ?>
                                </span>
                            </td>
                            <td class="px-6 py-4 text-sm text-slate2"><?= formatDateTime($booking['created_at']) ?></td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-1">
                                    <a href="<?= route('bookings/{id}', ['id' => $booking['id']]) ?>" class="p-2 rounded-lg text-slate2 hover:bg-mist hover:text-ink transition" title="View details">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                    </a>
                                    
                                    <?php if ($booking['status'] === 'pending'): ?>
                                        <form method="POST" action="<?= route('bookings/{id}/status', ['id' => $booking['id']]) ?>" class="inline">
                                            <?= csrf_field() ?>
                                            <input type="hidden" name="status" value="confirmed">
                                            <button type="submit" class="p-2 rounded-lg text-green-600 hover:bg-green-50 transition" title="Confirm booking">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                    <?php if (can('admin', 'super_admin')): ?>
                                        <form method="POST" action="<?= route('bookings/{id}/delete', ['id' => $booking['id']]) ?>" class="inline">
                                            <?= csrf_field() ?>
                                            <button type="submit" data-confirm-title="Delete this booking permanently?"
                                                    data-confirm-message="Booking <?= e($booking['reference']) ?> and its status history will be permanently removed."
                                                    data-confirm-label="Delete permanently" data-confirm-kind="danger"
                                                    class="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                                                    title="Delete booking permanently" aria-label="Delete booking <?= e($booking['reference']) ?> permanently">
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
                        Showing <?= ($page - 1) * $perPage + 1 ?> to <?= min($page * $perPage, $total) ?> of <?= $total ?> bookings
                    </p>
                    <nav class="flex items-center gap-1" aria-label="Pagination">
                        <?php if ($page > 1): ?>
                            <a href="<?= route('bookings', array_merge($_GET, ['page' => $page - 1])) ?>" class="px-3 py-1.5 rounded-lg border border-line text-sm text-slate2 hover:bg-mist transition">Previous</a>
                        <?php endif; ?>
                        
                        <?php
                        $start = max(1, $page - 2);
                        $end = min($totalPages, $page + 2);
                        for ($i = $start; $i <= $end; $i++): ?>
                            <a href="<?= route('bookings', array_merge($_GET, ['page' => $i])) ?>" 
                               class="px-3 py-1.5 rounded-lg text-sm font-medium <?= $i === $page ? 'bg-brand text-white' : 'text-slate2 hover:bg-mist' ?>">
                                <?= $i ?>
                            </a>
                        <?php endfor; ?>
                        
                        <?php if ($page < $totalPages): ?>
                            <a href="<?= route('bookings', array_merge($_GET, ['page' => $page + 1])) ?>" class="px-3 py-1.5 rounded-lg border border-line text-sm text-slate2 hover:bg-mist transition">Next</a>
                        <?php endif; ?>
                    </nav>
                </div>
            </div>
        <?php endif; ?>
    <?php endif; ?>
</div>
