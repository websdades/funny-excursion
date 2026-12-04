<?php
$selectedPermissions = is_array(old('permissions', $admin['permissions'] ?? [])) ? old('permissions', $admin['permissions'] ?? []) : ($admin['permissions'] ?? []);
$isEditing = isset($admin['id']);
?>
<div class="max-w-4xl space-y-6">
    <form method="POST" action="<?= $isEditing ? route('admins/{id}/update', ['id' => $admin['id']]) : route('admins/store') ?>" class="space-y-6">
        <?= csrf_field() ?>
        <section class="rounded-2xl border border-line bg-white p-5 sm:p-7">
            <h2 class="font-display text-lg font-bold text-ink">Account details</h2>
            <p class="mt-1 text-sm text-slate2">Each administrator signs in with their own email and password.</p>
            <div class="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                    <label for="full_name" class="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
                    <input id="full_name" name="full_name" type="text" required maxlength="100" autocomplete="name" value="<?= e(old('full_name', $admin['full_name'] ?? '')) ?>" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
                <div>
                    <label for="email" class="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
                    <input id="email" name="email" type="email" required maxlength="100" autocomplete="email" value="<?= e(old('email', $admin['email'] ?? '')) ?>" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
                <div>
                    <label for="role" class="mb-1.5 block text-sm font-semibold text-ink">Role</label>
                    <select id="role" name="role" class="w-full rounded-xl border border-line px-4 py-3">
                        <option value="admin" <?= old('role', $admin['role'] ?? 'admin') === 'admin' ? 'selected' : '' ?>>Admin</option>
                        <option value="editor" <?= old('role', $admin['role'] ?? 'admin') === 'editor' ? 'selected' : '' ?>>Editor</option>
                    </select>
                </div>
                <div class="flex items-center gap-3 self-end rounded-xl bg-mist p-4">
                    <input id="is_active" name="is_active" type="checkbox" value="1" class="h-5 w-5 rounded border-line text-brand" <?= old('is_active', $admin['is_active'] ?? 1) ? 'checked' : '' ?>>
                    <label for="is_active" class="text-sm font-semibold text-ink">Account active</label>
                </div>
                <div>
                    <label for="password" class="mb-1.5 block text-sm font-semibold text-ink"><?= $isEditing ? 'New password (optional)' : 'Password' ?></label>
                    <input id="password" name="password" type="password" <?= $isEditing ? '' : 'required' ?> minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3">
                    <p class="mt-1 text-xs text-slate2">Use 12–72 characters<?= $isEditing ? '; leave blank to keep the current password' : '' ?>.</p>
                </div>
                <div>
                    <label for="password_confirmation" class="mb-1.5 block text-sm font-semibold text-ink">Confirm password<?= $isEditing ? ' if changing' : '' ?></label>
                    <input id="password_confirmation" name="password_confirmation" type="password" <?= $isEditing ? '' : 'required' ?> minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3">
                </div>
            </div>
        </section>

        <section class="rounded-2xl border border-line bg-white p-5 sm:p-7">
            <h2 class="font-display text-lg font-bold text-ink">Dashboard access</h2>
            <p class="mt-1 text-sm text-slate2">Select the sections this account can open. Administrator management stays limited to the Primary Administrator.</p>
            <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <?php foreach (\FunnyExcursions\Admin\Controllers\AdminManagementController::permissionOptions() as $permission => $label): ?>
                    <label class="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-brand/50">
                        <?php if ($permission === 'dashboard'): ?>
                            <input type="hidden" name="permissions[]" value="dashboard">
                            <input type="checkbox" checked disabled class="h-5 w-5 rounded border-line text-brand">
                        <?php else: ?>
                            <input type="checkbox" name="permissions[]" value="<?= e($permission) ?>" class="h-5 w-5 rounded border-line text-brand" <?= in_array($permission, $selectedPermissions, true) ? 'checked' : '' ?>>
                        <?php endif; ?>
                        <span class="text-sm font-medium text-ink"><?= e($label) ?></span>
                    </label>
                <?php endforeach; ?>
            </div>
        </section>

        <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <a href="<?= route('admins') ?>" class="rounded-xl border border-line px-5 py-3 text-center font-semibold text-slate2 hover:bg-mist">Cancel</a>
            <button type="submit" class="rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-600"><?= $isEditing ? 'Save administrator' : 'Create administrator' ?></button>
        </div>
    </form>
</div>
