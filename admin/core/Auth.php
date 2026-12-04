<?php
/** Server-side authentication, session validation, and feature permissions. */

namespace FunnyExcursions\Admin\Core;

class Auth
{
    private const SESSION_NAME = 'admin_session';
    private const LEGACY_REMEMBER_COOKIE = 'admin_remember';
    private static bool $requestUserValidated = false;
    private static ?array $user = null;

    public static function init(): void
    {
        if (session_status() !== PHP_SESSION_NONE) return;

        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.cookie_httponly', '1');
        session_name(self::SESSION_NAME);
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => Router::url('/'),
            'secure' => self::isSecure(),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
        if (isset($_COOKIE[self::LEGACY_REMEMBER_COOKIE])) {
            setcookie(self::LEGACY_REMEMBER_COOKIE, '', [
                'expires' => time() - 42000,
                'path' => Router::url('/'),
                'secure' => self::isSecure(),
                'httponly' => true,
                'samesite' => 'Lax',
            ]);
            unset($_COOKIE[self::LEGACY_REMEMBER_COOKIE]);
        }
    }

    public static function attempt(string $email, string $password): bool
    {
        try {
            return self::attemptInternal($email, $password);
        } catch (\Throwable $error) {
            // Keep submitted credentials and database parameters out of application logs.
            error_log('Admin sign-in check failed; verify database availability and authentication schema.');
            throw new \RuntimeException('Sign-in service unavailable.');
        }
    }

    private static function attemptInternal(string $email, string $password): bool
    {
        self::ensureRateLimitTable();
        $email = strtolower(trim($email));
        $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
        $pairHash = hash('sha256', $ip . "\0" . $email);
        $ipHash = hash('sha256', $ip);
        $recent = (int)Database::fetchColumn(
            'SELECT COUNT(*) FROM admin_login_attempts WHERE bucket_hash = :bucket AND attempted_at > (NOW() - INTERVAL 15 MINUTE)',
            ['bucket' => $pairHash]
        );
        $ipRecent = (int)Database::fetchColumn(
            'SELECT COUNT(*) FROM admin_login_attempts WHERE bucket_hash = :bucket AND attempted_at > (NOW() - INTERVAL 15 MINUTE)',
            ['bucket' => $ipHash]
        );
        if ($recent >= 5 || $ipRecent >= 25) return false;

        Database::insert('admin_login_attempts', ['bucket_hash' => $pairHash]);
        Database::insert('admin_login_attempts', ['bucket_hash' => $ipHash]);
        Database::query('DELETE FROM admin_login_attempts WHERE attempted_at < (NOW() - INTERVAL 1 DAY)');

        $user = Database::fetch(
            'SELECT * FROM admin_users WHERE email = :email AND is_active = 1 LIMIT 1',
            ['email' => $email]
        );

        if (!$user || !password_verify($password, $user['password_hash'])) return false;

        Database::query(
            'DELETE FROM admin_login_attempts WHERE bucket_hash IN (:pair, :ip)',
            ['pair' => $pairHash, 'ip' => $ipHash]
        );
        if (password_needs_rehash($user['password_hash'], PASSWORD_DEFAULT)) {
            $newHash = password_hash($password, PASSWORD_DEFAULT);
            Database::update('admin_users', ['password_hash' => $newHash], 'id = :id', ['id' => $user['id']]);
            $user['password_hash'] = $newHash;
        }
        self::login($user);
        return true;
    }

    private static function ensureRateLimitTable(): void
    {
        Database::query(
            'CREATE TABLE IF NOT EXISTS admin_login_attempts (
                id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                bucket_hash CHAR(64) NOT NULL,
                attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                KEY idx_admin_login_attempts_bucket_time (bucket_hash, attempted_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
        );
    }

    public static function login(array $user): void
    {
        self::refreshSession($user);
        Database::update('admin_users', ['last_login' => date('Y-m-d H:i:s')], 'id = :id', ['id' => $user['id']]);
    }

    public static function refreshSession(array $user): void
    {
        session_regenerate_id(true);
        $_SESSION['user'] = self::sessionUser($user);
        self::$user = $_SESSION['user'];
        self::$requestUserValidated = true;
        Csrf::rotate();
    }

    private static function sessionUser(array $user): array
    {
        return [
            'id' => (int)$user['id'],
            'username' => (string)$user['username'],
            'email' => (string)$user['email'],
            'full_name' => (string)($user['full_name'] ?? ''),
            'role' => (string)$user['role'],
            'permissions' => $user['permissions'] ?? null,
        ];
    }

    public static function logout(): void
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', [
                'expires' => time() - 42000,
                'path' => $params['path'],
                'domain' => $params['domain'],
                'secure' => $params['secure'],
                'httponly' => $params['httponly'],
                'samesite' => 'Lax',
            ]);
        }
        session_destroy();
        self::$user = null;
        self::$requestUserValidated = true;
    }

    public static function check(): bool
    {
        if (empty($_SESSION['user']['id'])) return false;
        if (self::$requestUserValidated) return self::$user !== null;

        try {
            $user = Database::fetch(
                'SELECT * FROM admin_users WHERE id = :id AND is_active = 1 LIMIT 1',
                ['id' => (int)$_SESSION['user']['id']]
            );
        } catch (\Throwable $e) {
            self::$requestUserValidated = true;
            self::$user = null;
            $_SESSION = [];
            return false;
        }

        self::$requestUserValidated = true;
        if (!$user) {
            $_SESSION = [];
            self::$user = null;
            return false;
        }
        self::$user = self::sessionUser($user);
        $_SESSION['user'] = self::$user;
        return true;
    }

    public static function user(): ?array
    {
        return self::check() ? self::$user : null;
    }

    public static function id(): ?int
    {
        return self::user()['id'] ?? null;
    }

    public static function hasRole(string ...$roles): bool
    {
        $user = self::user();
        return $user !== null && in_array($user['role'], $roles, true);
    }

    public static function permissions(): array
    {
        $user = self::user();
        if (!$user) return [];
        if ($user['role'] === 'super_admin') return ['*'];
        if (is_string($user['permissions']) && $user['permissions'] !== '') {
            $permissions = json_decode($user['permissions'], true);
            return is_array($permissions) ? array_values(array_filter($permissions, 'is_string')) : [];
        }
        // Existing accounts keep the access they had before permissions were added.
        $base = ['dashboard', 'excursions', 'desert-tours', 'activities', 'blog', 'bookings'];
        if ($user['role'] === 'admin') $base[] = 'settings';
        return $base;
    }

    public static function canAccess(string $permission): bool
    {
        if (!self::user()) return false;
        $permissions = self::permissions();
        return in_array('*', $permissions, true) || $permission === 'dashboard' || in_array($permission, $permissions, true);
    }

    public static function requireAuth(): void
    {
        if (!self::check()) {
            header('Location: ' . Router::url('login.php'));
            exit;
        }
    }

    public static function requireRole(string ...$roles): void
    {
        self::requireAuth();
        if (!self::hasRole(...$roles)) {
            http_response_code(403);
            exit('Forbidden: Insufficient permissions');
        }
    }

    public static function requirePermission(string $permission): void
    {
        self::requireAuth();
        if (!self::canAccess($permission)) {
            http_response_code(403);
            exit('Forbidden: This dashboard area is not assigned to your account');
        }
    }

    public static function generatePasswordHash(string $password): string
    {
        return password_hash($password, PASSWORD_DEFAULT);
    }

    private static function isSecure(): bool
    {
        return isset($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off' && $_SERVER['HTTPS'] !== '';
    }
}
