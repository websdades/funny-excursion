<?php
/**
 * Main Admin Layout
 * @var string $title Page title
 * @var string $currentPage Current page identifier for active nav
 * @var array $breadcrumbs Breadcrumb items [['label' => '', 'url' => '']]
 */

$auth = auth();
$flashMessages = flash();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($title) ?> | Funny Excursions Admin</title>
    <link rel="icon" type="image/png" href="<?= e(projectUrl('images/logos/admin-ajax.png')) ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400..700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= asset('css/admin.css') ?>?v=20261201-brand">
    <style>
        .bg-mist { background-color: #f8fafc; }
        .bg-ink { background-color: #1a1a2e; }
        .text-ink { color: #1a1a2e; }
        .text-slate2 { color: #64748b; }
        .text-brand { color: #e8141c; }
        .bg-brand { background-color: #e8141c; }
        .hover\:bg-brand-600:hover { background-color: #c60f16; }
        .border-line { border-color: #e2e8f0; }
        .ring-ink\/15 { box-shadow: 0 0 0 2px rgba(26, 26, 46, 0.15); }
    </style>
</head>
<body class="bg-mist min-h-screen flex">
    <!-- Sidebar -->
    <aside id="sidebar" class="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-line transform transition-transform duration-300 lg:translate-x-0">
        <div class="flex h-full flex-col">
            <!-- Logo -->
            <div class="flex items-center justify-between h-16 px-4 border-b border-line">
                <a href="<?= route('/') ?>" class="flex items-center gap-3">
                    <img src="<?= e(projectUrl('images/logos/admin-ajax.png')) ?>" alt="Funny Excursions" width="132" height="44" class="h-10 w-auto max-w-[148px] object-contain">
                    <span class="sr-only">Admin dashboard</span>
                </a>
                <button id="sidebar-close" class="lg:hidden p-2 rounded-lg hover:bg-mist text-slate2" aria-label="Close sidebar">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('dashboard')): ?>
                <!-- Dashboard -->
                <a href="<?= route('/') ?>" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
                   <?= $currentPage === 'dashboard' ? 'bg-brand/10 text-brand' : 'text-slate2 hover:bg-mist hover:text-ink' ?>">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                    Dashboard
                </a>
                <?php endif; ?>

                <!-- Excursions -->
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('excursions')): ?>
                <div>
                    <button type="button" 
                            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition"
                            data-dropdown="excursions-menu">
                        <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            Excursions
                        </span>
                        <svg class="w-4 h-4 shrink-0 text-slate2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <ul id="excursions-menu" class="hidden mt-1 ml-2 space-y-1 border-l border-line pl-2" role="menu">
                        <li><a href="<?= route('excursions') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink <?= $currentPage === 'excursions' ? 'bg-brand/10 text-brand' : '' ?>">All Excursions</a></li>
                        <li><a href="<?= route('excursions/create') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink">Add New</a></li>
                    </ul>
                </div>
                <?php endif; ?>

                <!-- Desert Tours -->
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('desert-tours')): ?>
                <div>
                    <button type="button" 
                            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition"
                            data-dropdown="desert-menu">
                        <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                            Desert Tours
                        </span>
                        <svg class="w-4 h-4 shrink-0 text-slate2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <ul id="desert-menu" class="hidden mt-1 ml-2 space-y-1 border-l border-line pl-2" role="menu">
                        <li><a href="<?= route('desert-tours') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink <?= $currentPage === 'desert-tours' ? 'bg-brand/10 text-brand' : '' ?>">All Desert Tours</a></li>
                        <li><a href="<?= route('desert-tours/create') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink">Add New</a></li>
                    </ul>
                </div>
                <?php endif; ?>

                <!-- Activities -->
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('activities')): ?>
                <div>
                    <button type="button" 
                            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition"
                            data-dropdown="activities-menu">
                        <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                            Activities
                        </span>
                        <svg class="w-4 h-4 shrink-0 text-slate2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <ul id="activities-menu" class="hidden mt-1 ml-2 space-y-1 border-l border-line pl-2" role="menu">
                        <li><a href="<?= route('activities') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink <?= $currentPage === 'activities' ? 'bg-brand/10 text-brand' : '' ?>">All Activities</a></li>
                        <li><a href="<?= route('activities/create') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink">Add New</a></li>
                    </ul>
                </div>
                <?php endif; ?>

                <!-- Blog Posts -->
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('blog')): ?>
                <div>
                    <button type="button" 
                            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition"
                            data-dropdown="blog-menu">
                        <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m4 0h4m-4 4h4"/></svg>
                            Blog
                        </span>
                        <svg class="w-4 h-4 shrink-0 text-slate2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <ul id="blog-menu" class="hidden mt-1 ml-2 space-y-1 border-l border-line pl-2" role="menu">
                        <li><a href="<?= route('blog') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink <?= $currentPage === 'blog' ? 'bg-brand/10 text-brand' : '' ?>">All Posts</a></li>
                        <li><a href="<?= route('blog/create') ?>" class="block px-3 py-2 rounded-lg text-sm text-slate2 hover:bg-mist hover:text-ink">Add New</a></li>
                    </ul>
                </div>
                <?php endif; ?>

                <!-- Bookings -->
                <?php if (\FunnyExcursions\Admin\Core\Auth::canAccess('bookings')): ?>
                <a href="<?= route('bookings') ?>" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
                   <?= $currentPage === 'bookings' ? 'bg-brand/10 text-brand' : 'text-slate2 hover:bg-mist hover:text-ink' ?>">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                    Bookings
                </a>
                <?php endif; ?>

                <!-- Settings -->
                <a href="<?= route('settings') ?>" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
                   <?= $currentPage === 'settings' ? 'bg-brand/10 text-brand' : 'text-slate2 hover:bg-mist hover:text-ink' ?>">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    Settings / My account
                </a>
                <?php if (\FunnyExcursions\Admin\Core\Auth::hasRole('super_admin')): ?>
                <a href="<?= route('admins') ?>" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition <?= $currentPage === 'admins' ? 'bg-brand/10 text-brand' : 'text-slate2 hover:bg-mist hover:text-ink' ?>">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.2-2M17 20H7m10 0v-2c0-.7-.15-1.36-.42-1.95M7 20H2v-2a3 3 0 015.2-2M7 20v-2c0-.7.15-1.36.42-1.95m0 0a5 5 0 019.16 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                    Admin Management / إدارة المسؤولين
                </a>
                <?php endif; ?>
            </nav>

            <!-- User Menu -->
            <div class="p-3 border-t border-line">
                <div class="flex items-center gap-3 px-3 py-2">
                    <div class="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white font-semibold text-sm">
                        <?= e(strtoupper($auth['full_name'][0] ?? $auth['username'][0])) ?>
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-ink truncate"><?= e($auth['full_name'] ?? $auth['username']) ?></p>
                        <p class="text-xs text-slate2 truncate"><?= e($auth['email']) ?></p>
                    </div>
                    <form method="POST" action="<?= route('logout') ?>">
                        <?= csrf_field() ?>
                        <button type="submit" class="p-2 rounded-lg text-slate2 hover:bg-mist hover:text-ink" title="Sign out" aria-label="Sign out">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </aside>

    <!-- Mobile sidebar overlay -->
    <div id="sidebar-overlay" class="fixed inset-0 z-30 bg-black/50 hidden lg:hidden" aria-hidden="true"></div>

    <!-- Main Content -->
    <main class="flex-1 lg:ml-64 min-h-screen">
        <!-- Top Bar -->
        <header class="sticky top-0 z-20 bg-white border-b border-line">
            <div class="flex items-center justify-between h-16 px-4 sm:px-6">
                <button id="sidebar-open" class="lg:hidden p-2 rounded-lg hover:bg-mist text-slate2" aria-label="Open sidebar">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                </button>
                
                <div class="flex-1 lg:hidden">
                    <h1 class="font-display text-lg font-bold text-ink"><?= e($title) ?></h1>
                </div>

                <div class="flex items-center gap-4">
                    <!-- Language Switcher -->
                    <div class="relative hidden sm:block">
                        <button id="lang-toggle" class="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition" aria-haspopup="true">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                            <span><?= strtoupper(setting('locale', 'en')) ?></span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div id="lang-menu" class="hidden absolute right-0 mt-2 w-32 bg-white rounded-xl border border-line shadow-lg py-1" role="menu">
                            <?php foreach (availableLanguages() as $lang): ?>
                                <a href="#" data-admin-language="<?= e($lang['code']) ?>" class="block px-3 py-2 text-sm <?= $lang['code'] === setting('locale') ? 'bg-brand/10 text-brand font-medium' : 'text-slate2 hover:bg-mist' ?>" role="menuitem"><?= e($lang['native_name']) ?></a>
                            <?php endforeach; ?>
                        </div>
                    </div>

                    <!-- View Site -->
                    <a href="<?= e(projectUrl()) ?>" target="_blank" rel="noopener" class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate2 hover:bg-mist hover:text-ink transition">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                        View Site
                    </a>
                </div>
            </div>
        </header>

        <!-- Page Content -->
        <div class="p-4 sm:p-6 lg:p-8">
            <!-- Breadcrumbs -->
            <?php if (!empty($breadcrumbs)): ?>
                <nav class="mb-6" aria-label="Breadcrumb">
                    <ol class="flex items-center gap-2 text-sm">
                        <li><a href="<?= route('/') ?>" class="text-slate2 hover:text-ink">Dashboard</a></li>
                        <?php foreach ($breadcrumbs as $i => $crumb): ?>
                            <li class="flex items-center gap-2">
                                <svg class="w-4 h-4 text-slate2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                                <?php if ($i === array_key_last($breadcrumbs)): ?>
                                    <span class="text-ink font-medium" aria-current="page"><?= e($crumb['label']) ?></span>
                                <?php else: ?>
                                    <a href="<?= e($crumb['url']) ?>" class="text-slate2 hover:text-ink"><?= e($crumb['label']) ?></a>
                                <?php endif; ?>
                            </li>
                        <?php endforeach; ?>
                    </ol>
                </nav>
            <?php endif; ?>

            <!-- Page Header -->
            <div class="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <h1 class="font-display text-2xl sm:text-3xl font-bold text-ink"><?= e($title) ?></h1>
                    <?php if (isset($description)): ?>
                        <p class="mt-1 text-slate2"><?= e($description) ?></p>
                    <?php endif; ?>
                </div>
                <?php if (isset($headerActions)): ?>
                    <div class="flex items-center gap-3">
                        <?= $headerActions ?>
                    </div>
                <?php endif; ?>
            </div>

            <!-- Flash Messages -->
            <?php if (!empty($flashMessages)): ?>
                <div class="mb-6 space-y-3" role="alert">
                    <?php foreach ($flashMessages as $msg): ?>
                        <div class="rounded-xl p-4 flex items-start gap-3
                            <?php if ($msg['type'] === 'success'): ?>bg-green-50 text-green-800 border border-green-200
                            <?php elseif ($msg['type'] === 'error'): ?>bg-red-50 text-red-800 border border-red-200
                            <?php elseif ($msg['type'] === 'warning'): ?>bg-yellow-50 text-yellow-800 border border-yellow-200
                            <?php else: ?>bg-blue-50 text-blue-800 border border-blue-200 <?php endif; ?>">
                            <div class="flex-1">
                                <p class="font-medium"><?= e($msg['message']) ?></p>
                            </div>
                            <button type="button" class="text-current/50 hover:text-current" onclick="this.parentElement.remove()">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>

            <!-- Content -->
            <div id="main-content">
                <?php echo $content ?? ''; ?>
            </div>
        </div>
    </main>

    <div id="admin-confirmation" class="admin-modal fixed inset-0 z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="admin-confirm-title" aria-describedby="admin-confirm-message">
        <button type="button" class="admin-modal-backdrop" data-confirm-cancel aria-label="Close confirmation"></button>
        <section class="admin-modal-card">
            <div class="admin-modal-icon" aria-hidden="true">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m0 4h.01M10.3 3.86 1.82 18a2 2 0 001.7 3h16.96a2 2 0 001.7-3L13.7 3.86a2 2 0 00-3.4 0z"/></svg>
            </div>
            <h2 id="admin-confirm-title" class="font-display text-xl font-bold text-ink">Confirm this action</h2>
            <p id="admin-confirm-message" class="mt-2 text-sm text-slate2"></p>
            <div class="admin-modal-actions">
                <button type="button" data-confirm-cancel class="admin-button admin-button-secondary">Cancel</button>
                <button type="button" id="admin-confirm-submit" class="admin-button admin-button-danger">Delete permanently</button>
            </div>
        </section>
    </div>

    <script src="<?= asset('js/admin.js') ?>?v=20261130-ui2"></script>
    <?php if (isset($extraScripts)): ?>
        <?= $extraScripts ?>
    <?php endif; ?>
</body>
</html>
