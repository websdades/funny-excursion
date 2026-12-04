<?php
/**
 * Settings Controller
 * Handles site settings management
 */

namespace FunnyExcursions\Admin\Controllers;

use FunnyExcursions\Admin\Core\Database;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Csrf;
use FunnyExcursions\Admin\Core\Helpers;
use FunnyExcursions\Admin\Core\Installer;

class SettingsController
{
    public function __construct()
    {
        Auth::requireAuth();
    }
    
    /**
     * Display settings page
     */
    public function index(): void
    {
        $user = Auth::user();
        $account = Database::fetch('SELECT id, email, full_name, username, role, created_at, last_login FROM admin_users WHERE id = :id', ['id' => $user['id']]);
        $canManageSiteSettings = Auth::canAccess('settings');
        $settings = $canManageSiteSettings ? Database::fetchAll('SELECT * FROM site_settings ORDER BY setting_key') : [];
        
        $title = 'Settings';
        $currentPage = 'settings';
        $description = 'Manage site settings';
        ob_start();
        require __DIR__ . '/../views/settings/index.php';
        $content = ob_get_clean();
        require __DIR__ . '/../views/layouts/main.php';
    }

    /** Update the signed-in administrator's profile after password re-authentication. */
    public function updateAccount(): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        Csrf::requireValid();

        $userId = Auth::id();
        $currentPassword = (string)($_POST['current_password'] ?? '');
        $fullName = trim((string)($_POST['full_name'] ?? ''));
        $email = strtolower(trim((string)($_POST['email'] ?? '')));
        $newPassword = (string)($_POST['new_password'] ?? '');

        try {
            $record = Database::fetch('SELECT * FROM admin_users WHERE id = :id AND is_active = 1', ['id' => $userId]);
            if (!$record || !password_verify($currentPassword, $record['password_hash'])) {
                throw new \InvalidArgumentException('Your current password is incorrect.');
            }
            if ($fullName === '' || strlen($fullName) > 100) throw new \InvalidArgumentException('Enter a name up to 100 characters.');
            if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) throw new \InvalidArgumentException('Enter a valid email address.');
            if (Database::fetchColumn('SELECT id FROM admin_users WHERE email = :email AND id <> :id', ['email' => $email, 'id' => $userId])) {
                throw new \InvalidArgumentException('That email address is already in use.');
            }

            $values = ['full_name' => $fullName, 'email' => $email];
            if ($newPassword !== '') {
                Installer::validatePassword($newPassword, (string)($_POST['password_confirmation'] ?? ''));
                $values['password_hash'] = password_hash($newPassword, PASSWORD_DEFAULT);
            }
            Database::update('admin_users', $values, 'id = :id', ['id' => $userId]);
            $updated = Database::fetch('SELECT * FROM admin_users WHERE id = :id', ['id' => $userId]);
            Auth::refreshSession($updated);
            Flash::success('Your account details have been updated.');
        } catch (\InvalidArgumentException $error) {
            Flash::error($error->getMessage());
        } catch (\Throwable $error) {
            error_log('Admin profile update failed: ' . $error->getMessage());
            Flash::error('Could not update your account details. Please try again.');
        }
        Helpers::redirect(route('settings'));
    }
    
    /**
     * Update settings
     */
    public function update(): void
    {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            exit('Method not allowed');
        }
        
        Csrf::requireValid();
        Auth::requirePermission('settings');
        
        $settings = $_POST['settings'] ?? [];
        
        try {
            Database::beginTransaction();
            
            foreach ($settings as $key => $value) {
                // Handle checkboxes (unchecked = not in POST)
                $setting = Database::fetch("SELECT * FROM site_settings WHERE setting_key = :key", ['key' => $key]);
                
                if (!$setting) {
                    continue; // Skip unknown settings
                }
                
                $processedValue = $value;
                
                // Process based on type
                switch ($setting['setting_type']) {
                    case 'boolean':
                        $processedValue = isset($value) && $value ? '1' : '0';
                        break;
                    case 'json':
                        // Validate JSON
                        if (!empty($value)) {
                            json_decode($value);
                            if (json_last_error() !== JSON_ERROR_NONE) {
                                throw new \Exception("Invalid JSON for setting: {$key}");
                            }
                        }
                        break;
                }
                
                Database::update('site_settings', ['setting_value' => $processedValue], 'setting_key = :key', ['key' => $key]);
            }
            
            Database::commit();
            
            // Clear settings cache
            if (function_exists('apcu_clear_cache')) {
                apcu_clear_cache();
            }
            
            Flash::success('Settings saved successfully');
            Helpers::redirect(route('settings'));
            
        } catch (\Exception $e) {
            Database::rollBack();
            Flash::error('Failed to save settings: ' . $e->getMessage());
            Helpers::redirect(route('settings'));
        }
    }
}
