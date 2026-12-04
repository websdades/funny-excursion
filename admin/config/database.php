<?php
/**
 * Database Configuration for Funny Excursions Admin Dashboard
 * Copy this file to config/local.php and customize for your environment
 */

$readEnv = static function (string $name, string $default): string {
    $value = getenv($name);
    if ($value !== false && $value !== '') return $value;
    $value = (string)($_ENV[$name] ?? '');
    return $value !== '' ? $value : $default;
};

$localFile = __DIR__ . '/local.php';
$local = [];
if (is_file($localFile)) {
    try {
        $loadedLocal = require $localFile;
        if (is_array($loadedLocal)) $local = $loadedLocal;
    } catch (\Throwable $error) {
        error_log('Dashboard local database configuration could not be loaded. Check admin/config/local.php syntax.');
    }
}

$options = [];
if (class_exists(PDO::class)) {
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => 5,
    ];
    if (defined('PDO::MYSQL_ATTR_INIT_COMMAND')) {
        $options[constant('PDO::MYSQL_ATTR_INIT_COMMAND')] = 'SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci';
    }
}
$options = array_replace($options, is_array($local['options'] ?? null) ? $local['options'] : []);

return [
    'driver' => 'mysql',
    'host' => $readEnv('DB_HOST', (string)($local['host'] ?? '127.0.0.1')),
    'port' => (int)$readEnv('DB_PORT', (string)($local['port'] ?? '3306')),
    'database' => $readEnv('DB_NAME', (string)($local['database'] ?? 'funny_excursions')),
    'username' => $readEnv('DB_USER', (string)($local['username'] ?? 'root')),
    'password' => $readEnv('DB_PASS', (string)($local['password'] ?? '')),
    'charset' => 'utf8mb4',
    'collation' => 'utf8mb4_unicode_ci',
    'prefix' => '',
    'options' => $options,
];
