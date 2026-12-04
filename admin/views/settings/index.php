<?php
$settingsByGroup = [];
foreach ($settings as $setting) $settingsByGroup[$setting['setting_group'] ?? 'general'][] = $setting;
?>
<div class="max-w-4xl space-y-6">
    <section class="rounded-2xl border border-line bg-white p-5 sm:p-7">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
                <h2 class="font-display text-lg font-bold text-ink">My account</h2>
                <p class="mt-1 text-sm text-slate2">Re-enter your current password to save account changes.</p>
            </div>
            <?php if (\FunnyExcursions\Admin\Core\Auth::hasRole('super_admin')): ?>
                <a href="<?= route('admins') ?>" class="rounded-xl border border-line px-4 py-2.5 text-center text-sm font-semibold text-ink hover:bg-mist">Admin Management / إدارة المسؤولين</a>
            <?php endif; ?>
        </div>

        <form method="POST" action="<?= route('settings/account') ?>" class="mt-6 space-y-5">
            <?= csrf_field() ?>
            <div class="grid gap-5 sm:grid-cols-2">
                <div>
                    <label for="full_name" class="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
                    <input id="full_name" name="full_name" type="text" maxlength="100" required autocomplete="name" value="<?= e($account['full_name'] ?? '') ?>" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
                <div>
                    <label for="email" class="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
                    <input id="email" name="email" type="email" maxlength="100" required autocomplete="email" value="<?= e($account['email']) ?>" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
                <div>
                    <label for="new_password" class="mb-1.5 block text-sm font-semibold text-ink">New password (optional)</label>
                    <input id="new_password" name="new_password" type="password" minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3">
                    <p class="mt-1 text-xs text-slate2">Leave blank to keep the current password. Use 12–72 characters for a new password.</p>
                </div>
                <div>
                    <label for="password_confirmation" class="mb-1.5 block text-sm font-semibold text-ink">Confirm new password</label>
                    <input id="password_confirmation" name="password_confirmation" type="password" minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
                <div class="sm:col-span-2">
                    <label for="current_password" class="mb-1.5 block text-sm font-semibold text-ink">Current password</label>
                    <input id="current_password" name="current_password" type="password" required autocomplete="current-password" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
            </div>
            <div class="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p class="text-xs text-slate2">Role: <span class="font-semibold capitalize text-ink"><?= e(str_replace('_', ' ', $account['role'])) ?></span> · Created <?= e($account['created_at']) ?> · Last login <?= e($account['last_login'] ?: 'Not recorded') ?></p>
                <button type="submit" class="rounded-xl bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-600">Save account</button>
            </div>
        </form>
    </section>

    <?php if ($canManageSiteSettings): ?>
        <?php if ($settingsByGroup): ?>
            <form method="POST" action="<?= route('settings/update') ?>" class="space-y-6">
                <?= csrf_field() ?>
                <?php foreach ($settingsByGroup as $group => $groupSettings): ?>
                    <section class="overflow-hidden rounded-2xl border border-line bg-white">
                        <div class="border-b border-line bg-mist/50 px-6 py-4"><h3 class="font-display text-lg font-bold capitalize text-ink"><?= e($group) ?> Settings</h3></div>
                        <div class="space-y-5 p-5 sm:p-6">
                            <?php foreach ($groupSettings as $setting): ?>
                                <?php $fieldId = 'setting_' . $setting['setting_key']; ?>
                                <div>
                                    <label for="<?= e($fieldId) ?>" class="mb-1.5 block text-sm font-semibold text-ink"><?= e($setting['setting_label'] ?? ucfirst(str_replace('_', ' ', $setting['setting_key']))) ?><?php if (!empty($setting['is_required'])): ?> <span class="text-brand">*</span><?php endif; ?></label>
                                    <?php if ($setting['setting_type'] === 'boolean'): ?>
                                        <div class="flex items-center gap-3">
                                            <input type="hidden" name="settings[<?= e($setting['setting_key']) ?>]" value="0">
                                            <input type="checkbox" id="<?= e($fieldId) ?>" name="settings[<?= e($setting['setting_key']) ?>]" value="1" <?= in_array($setting['setting_value'], ['1', 'true'], true) ? 'checked' : '' ?> class="h-5 w-5 rounded border-line text-brand">
                                            <span class="text-sm text-slate2"><?= e($setting['description'] ?? '') ?></span>
                                        </div>
                                    <?php elseif (in_array($setting['setting_type'], ['json', 'text'], true)): ?>
                                        <textarea id="<?= e($fieldId) ?>" name="settings[<?= e($setting['setting_key']) ?>]" rows="<?= $setting['setting_type'] === 'json' ? '4' : '3' ?>" class="w-full rounded-xl border border-line px-4 py-3"><?= e($setting['setting_value']) ?></textarea>
                                    <?php else: ?>
                                        <input type="text" id="<?= e($fieldId) ?>" name="settings[<?= e($setting['setting_key']) ?>]" value="<?= e($setting['setting_value']) ?>" class="w-full rounded-xl border border-line px-4 py-3">
                                    <?php endif; ?>
                                    <?php if (!empty($setting['description']) && $setting['setting_type'] !== 'boolean'): ?><p class="mt-1 text-xs text-slate2"><?= e($setting['description']) ?></p><?php endif; ?>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </section>
                <?php endforeach; ?>
                <div class="flex justify-end"><button type="submit" class="rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-600">Save website settings</button></div>
            </form>
        <?php endif; ?>
    <?php else: ?>
        <section class="rounded-2xl border border-line bg-white p-5 text-sm text-slate2">Your account has access to the sections assigned by the Primary Administrator. Website-wide settings are not assigned to this account.</section>
    <?php endif; ?>
</div>
