<?php
/** Browser-triggered, one-time dashboard database setup. */

namespace FunnyExcursions\Admin\Core;

use PDO;

class Installer
{
    public static function adminCount(): ?int
    {
        try {
            if (!Database::tableExists('admin_users')) return 0;
            return (int)Database::fetchColumn('SELECT COUNT(*) FROM admin_users');
        } catch (\Throwable $e) {
            error_log('Dashboard database check failed: ' . $e->getMessage());
            return null;
        }
    }

    public static function createInitialSuperAdmin(string $fullName, string $email, string $password, string $confirmation): void
    {
        $fullName = trim($fullName);
        $email = strtolower(trim($email));
        if ($fullName === '' || strlen($fullName) > 100) throw new \InvalidArgumentException('Enter your name (up to 100 characters).');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) throw new \InvalidArgumentException('Enter a valid email address.');
        self::validatePassword($password, $confirmation);

        $pdo = Database::getInstance();
        $lockName = 'funny_excursions_initial_admin_setup';
        $lock = (int)Database::fetchColumn('SELECT GET_LOCK(:lock_name, 10)', ['lock_name' => $lockName]);
        if ($lock !== 1) throw new \RuntimeException('Setup is busy. Wait a moment and try again.');

        try {
            self::installSchema($pdo);
            $count = (int)Database::fetchColumn('SELECT COUNT(*) FROM admin_users');
            if ($count > 0) throw new \RuntimeException('An administrator account already exists. Sign in instead.');

            self::ensurePermissionsColumn($pdo);
            $username = self::makeUsername($email, $pdo);
            Database::insert('admin_users', [
                'username' => $username,
                'email' => $email,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
                'full_name' => $fullName,
                'role' => 'super_admin',
                'permissions' => json_encode(['*'], JSON_THROW_ON_ERROR),
                'is_active' => 1,
            ]);
            Csrf::rotate();
        } finally {
            Database::fetchColumn('SELECT RELEASE_LOCK(:lock_name)', ['lock_name' => $lockName]);
        }
    }

    public static function validatePassword(string $password, string $confirmation): void
    {
        if (strlen($password) < 12 || strlen($password) > 72) throw new \InvalidArgumentException('Use a password between 12 and 72 characters.');
        if (!hash_equals($password, $confirmation)) throw new \InvalidArgumentException('The password confirmation does not match.');
    }

    public static function ensurePermissionsColumn(?PDO $pdo = null): void
    {
        $pdo ??= Database::getInstance();
        $columns = [];
        foreach ($pdo->query('SHOW COLUMNS FROM admin_users') as $column) $columns[$column['Field']] = true;
        if (!isset($columns['permissions'])) {
            $pdo->exec('ALTER TABLE admin_users ADD COLUMN permissions TEXT NULL AFTER role');
        }
    }

    private static function installSchema(PDO $pdo): void
    {
        $schema = file_get_contents(ADMIN_ROOT . '/db/schema.sql');
        if ($schema === false) throw new \RuntimeException('The dashboard setup file could not be read.');
        $schema = preg_replace('/^\s*--[^\r\n]*(?:\r?\n|$)/m', '', $schema);
        foreach (explode(';', $schema) as $statement) {
            $statement = trim($statement);
            if ($statement !== '') $pdo->exec($statement);
        }

        $columns = [];
        foreach ($pdo->query('SHOW COLUMNS FROM products') as $column) $columns[$column['Field']] = true;
        if (!isset($columns['legacy_key'])) $pdo->exec('ALTER TABLE products ADD COLUMN legacy_key VARCHAR(60) NULL');
        $indexes = [];
        foreach ($pdo->query('SHOW INDEX FROM products') as $index) $indexes[$index['Key_name']] = true;
        if (!isset($indexes['uk_legacy_key'])) $pdo->exec('CREATE UNIQUE INDEX uk_legacy_key ON products (legacy_key)');

        $columns = [];
        foreach ($pdo->query('SHOW COLUMNS FROM product_translations') as $column) $columns[$column['Field']] = true;
        if (!isset($columns['short_description'])) $pdo->exec('ALTER TABLE product_translations ADD COLUMN short_description TEXT NULL AFTER tagline');
        self::ensurePermissionsColumn($pdo);

        try {
            $result = CatalogImporter::import();
            foreach ($result['warnings'] as $warning) error_log('Initial catalog import warning: ' . $warning);
        } catch (\Throwable $error) {
            error_log('Initial catalog import could not finish: ' . $error->getMessage());
        }
    }

    private static function makeUsername(string $email, PDO $pdo): string
    {
        $base = preg_replace('/[^a-z0-9_.-]/', '', strstr($email, '@', true) ?: 'admin') ?: 'admin';
        $base = substr($base, 0, 42);
        $username = $base;
        for ($suffix = 1; Database::fetchColumn('SELECT id FROM admin_users WHERE username = :username', ['username' => $username]); $suffix++) {
            $username = substr($base, 0, 42) . $suffix;
        }
        return $username;
    }
}
