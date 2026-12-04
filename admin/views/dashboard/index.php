<?php
/**
 * Dashboard Index View
 * @var array $stats
 * @var array $recentBookings
 */

// Stats cards
$statCards = [
    ['label' => 'Excursions', 'value' => $stats['excursions'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>', 'color' => 'bg-blue-100 text-blue-600', 'url' => route('excursions')],
    ['label' => 'Desert Tours', 'value' => $stats['desert_tours'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>', 'color' => 'bg-amber-100 text-amber-600', 'url' => route('desert-tours')],
    ['label' => 'Activities', 'value' => $stats['activities'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>', 'color' => 'bg-green-100 text-green-600', 'url' => route('activities')],
    ['label' => 'Blog Posts', 'value' => $stats['blog'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m4 0h4m-4 4h4"/></svg>', 'color' => 'bg-purple-100 text-purple-600', 'url' => route('blog')],
    ['label' => 'Pending Bookings', 'value' => $stats['pending_bookings'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>', 'color' => 'bg-red-100 text-red-600', 'url' => route('bookings', ['status' => 'pending'])],
    ['label' => 'Total Bookings', 'value' => $stats['total_bookings'], 'icon' => '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>', 'color' => 'bg-indigo-100 text-indigo-600', 'url' => route('bookings')],
];
?>

<!-- Stats Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
    <?php foreach ($statCards as $stat): ?>
        <a href="<?= e($stat['url']) ?>" class="bg-white rounded-2xl border border-line p-5 hover:border-brand/50 hover:shadow-md transition">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-sm font-medium text-slate2"><?= e($stat['label']) ?></p>
                    <p class="mt-2 font-display text-3xl font-bold text-ink"><?= number_format($stat['value']) ?></p>
                </div>
                <div class="w-12 h-12 rounded-xl flex items-center justify-center <?= $stat['color'] ?>">
                    <?= $stat['icon'] ?>
                </div>
            </div>
        </a>
    <?php endforeach; ?>
</div>

<!-- Recent Bookings -->
<div class="bg-white rounded-2xl border border-line overflow-hidden">
    <div class="px-6 py-4 border-b border-line flex items-center justify-between">
        <h2 class="font-display text-lg font-bold text-ink">Recent Bookings</h2>
        <a href="<?= route('bookings') ?>" class="text-sm font-medium text-brand hover:text-brand-600">View All</a>
    </div>
    
    <?php if (empty($recentBookings)): ?>
        <div class="p-8 text-center">
            <svg class="w-12 h-12 mx-auto text-line mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
            <p class="text-slate2">No bookings yet</p>
            <a href="<?= route('bookings') ?>" class="mt-2 inline-block text-brand hover:text-brand-600 font-medium">View bookings</a>
        </div>
    <?php else: ?>
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-mist">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Reference</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Customer</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Product</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Date</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Amount</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-3 text-left text-xs font-semibold text-slate2 uppercase tracking-wider">Created</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-line">
                    <?php foreach ($recentBookings as $booking): ?>
                        <tr class="hover:bg-mist transition">
                            <td class="px-6 py-4">
                                <a href="<?= route('bookings/{id}', ['id' => $booking['id']]) ?>" class="font-mono text-sm font-medium text-ink hover:text-brand"><?= e($booking['reference']) ?></a>
                            </td>
                            <td class="px-6 py-4">
                                <div class="text-sm text-ink"><?= e($booking['customer_name']) ?></div>
                                <div class="text-sm text-slate2"><?= e($booking['customer_email']) ?></div>
                            </td>
                            <td class="px-6 py-4 text-sm text-ink max-w-xs truncate"><?= e($booking['product_title']) ?></td>
                            <td class="px-6 py-4 text-sm text-slate2"><?= e($booking['date'] ?: '—') ?></td>
                            <td class="px-6 py-4 text-sm font-medium text-ink"><?= e($booking['total_amount'] ?: '—') ?> <?= e($booking['currency'] ?? '') ?></td>
                            <td class="px-6 py-4">
                                <?php
                                $statusColors = [
                                    'pending' => 'bg-yellow-100 text-yellow-800',
                                    'confirmed' => 'bg-green-100 text-green-800',
                                    'cancelled' => 'bg-red-100 text-red-800',
                                    'completed' => 'bg-blue-100 text-blue-800',
                                ];
                                $color = $statusColors[$booking['status']] ?? 'bg-gray-100 text-gray-800';
                                ?>
                                <span class="inline-flex px-2.5 py-1 rounded-full text-xs font-medium <?= $color ?>">
                                    <?= ucfirst($booking['status']) ?>
                                </span>
                            </td>
                            <td class="px-6 py-4 text-sm text-slate2"><?= formatDateTime($booking['created_at']) ?></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</div>
