<?php
/**
 * Funny Excursions: mail settings for booking.php
 *
 * 1. Copy this file to  booking-config.php  (same folder as booking.php).
 * 2. Fill in your values.
 * 3. Never commit or share booking-config.php: it holds your password.
 *
 * Gmail needs an "App password" (Google Account > Security > 2-Step Verification > App passwords),
 * not your normal password.
 */
return [
    'smtp_host'     => 'smtp.gmail.com',
    'smtp_port'     => '587',
    'smtp_secure'   => 'tls',                 // 'tls' (port 587), 'ssl' (port 465) or 'none'
    'smtp_username' => 'your-address@gmail.com',
    'smtp_password' => 'PASTE-A-NEW-APP-PASSWORD-HERE',
    'mail_to'       => 'where-bookings-arrive@example.com',
    'mail_from_name'=> 'Funny Excursions',

    // Only needed if the website and booking.php are on DIFFERENT domains:
    // 'allowed_origins' => ['https://funny-excursions.com'],

    // Optional: keep a copy of every request on disk (use a path outside the public folder if you can)
    // 'log_file' => '/home/youruser/bookings-log.jsonl',

    // Max requests per visitor per 10 minutes (spam protection). 0 turns it off.
    // 'rate_limit' => '8',
];
