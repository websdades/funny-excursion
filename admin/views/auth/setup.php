<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex,nofollow">
    <title>Set up Admin Access | Funny Excursions</title>
    <link rel="icon" type="image/png" href="<?= e(projectUrl('images/logos/admin-ajax.png')) ?>">
    <link rel="stylesheet" href="<?= asset('css/admin.css') ?>?v=20261201-auth">
</head>
<body class="bg-mist min-h-screen flex items-center justify-center px-4 py-8">
    <main class="w-full max-w-md">
        <section class="bg-white rounded-3xl border border-line shadow-lg p-6 sm:p-10">
            <div class="text-center mb-8">
                <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white text-2xl font-bold">+</div>
                <p class="text-xs font-bold uppercase tracking-wider text-brand">One-time setup</p>
                <h1 class="mt-2 font-display text-2xl font-bold text-ink">Create the Primary Administrator</h1>
                <p class="mt-2 text-sm text-slate2">This account will have full dashboard access. Setup closes automatically after the first account is created.</p>
            </div>

            <?php if ($setupError !== ''): ?>
                <div class="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700" role="alert"><?= e($setupError) ?></div>
            <?php endif; ?>
            <?php if (\FunnyExcursions\Admin\Core\Flash::has()): ?>
                <?php foreach (\FunnyExcursions\Admin\Core\Flash::get() as $message): ?>
                    <div class="mb-5 rounded-xl p-4 text-sm <?= $message['type'] === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-800' ?>" role="alert"><?= e($message['message']) ?></div>
                <?php endforeach; ?>
            <?php endif; ?>

            <?php if ($adminCount === 0): ?>
                <form method="POST" action="<?= route('login.php') ?>" class="space-y-4" autocomplete="on">
                    <?= csrf_field() ?>
                    <input type="hidden" name="action" value="setup">
                    <div>
                        <label for="full_name" class="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
                        <input id="full_name" name="full_name" type="text" required maxlength="100" autocomplete="name" value="<?= e(old('full_name')) ?>" class="w-full rounded-xl border border-line px-4 py-3" placeholder="Your name">
                    </div>
                    <div>
                        <label for="email" class="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
                        <input id="email" name="email" type="email" required maxlength="100" autocomplete="email" value="<?= e(old('email')) ?>" class="w-full rounded-xl border border-line px-4 py-3" placeholder="you@example.com">
                    </div>
                    <div>
                        <label for="password" class="mb-1.5 block text-sm font-semibold text-ink">Password</label>
                        <input id="password" name="password" type="password" required minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3" aria-describedby="password-help">
                        <p id="password-help" class="mt-1 text-xs text-slate2">Use 12–72 characters.</p>
                    </div>
                    <div>
                        <label for="password_confirmation" class="mb-1.5 block text-sm font-semibold text-ink">Confirm password</label>
                        <input id="password_confirmation" name="password_confirmation" type="password" required minlength="12" maxlength="72" autocomplete="new-password" class="w-full rounded-xl border border-line px-4 py-3">
                    </div>
                    <button type="submit" class="mt-2 w-full rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-600">Create Primary Administrator</button>
                </form>
            <?php else: ?>
                <p class="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">The dashboard database could not be reached. On Hostinger, create a MySQL database and set its host, database name, username, and password in <code>admin/config/local.php</code>. On a local XAMPP site, start MySQL and refresh this page.</p>
            <?php endif; ?>
        </section>
    </main>
</body>
</html>
