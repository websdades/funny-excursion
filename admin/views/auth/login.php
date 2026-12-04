<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login | Funny Excursions</title>
    <link rel="icon" type="image/png" href="<?= e(projectUrl('images/logos/admin-ajax.png')) ?>">
    <link rel="stylesheet" href="<?= asset('css/admin.css') ?>?v=20261201-brand">
    <style>body{background:#f4f6fb}.auth-card{width:min(100%,28rem);box-shadow:0 24px 70px rgb(15 23 42 / .1)}.auth-card input{min-height:2.85rem}.auth-card button{min-height:2.9rem}</style>
</head>
<body class="bg-mist min-h-screen flex items-center justify-center px-4">
    <div class="w-full max-w-md">
        <div class="auth-card bg-white rounded-3xl border border-line shadow-sm p-8 sm:p-10">
            <!-- Logo -->
            <div class="text-center mb-8">
                <a href="<?= e(projectUrl()) ?>" class="inline-block">
                    <img src="<?= e(projectUrl('images/logos/admin-ajax.png')) ?>" alt="Funny Excursions" width="176" height="58" class="mx-auto mb-4 h-14 w-auto object-contain">
                </a>
                <h1 class="font-display text-2xl font-bold text-ink">Admin Dashboard</h1>
                <p class="mt-2 text-slate2">Sign in to manage content</p>
            </div>

            <!-- Flash Messages -->
            <?php if (\FunnyExcursions\Admin\Core\Flash::has()): ?>
                <div class="mb-6">
                    <?php foreach (\FunnyExcursions\Admin\Core\Flash::get() as $msg): ?>
                        <div class="rounded-xl p-4 mb-3 text-sm font-medium
                            <?php if ($msg['type'] === 'success'): ?>bg-green-50 text-green-800
                            <?php elseif ($msg['type'] === 'error'): ?>bg-red-50 text-red-800
                            <?php elseif ($msg['type'] === 'warning'): ?>bg-yellow-50 text-yellow-800
                            <?php else: ?>bg-blue-50 text-blue-800 <?php endif; ?>">
                            <?= e($msg['message']) ?>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>

            <!-- Login Form -->
            <form method="POST" action="<?= route('login.php') ?>" class="space-y-5">
                <?= csrf_field() ?>
                
                <div>
                    <label for="email" class="block text-sm font-semibold text-ink mb-1.5">Email</label>
                    <input type="email" id="email" name="email" required autocomplete="email"
                           value="<?= e(old('email')) ?>"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                           placeholder="admin@funny-excursions.com">
                </div>

                <div>
                    <label for="password" class="block text-sm font-semibold text-ink mb-1.5">Password</label>
                    <input type="password" id="password" name="password" required autocomplete="current-password"
                           class="w-full px-4 py-3 rounded-xl border border-line bg-white text-ink placeholder-slate2 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
                           placeholder="••••••••">
                </div>

                <button type="submit"
                        class="w-full bg-brand text-white font-semibold py-3 px-6 rounded-xl hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 transition">
                    Sign In
                </button>
            </form>

            <div class="mt-6 text-center">
                <a href="<?= e(projectUrl()) ?>" class="text-sm text-slate2 hover:text-ink underline-offset-2 hover:underline">
                    ← Back to website
                </a>
            </div>
        </div>
    </div>
</body>
</html>
