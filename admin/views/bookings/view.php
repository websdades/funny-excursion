<?php
/**
 * Booking View
 * @var array $booking
 * @var array $history
 */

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

<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Main Info -->
    <div class="lg:col-span-2 space-y-6">
        <!-- Header -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="font-display text-xl font-bold text-ink"><?= e($booking['product_title']) ?></h2>
                    <div class="flex items-center gap-3 mt-1">
                        <span class="inline-flex px-2.5 py-1 rounded-full text-xs font-medium <?= $statusColors[$booking['status']] ?? 'bg-gray-100 text-gray-800' ?>">
                            <?= $statusLabels[$booking['status']] ?? ucfirst($booking['status']) ?>
                        </span>
                        <span class="text-sm text-slate2">Ref: <code class="font-mono"><?= e($booking['reference']) ?></code></span>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <?php if ($booking['status'] === 'pending'): ?>
                        <form method="POST" action="<?= route('bookings/{id}/status', ['id' => $booking['id']]) ?>" class="inline">
                            <?= csrf_field() ?>
                            <input type="hidden" name="status" value="confirmed">
                            <button type="submit" class="px-4 py-2 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition">
                                <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                                Confirm
                            </button>
                        </form>
                    <?php elseif ($booking['status'] === 'confirmed'): ?>
                        <form method="POST" action="<?= route('bookings/{id}/status', ['id' => $booking['id']]) ?>" class="inline">
                            <?= csrf_field() ?>
                            <input type="hidden" name="status" value="completed">
                            <button type="submit" class="px-4 py-2 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                                <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                Complete
                            </button>
                        </form>
                        <form method="POST" action="<?= route('bookings/{id}/status', ['id' => $booking['id']]) ?>" class="inline">
                            <?= csrf_field() ?>
                            <input type="hidden" name="status" value="cancelled">
                            <button type="submit" class="px-4 py-2 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition" onclick="return confirm('Cancel this booking?')">
                                <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                Cancel
                            </button>
                        </form>
                    <?php endif; ?>
                    <?php if (can('admin', 'super_admin')): ?>
                        <form method="POST" action="<?= route('bookings/{id}/delete', ['id' => $booking['id']]) ?>" class="inline">
                            <?= csrf_field() ?>
                            <button type="submit" data-confirm-title="Delete this booking permanently?"
                                    data-confirm-message="Booking <?= e($booking['reference']) ?> and its status history will be permanently removed."
                                    data-confirm-label="Delete permanently" data-confirm-kind="danger"
                                    class="px-3 py-2 rounded-xl border border-red-200 text-red-700 font-medium hover:bg-red-50 transition">
                                Delete booking
                            </button>
                        </form>
                    <?php endif; ?>
                </div>
            </div>
        </div>
        
        <!-- Customer Info -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Customer Details</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Name</label>
                    <p class="mt-1 text-ink"><?= e($booking['customer_name']) ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Email</label>
                    <p class="mt-1 text-ink"><a href="mailto:<?= e($booking['customer_email']) ?>" class="text-brand hover:underline"><?= e($booking['customer_email']) ?></a></p>
                </div>
                <?php if ($booking['customer_phone']): ?>
                    <div>
                        <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Phone</label>
                        <p class="mt-1 text-ink"><a href="tel:<?= e($booking['customer_phone']) ?>" class="text-brand hover:underline"><?= e($booking['customer_phone']) ?></a></p>
                    </div>
                <?php endif; ?>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Language</label>
                    <p class="mt-1 text-ink capitalize"><?= langNativeName($booking['language_code'] ?? 'en') ?></p>
                </div>
            </div>
            
            <?php if ($booking['special_requests']): ?>
                <div class="mt-4 p-4 bg-mist rounded-xl">
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Special Requests</label>
                    <p class="mt-1 text-ink"><?= e($booking['special_requests']) ?></p>
                </div>
            <?php endif; ?>
        </div>
        
        <!-- Booking Details -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Booking Details</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Date</label>
                    <p class="mt-1 text-ink"><?= e($booking['date'] ?: '—') ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Time</label>
                    <p class="mt-1 text-ink"><?= e($booking['time'] ?? '—') ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Adults</label>
                    <p class="mt-1 text-ink"><?= (int)$booking['adults'] ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Children</label>
                    <p class="mt-1 text-ink"><?= (int)$booking['children'] ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Product Type</label>
                    <p class="mt-1 text-ink capitalize"><?= str_replace('_', ' ', $booking['product_type'] ?? '—') ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Product ID</label>
                    <p class="mt-1 text-ink font-mono"><?= e($booking['product_id'] ?? '—') ?></p>
                </div>
            </div>
        </div>
        
        <!-- Pricing -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Pricing</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Adult Price</label>
                    <p class="mt-1 text-ink">—</p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Child Price</label>
                    <p class="mt-1 text-ink">—</p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Total Amount</label>
                    <p class="mt-1 font-display text-xl font-bold text-brand"><?= e($booking['total_amount'] ?: '—') ?> <?= e($booking['currency'] ?? '') ?></p>
                </div>
                <div>
                    <label class="text-xs font-semibold text-slate2 uppercase tracking-wider">Currency</label>
                    <p class="mt-1 text-ink"><?= e($booking['currency'] ?? '—') ?></p>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Sidebar -->
    <div class="space-y-6">
        <!-- Meta Info -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Information</h3>
            <dl class="space-y-3 text-sm">
                <div>
                    <dt class="text-slate2">Created</dt>
                    <dd class="text-ink font-mono"><?= formatDateTime($booking['created_at']) ?></dd>
                </div>
                <div>
                    <dt class="text-slate2">Updated</dt>
                    <dd class="text-ink font-mono"><?= formatDateTime($booking['updated_at']) ?></dd>
                </div>
                <div>
                    <dt class="text-slate2">IP Address</dt>
                    <dd class="text-ink font-mono"><?= e($booking['ip_address'] ?? '—') ?></dd>
                </div>
                <div>
                    <dt class="text-slate2">User Agent</dt>
                    <dd class="text-ink font-mono text-xs truncate"><?= e($booking['user_agent'] ?? '—') ?></dd>
                </div>
            </dl>
        </div>
        
        <!-- Status History -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Status History</h3>
            <div class="space-y-4">
                <?php foreach ($history as $entry): ?>
                    <div class="flex items-start gap-3">
                        <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                            <?= $entry['status'] === 'confirmed' ? 'bg-green-100 text-green-600' : '' ?>
                            <?= $entry['status'] === 'cancelled' ? 'bg-red-100 text-red-600' : '' ?>
                            <?= $entry['status'] === 'completed' ? 'bg-blue-100 text-blue-600' : '' ?>
                            <?= $entry['status'] === 'pending' ? 'bg-yellow-100 text-yellow-600' : '' ?>">
                            <?php if ($entry['status'] === 'confirmed'): ?>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            <?php elseif ($entry['status'] === 'cancelled'): ?>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            <?php elseif ($entry['status'] === 'completed'): ?>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            <?php else: ?>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            <?php endif; ?>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between">
                                <span class="font-medium text-ink capitalize"><?= $entry['status'] ?></span>
                                <span class="text-xs text-slate2"><?= formatDateTime($entry['created_at']) ?></span>
                            </div>
                            <?php if ($entry['notes']): ?>
                                <p class="text-sm text-slate2 mt-0.5"><?= e($entry['notes']) ?></p>
                            <?php endif; ?>
                            <?php if ($entry['username']): ?>
                                <p class="text-xs text-slate2">by <?= e($entry['username']) ?></p>
                            <?php endif; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        
        <!-- Add Note / Change Status -->
        <div class="bg-white rounded-2xl border border-line p-6">
            <h3 class="font-display text-lg font-bold text-ink mb-4">Actions</h3>
            <form method="POST" action="<?= route('bookings/{id}/status', ['id' => $booking['id']]) ?>" class="space-y-4">
                <?= csrf_field() ?>
                <div>
                    <label for="status" class="block text-sm font-semibold text-ink mb-1.5">Change Status</label>
                    <select id="status" name="status" class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition">
                        <option value="pending" <?= $booking['status'] === 'pending' ? 'selected' : '' ?>>Pending</option>
                        <option value="confirmed" <?= $booking['status'] === 'confirmed' ? 'selected' : '' ?>>Confirmed</option>
                        <option value="completed" <?= $booking['status'] === 'completed' ? 'selected' : '' ?>>Completed</option>
                        <option value="cancelled" <?= $booking['status'] === 'cancelled' ? 'selected' : '' ?>>Cancelled</option>
                    </select>
                </div>
                <div>
                    <label for="notes" class="block text-sm font-semibold text-ink mb-1.5">Notes (optional)</label>
                    <textarea id="notes" name="notes" rows="3" class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition resize-none" placeholder="Internal notes..."></textarea>
                </div>
                <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-brand text-white font-medium hover:bg-brand-600 transition">Update Status</button>
            </form>
        </div>
    </div>
</div>
