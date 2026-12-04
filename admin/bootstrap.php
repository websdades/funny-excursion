<?php
/**
 * Admin Dashboard Bootstrap
 * Loads core classes and initializes the application
 */

// Define base paths
define('ADMIN_ROOT', __DIR__);
define('PROJECT_ROOT', dirname(__DIR__));

// Autoloader for core classes
spl_autoload_register(function ($class) {
    $prefix = 'FunnyExcursions\\Admin\\';
    $baseDir = __DIR__ . '/';
    
    $len = strlen($prefix);
    if (strncmp($prefix, $class, $len) !== 0) {
        return;
    }
    
    $relativeClass = substr($class, $len);
    $parts = explode('\\', $relativeClass);
    $classFile = array_pop($parts);
    // Namespace segments use StudlyCase while the deployed directories are
    // lowercase (core/, controllers/). Normalize folders for Linux hosting,
    // where paths are case-sensitive, while preserving the PHP filename case.
    $directories = array_map('strtolower', $parts);
    $relativePath = ($directories ? implode('/', $directories) . '/' : '') . $classFile . '.php';
    $file = $baseDir . $relativePath;
    
    if (file_exists($file)) {
        require $file;
    }
});

// Load helpers
require_once __DIR__ . '/core/Helpers.php';

// Set up error logging before initializing sessions or the database so startup
// failures are recorded on shared hosting as well as on a local XAMPP setup.
error_reporting(E_ALL);
ini_set('display_errors', config('debug', false) ? '1' : '0');
ini_set('log_errors', '1');
$adminLogDir = __DIR__ . '/logs';
if (!is_dir($adminLogDir)) @mkdir($adminLogDir, 0755, true);
if (is_dir($adminLogDir) && is_writable($adminLogDir)) {
    ini_set('error_log', $adminLogDir . '/error.log');
}

set_exception_handler(static function (\Throwable $error): void {
    error_log('Uncaught dashboard error: ' . $error->getMessage() . ' in ' . $error->getFile() . ':' . $error->getLine());
    if (!headers_sent()) {
        http_response_code(500);
        header('Content-Type: text/plain; charset=utf-8');
    }
    echo 'The dashboard could not start. Check the PHP error log in Hostinger for the exact cause.';
});

// Derive the dashboard base path so it works both at the domain root and
// inside a local folder such as /funny_v12/admin.
$adminBasePath = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/admin/index.php'));
\FunnyExcursions\Admin\Core\Router::setBasePath($adminBasePath);

// Initialize core services after the base path is set (session cookies use it).
\FunnyExcursions\Admin\Core\Database::configure(require __DIR__ . '/config/database.php');
\FunnyExcursions\Admin\Core\Auth::init();
\FunnyExcursions\Admin\Core\Csrf::init();

// Timezone
date_default_timezone_set('Africa/Casablanca');

