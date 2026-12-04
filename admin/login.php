<?php
/**
 * Admin Login Handler
 */

require_once __DIR__ . '/bootstrap.php';

use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Router;
use FunnyExcursions\Admin\Core\Csrf;
use FunnyExcursions\Admin\Core\Installer;

$adminCount = Installer::adminCount();
$setupError = '';

if ($adminCount !== 0 && Auth::check()) redirect(route('/'));

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::requireValid();

    if (($_POST['action'] ?? '') === 'setup' && $adminCount === 0) {
        try {
            Installer::createInitialSuperAdmin(
                (string)($_POST['full_name'] ?? ''),
                (string)($_POST['email'] ?? ''),
                (string)($_POST['password'] ?? ''),
                (string)($_POST['password_confirmation'] ?? '')
            );
            Flash::success('Primary administrator created. Sign in with your new email and password.');
            redirect(route('login.php'));
        } catch (InvalidArgumentException $error) {
            $setupError = $error->getMessage();
        } catch (RuntimeException $error) {
            if (str_contains($error->getMessage(), 'already exists')) {
                Flash::error('An administrator account already exists. Please sign in.');
                redirect(route('login.php'));
            }
            error_log('Admin first-time setup failed: ' . $error->getMessage());
            $setupError = 'Setup could not be completed. Check that the database is available and try again.';
        }
        $adminCount = Installer::adminCount();
    } else {
        $email = trim((string)($_POST['email'] ?? ''));
        $password = (string)($_POST['password'] ?? '');

        if ($email === '' || $password === '') {
            Flash::error('Enter your email and password.');
            setOld(['email' => $email]);
            redirect(route('login.php'));
        }

        try {
            if (Auth::attempt($email, $password)) {
                Flash::success('Welcome back!');
                redirect(route('/'));
            }
            Flash::error('Invalid email or password, or sign-in is temporarily limited.');
            setOld(['email' => $email]);
            redirect(route('login.php'));
        } catch (Throwable $error) {
            error_log('Admin login database error: ' . $error->getMessage());
            Flash::error('The dashboard database is not ready. Start MySQL in XAMPP and finish the database setup, then try again.');
            setOld(['email' => $email]);
            redirect(route('login.php'));
        }
    }
}

if ($adminCount === 0 || $adminCount === null) {
    include __DIR__ . '/views/auth/setup.php';
} else {
    include __DIR__ . '/views/auth/login.php';
}
