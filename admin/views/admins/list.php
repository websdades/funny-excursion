<div class="overflow-hidden rounded-2xl border border-line bg-white">
    <div class="overflow-x-auto">
        <table class="w-full text-sm">
            <thead class="bg-mist text-left text-xs uppercase tracking-wider text-slate2">
                <tr>
                    <th class="px-5 py-4">Administrator</th>
                    <th class="px-5 py-4">Role</th>
                    <th class="px-5 py-4">Access</th>
                    <th class="px-5 py-4">Status</th>
                    <th class="px-5 py-4">Created</th>
                    <th class="px-5 py-4">Last login</th>
                    <th class="px-5 py-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-line">
                <?php foreach ($admins as $admin): ?>
                    <?php $isPrimary = $admin['role'] === 'super_admin'; $access = $isPrimary ? ['Full access'] : (json_decode((string)$admin['permissions'], true) ?: []); ?>
                    <tr class="hover:bg-mist/50">
                        <td class="px-5 py-4">
                            <p class="font-semibold text-ink"><?= e($admin['full_name'] ?: $admin['username']) ?><?= $isPrimary ? ' <span class="ml-1 rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand">Primary</span>' : '' ?></p>
                            <p class="mt-1 text-slate2"><?= e($admin['email']) ?></p>
                        </td>
                        <td class="px-5 py-4 capitalize text-ink"><?= e(str_replace('_', ' ', $admin['role'])) ?></td>
                        <td class="max-w-xs px-5 py-4 text-slate2"><?= e($isPrimary ? 'Full dashboard access' : (implode(', ', $access) ?: 'No sections assigned')) ?></td>
                        <td class="px-5 py-4"><span class="rounded-full px-2.5 py-1 text-xs font-semibold <?= $admin['is_active'] ? 'bg-green-50 text-green-800' : 'bg-gray-100 text-gray-800' ?>"><?= $admin['is_active'] ? 'Active' : 'Inactive' ?></span></td>
                        <td class="whitespace-nowrap px-5 py-4 text-slate2"><?= e($admin['created_at']) ?></td>
                        <td class="whitespace-nowrap px-5 py-4 text-slate2"><?= e($admin['last_login'] ?: 'Never') ?></td>
                        <td class="px-5 py-4 text-right">
                            <?php if (!$isPrimary && (int)$admin['id'] !== \FunnyExcursions\Admin\Core\Auth::id()): ?>
                                <div class="flex justify-end gap-2">
                                    <a href="<?= route('admins/{id}/edit', ['id' => $admin['id']]) ?>" class="rounded-lg border border-line px-3 py-2 font-medium text-ink hover:bg-mist">Edit</a>
                                    <form method="POST" action="<?= route('admins/{id}/delete', ['id' => $admin['id']]) ?>">
                                        <?= csrf_field() ?>
                                        <button type="submit" class="rounded-lg border border-red-200 px-3 py-2 font-medium text-red-700 hover:bg-red-50"
                                                data-confirm-title="Delete this administrator?"
                                                data-confirm-message="The account for <?= e($admin['email']) ?> will be permanently deleted and can no longer sign in."
                                                data-confirm-label="Delete account" data-confirm-kind="danger">Delete</button>
                                    </form>
                                </div>
                            <?php else: ?>
                                <span class="text-xs text-slate2">Protected</span>
                            <?php endif; ?>
                        </td>
                    </tr>
                <?php endforeach; ?>
                <?php if (!$admins): ?><tr><td colspan="7" class="px-5 py-12 text-center text-slate2">No administrator accounts found.</td></tr><?php endif; ?>
            </tbody>
        </table>
    </div>
</div>
