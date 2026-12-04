<?php
/**
 * Admin Logout Handler
 */

require_once __DIR__ . '/bootstrap.php';

use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Flash;
use FunnyExcursions\Admin\Core\Csrf;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}
Csrf::requireValid();
Auth::logout();
Flash::success('You have been signed out');
redirect(route('login'));
