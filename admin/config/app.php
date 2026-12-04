<?php
/**
 * Application Configuration
 */

return [
    'name' => 'Funny Excursions Admin',
    'version' => '1.0.0',
    'debug' => false,
    'timezone' => 'Africa/Casablanca',
    'locale' => 'en',
    'url' => 'https://funny-excursions.com',
    'admin_url' => 'https://funny-excursions.com/admin',
    'languages' => ['en', 'fr', 'es', 'de'],
    'default_language' => 'en',
    'pagination' => [
        'per_page' => 20,
    ],
    'images' => [
        'path' => '/images/',
        'admin_path' => '../images/',
        'max_size' => 5 * 1024 * 1024, // 5MB
        'allowed_types' => ['image/jpeg', 'image/png', 'image/webp'],
    ],
    'booking' => [
        'min_adults_private' => 2,
        'default_currency' => 'EUR',
        'base_currency' => 'USD',
    ],
];
