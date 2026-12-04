<?php
namespace FunnyExcursions\Admin\Controllers;

use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Csrf;
use FunnyExcursions\Admin\Core\Database;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Helpers;
use FunnyExcursions\Admin\Core\Installer;

class AdminManagementController
{
    private const PERMISSIONS = [
        'dashboard' => 'Dashboard',
        'excursions' => 'Excursions',
        'desert-tours' => 'Desert tours',
        'activities' => 'Activities',
        'blog' => 'Blog',
        'bookings' => 'Bookings',
        'settings' => 'Website settings',
    ];

    public static function permissionOptions(): array
    {
        return self::PERMISSIONS;
    }

    public function __construct()
    {
        Auth::requireRole('super_admin');
        Installer::ensurePermissionsColumn();
    }

    public function index(): void
    {
        $admins = Database::fetchAll(
            'SELECT id, username, email, full_name, role, permissions, is_active, created_at, last_login
             FROM admin_users ORDER BY (role = \'super_admin\') DESC, created_at DESC'
        );
        $title = 'Admin Management';
        $currentPage = 'admins';
        $description = 'Manage dashboard accounts and their access';
        $headerActions = '<a href="' . route('admins/create') . '" class="bg-brand text-white px-4 py-2 rounded-xl font-medium hover:bg-brand-600 transition">+ Add Admin / إضافة أدمن</a>';
        ob_start();
        require __DIR__ . '/../views/admins/list.php';
        $content = ob_get_clean();
        require __DIR__ . '/../views/layouts/main.php';
    }

    public function form(?int $id = null): void
    {
        $admin = null;
        if ($id !== null) {
            $admin = Database::fetch(
                'SELECT id, username, email, full_name, role, permissions, is_active, created_at, last_login FROM admin_users WHERE id = :id',
                ['id' => $id]
            );
            if (!$admin) {
                http_response_code(404);
                exit('Administrator not found');
            }
            if ($admin['role'] === 'super_admin' || (int)$admin['id'] === Auth::id()) {
                http_response_code(403);
                exit('Manage your own account in Settings. The primary administrator is protected.');
            }
            $admin['permissions'] = $this->decodePermissions($admin['permissions'] ?? null);
        } else {
            $admin = ['full_name' => '', 'email' => '', 'role' => 'admin', 'permissions' => ['dashboard'], 'is_active' => 1];
        }

        $title = $id === null ? 'Add Administrator' : 'Edit Administrator';
        $currentPage = 'admins';
        $description = 'Choose an account role, status, and dashboard access';
        ob_start();
        require __DIR__ . '/../views/admins/form.php';
        $content = ob_get_clean();
        clearOld();
        require __DIR__ . '/../views/layouts/main.php';
    }

    public function store(): void
    {
        $this->requirePost();
        $fullName = trim((string)($_POST['full_name'] ?? ''));
        $email = strtolower(trim((string)($_POST['email'] ?? '')));
        $password = (string)($_POST['password'] ?? '');
        $confirmation = (string)($_POST['password_confirmation'] ?? '');
        $role = (string)($_POST['role'] ?? 'admin');

        try {
            $this->validateIdentity($fullName, $email, $role);
            Installer::validatePassword($password, $confirmation);
            if (Database::fetchColumn('SELECT id FROM admin_users WHERE email = :email', ['email' => $email])) {
                throw new \InvalidArgumentException('That email address is already in use.');
            }
            $permissions = $this->cleanPermissions($_POST['permissions'] ?? []);
            $username = $this->makeUsername($email);
            Database::insert('admin_users', [
                'username' => $username,
                'email' => $email,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
                'full_name' => $fullName,
                'role' => $role,
                'permissions' => json_encode($permissions, JSON_THROW_ON_ERROR),
                'is_active' => isset($_POST['is_active']) ? 1 : 0,
            ]);
            Flash::success('Administrator account created successfully.');
            Helpers::redirect(route('admins'));
        } catch (\InvalidArgumentException $error) {
            Flash::error($error->getMessage());
            setOld(['full_name' => $fullName, 'email' => $email, 'role' => $role, 'permissions' => $_POST['permissions'] ?? [], 'is_active' => isset($_POST['is_active'])]);
            Helpers::redirect(route('admins/create'));
        } catch (\Throwable $error) {
            error_log('Admin account creation failed: ' . $error->getMessage());
            Flash::error('Could not create this administrator. Check that the email is unique and try again.');
            setOld(['full_name' => $fullName, 'email' => $email, 'role' => $role, 'permissions' => $_POST['permissions'] ?? [], 'is_active' => isset($_POST['is_active'])]);
            Helpers::redirect(route('admins/create'));
        }
    }

    public function update(int $id): void
    {
        $this->requirePost();
        $admin = $this->editableAdmin($id);
        if (!$admin) return;
        $fullName = trim((string)($_POST['full_name'] ?? ''));
        $email = strtolower(trim((string)($_POST['email'] ?? '')));
        $role = (string)($_POST['role'] ?? 'admin');
        $newPassword = (string)($_POST['password'] ?? '');

        try {
            $this->validateIdentity($fullName, $email, $role);
            if (Database::fetchColumn('SELECT id FROM admin_users WHERE email = :email AND id <> :id', ['email' => $email, 'id' => $id])) {
                throw new \InvalidArgumentException('That email address is already in use.');
            }
            $values = [
                'email' => $email,
                'full_name' => $fullName,
                'role' => $role,
                'permissions' => json_encode($this->cleanPermissions($_POST['permissions'] ?? []), JSON_THROW_ON_ERROR),
                'is_active' => isset($_POST['is_active']) ? 1 : 0,
            ];
            if ($newPassword !== '') {
                Installer::validatePassword($newPassword, (string)($_POST['password_confirmation'] ?? ''));
                $values['password_hash'] = password_hash($newPassword, PASSWORD_DEFAULT);
            }
            Database::update('admin_users', $values, 'id = :id', ['id' => $id]);
            Flash::success('Administrator account updated successfully.');
            Helpers::redirect(route('admins'));
        } catch (\InvalidArgumentException $error) {
            Flash::error($error->getMessage());
            Helpers::redirect(route('admins/{id}/edit', ['id' => $id]));
        } catch (\Throwable $error) {
            error_log('Admin account update failed: ' . $error->getMessage());
            Flash::error('Could not update this administrator.');
            Helpers::redirect(route('admins/{id}/edit', ['id' => $id]));
        }
    }

    public function delete(int $id): void
    {
        $this->requirePost();
        $admin = $this->editableAdmin($id);
        if (!$admin) return;
        Database::delete('admin_users', 'id = :id AND role <> :role', ['id' => $id, 'role' => 'super_admin']);
        Flash::success('Administrator account permanently deleted.');
        Helpers::redirect(route('admins'));
    }

    private function editableAdmin(int $id): ?array
    {
        $admin = Database::fetch('SELECT id, role FROM admin_users WHERE id = :id', ['id' => $id]);
        if (!$admin) {
            Flash::error('Administrator account not found.');
            Helpers::redirect(route('admins'));
        }
        if ($admin['role'] === 'super_admin' || $id === Auth::id()) {
            Flash::error('The primary administrator and your current account cannot be changed here.');
            Helpers::redirect(route('admins'));
        }
        return $admin;
    }

    private function requirePost(): void
    {
        Auth::requireRole('super_admin');
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        Csrf::requireValid();
    }

    private function validateIdentity(string $name, string $email, string $role): void
    {
        if ($name === '' || strlen($name) > 100) throw new \InvalidArgumentException('Enter a name up to 100 characters.');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) throw new \InvalidArgumentException('Enter a valid email address.');
        if (!in_array($role, ['admin', 'editor'], true)) throw new \InvalidArgumentException('Choose a valid administrator role.');
    }

    private function cleanPermissions(mixed $permissions): array
    {
        if (!is_array($permissions)) return [];
        $selected = array_intersect(array_keys(self::PERMISSIONS), array_map('strval', $permissions));
        return array_values(array_unique(array_merge(['dashboard'], $selected)));
    }

    private function decodePermissions(?string $permissions): array
    {
        $decoded = $permissions ? json_decode($permissions, true) : [];
        return is_array($decoded) ? $this->cleanPermissions($decoded) : [];
    }

    private function makeUsername(string $email): string
    {
        $base = substr(preg_replace('/[^a-z0-9_.-]/', '', strstr($email, '@', true) ?: 'admin') ?: 'admin', 0, 42);
        $username = $base;
        for ($suffix = 1; Database::fetchColumn('SELECT id FROM admin_users WHERE username = :username', ['username' => $username]); $suffix++) {
            $username = $base . $suffix;
        }
        return $username;
    }
}
