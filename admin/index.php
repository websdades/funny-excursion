<?php
/**
 * Admin Dashboard Entry Point & Router
 */

require_once __DIR__ . '/bootstrap.php';

use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Router;
use FunnyExcursions\Admin\Core\Database;
use FunnyExcursions\Admin\Controllers\ProductController;
use FunnyExcursions\Admin\Controllers\BookingController;
use FunnyExcursions\Admin\Controllers\SettingsController;
use FunnyExcursions\Admin\Controllers\AdminManagementController;
use FunnyExcursions\Admin\Controllers\ExportController;

// Require authentication for all admin routes
Auth::requireAuth();

// Define routes
Router::get('/', function() {
    Auth::requirePermission('dashboard');
    $canViewBookings = Auth::canAccess('bookings');
    $canViewExcursions = Auth::canAccess('excursions');
    $canViewDesertTours = Auth::canAccess('desert-tours');
    $canViewActivities = Auth::canAccess('activities');
    $canViewBlog = Auth::canAccess('blog');
    $stats = [
        'excursions' => $canViewExcursions ? Database::fetchColumn("SELECT COUNT(*) FROM products WHERE type_id = 'excursion'") : 0,
        'desert_tours' => $canViewDesertTours ? Database::fetchColumn("SELECT COUNT(*) FROM products WHERE type_id = 'desert_tour'") : 0,
        'activities' => $canViewActivities ? Database::fetchColumn("SELECT COUNT(*) FROM products WHERE type_id = 'activity'") : 0,
        'blog' => $canViewBlog ? Database::fetchColumn("SELECT COUNT(*) FROM products WHERE type_id = 'blog'") : 0,
        'pending_bookings' => $canViewBookings ? Database::fetchColumn("SELECT COUNT(*) FROM booking_requests WHERE status = 'pending'") : 0,
        'total_bookings' => $canViewBookings ? Database::fetchColumn("SELECT COUNT(*) FROM booking_requests") : 0,
    ];
    
    $recentBookings = $canViewBookings ? Database::fetchAll(
        "SELECT * FROM booking_requests ORDER BY created_at DESC LIMIT 5"
    ) : [];
    
    $title = 'Dashboard';
    $currentPage = 'dashboard';
    $description = 'Overview of your content and bookings';
    
    ob_start();
    include __DIR__ . '/views/dashboard/index.php';
    $content = ob_get_clean();
    
    include __DIR__ . '/views/layouts/main.php';
});

// ============================================
// PRODUCT CRUD ROUTES (using ProductController)
// ============================================

// Helper function to register product routes for a type
function registerProductRoutes(string $type, string $label, string $description): void {
    $plural = $type === 'desert_tour' ? 'desert-tours' : ($type === 'activity' ? 'activities' : ($type === 'blog' ? 'blog' : $type . 's'));
    
    // List
    Router::get("/{$plural}", function() use ($type, $label, $description, $plural) {
        Auth::requirePermission($plural);
        
        $page = max(1, (int)($_GET['page'] ?? 1));
        $perPage = 20;
        $offset = ($page - 1) * $perPage;
        
        $search = trim($_GET['search'] ?? '');
        $status = $_GET['status'] ?? '';
        $language = $_GET['language'] ?? '';
        
        $where = ["p.type_id = '{$type}'"];
        $params = [];
        
        if ($search) {
            $where[] = "(p.id LIKE :search OR pt_en.title LIKE :search OR pt_en.slug LIKE :search)";
            $params['search'] = "%{$search}%";
        }
        
        if ($status) {
            $where[] = "p.status = :status";
            $params['status'] = $status;
        }
        
        $whereSql = implode(' AND ', $where);
        
        $total = (int)Database::fetchColumn(
            "SELECT COUNT(*) FROM products p 
             LEFT JOIN product_translations pt_en ON p.id = pt_en.product_id AND pt_en.language_code = 'en'
             WHERE {$whereSql}",
            $params
        );
        
        $products = Database::fetchAll(
            "SELECT p.*, pt_en.title as title_en, pt_en.slug as slug_en,
                    pt_fr.title as title_fr, pt_es.title as title_es, pt_de.title as title_de
             FROM products p
             LEFT JOIN product_translations pt_en ON p.id = pt_en.product_id AND pt_en.language_code = 'en'
             LEFT JOIN product_translations pt_fr ON p.id = pt_fr.product_id AND pt_fr.language_code = 'fr'
             LEFT JOIN product_translations pt_es ON p.id = pt_es.product_id AND pt_es.language_code = 'es'
             LEFT JOIN product_translations pt_de ON p.id = pt_de.product_id AND pt_de.language_code = 'de'
             WHERE {$whereSql}
             ORDER BY p.sort_order, p.created_at DESC
             LIMIT {$perPage} OFFSET {$offset}",
            $params
        );
        
        $title = $label;
        $currentPage = $plural;
        $description = $description;
        $breadcrumbs = [['label' => $label, 'url' => route($plural)]];
        
        $exportParams = [];
        if ($search !== '') $exportParams['search'] = $search;
        if (in_array($status, ['draft', 'published', 'archived'], true)) $exportParams['status'] = $status;
        $exportUrl = route('exports/products/{type}', array_merge(['type' => $plural], $exportParams));
        $headerActions = '<a href="' . $exportUrl . '" class="border border-line bg-white text-ink px-4 py-2 rounded-xl font-medium hover:bg-mist transition">Export CSV</a>'
            . '<a href="' . route($plural . '/create') . '" class="bg-brand text-white px-4 py-2 rounded-xl font-medium hover:bg-brand-600 transition">Add ' . $label . '</a>';
        
        ob_start();
        include __DIR__ . '/views/products/list.php';
        $content = ob_get_clean();
        
        include __DIR__ . '/views/layouts/main.php';
    });
    
    // Create form
    Router::get("/{$plural}/create", function() use ($type, $label, $description, $plural) {
        Auth::requirePermission($plural);
        
        $title = 'Add ' . $label;
        $currentPage = $plural;
        $description = 'Create a new ' . strtolower($label);
        $breadcrumbs = [
            ['label' => $label, 'url' => route($plural)],
            ['label' => 'Add New', 'url' => route($plural . '/create')]
        ];
        
        $product = null;
        $translationsByLang = [];
        $languages = availableLanguages();
        $action = route($plural . '/store');
        
        ob_start();
        include __DIR__ . '/views/products/form.php';
        $content = ob_get_clean();
        clearOld();
        
        include __DIR__ . '/views/layouts/main.php';
    });
    
    // Store
    Router::post("/{$plural}/store", function() use ($type, $plural) {
        Auth::requirePermission($plural);
        $controller = new ProductController();
        $controller->store($type);
    });
    
    // Edit form
    Router::get("/{$plural}/{id}/edit", function($params) use ($type, $label, $description, $plural) {
        Auth::requirePermission($plural);
        
        $product = Database::fetch(
            "SELECT * FROM products WHERE id = :id AND type_id = :type",
            ['id' => $params['id'], 'type' => $type]
        );
        
        if (!$product) {
            http_response_code(404);
            exit($label . ' not found');
        }
        
        $translations = Database::fetchAll(
            "SELECT * FROM product_translations WHERE product_id = :id",
            ['id' => $params['id']]
        );
        
        $translationsByLang = [];
        foreach ($translations as $t) {
            $translationsByLang[$t['language_code']] = $t;
        }
        
        $title = 'Edit ' . $label . ': ' . ($translationsByLang['en']['title'] ?? $product['id']);
        $currentPage = $plural;
        $description = 'Update ' . strtolower($label) . ' details';
        $breadcrumbs = [
            ['label' => $label, 'url' => route($plural)],
            ['label' => 'Edit', 'url' => route($plural . '/{id}/edit', ['id' => $params['id']])]
        ];
        
        $languages = availableLanguages();
        $action = route($plural . '/{id}/update', ['id' => $params['id']]);
        
        ob_start();
        include __DIR__ . '/views/products/form.php';
        $content = ob_get_clean();
        clearOld();
        
        include __DIR__ . '/views/layouts/main.php';
    });
    
    // Update
    Router::post("/{$plural}/{id}/update", function($params) use ($type, $plural) {
        Auth::requirePermission($plural);
        $controller = new ProductController();
        $controller->update($type, $params['id']);
    });
    
    // Delete
    Router::post("/{$plural}/{id}/delete", function($params) use ($type, $plural) {
        Auth::requirePermission($plural);
        $controller = new ProductController();
        $controller->delete($type, $params['id']);
    });

    Router::post("/{$plural}/{id}/archive", function($params) use ($type, $plural) {
        Auth::requirePermission($plural);
        $controller = new ProductController();
        $controller->archive($type, $params['id']);
    });
    
    // Reorder
    Router::post("/{$plural}/reorder", function() use ($type, $plural) {
        Auth::requirePermission($plural);
        $controller = new ProductController();
        $controller->reorder($type);
    });
}

// Register all product types
registerProductRoutes('excursion', 'Excursions', 'Manage day excursions and trips');
registerProductRoutes('desert_tour', 'Desert Tours', 'Manage desert tours and safaris');
registerProductRoutes('activity', 'Activities', 'Manage activities and experiences');
registerProductRoutes('blog', 'Blog Posts', 'Manage blog articles and posts');

// ============================================
// BOOKINGS (using BookingController)
// ============================================

Router::get('/exports/products/{type}', function($params) {
    (new ExportController())->products((string)$params['type']);
});

Router::get('/exports/bookings', function() {
    (new ExportController())->bookings();
});

Router::get('/bookings', function() {
    Auth::requirePermission('bookings');
    $controller = new BookingController();
    $controller->index();
});

Router::get('/bookings/{id}', function($params) {
    Auth::requirePermission('bookings');
    $controller = new BookingController();
    $controller->view($params['id']);
});

Router::post('/bookings/{id}/delete', function($params) {
    Auth::requirePermission('bookings');
    $controller = new BookingController();
    $controller->delete($params['id']);
});

Router::post('/bookings/{id}/status', function($params) {
    Auth::requirePermission('bookings');
    $controller = new BookingController();
    $controller->updateStatus($params['id']);
});

// ============================================
// SETTINGS (using SettingsController)
// ============================================

Router::get('/settings', function() {
    $controller = new SettingsController();
    $controller->index();
});

Router::post('/settings/update', function() {
    $controller = new SettingsController();
    $controller->update();
});

Router::post('/settings/account', function() {
    $controller = new SettingsController();
    $controller->updateAccount();
});

// Primary administrator only: account roles, active status, and section access.
Router::get('/admins', function() {
    (new AdminManagementController())->index();
});
Router::get('/admins/create', function() {
    (new AdminManagementController())->form();
});
Router::post('/admins/store', function() {
    (new AdminManagementController())->store();
});
Router::get('/admins/{id}/edit', function($params) {
    (new AdminManagementController())->form((int)$params['id']);
});
Router::post('/admins/{id}/update', function($params) {
    (new AdminManagementController())->update((int)$params['id']);
});
Router::post('/admins/{id}/delete', function($params) {
    (new AdminManagementController())->delete((int)$params['id']);
});

// ============================================
// AUTH
// ============================================

// Logout uses POST + CSRF so other sites cannot silently sign an admin out.
Router::post('/logout', function() {
    require_once __DIR__ . '/logout.php';
});

// Login (no auth required)
Router::get('/login', function() {
    if (Auth::check()) {
        redirect(route('/'));
    }
    include __DIR__ . '/login.php';
});

Router::post('/login', function() {
    require_once __DIR__ . '/login.php';
});

// Dispatch
$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];
Router::dispatch($method, $uri);
