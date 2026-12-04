<?php
/**
 * CSRF Protection for Admin Dashboard
 */

namespace FunnyExcursions\Admin\Core;

class Csrf
{
    private const TOKEN_NAME = 'csrf_token';
    private const TOKEN_LENGTH = 32;
    
    public static function init(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        if (empty($_SESSION[self::TOKEN_NAME])) {
            $_SESSION[self::TOKEN_NAME] = bin2hex(random_bytes(self::TOKEN_LENGTH));
        }
    }
    
    public static function getToken(): string
    {
        self::init();
        return $_SESSION[self::TOKEN_NAME];
    }
    
    public static function getField(): string
    {
        return sprintf('<input type="hidden" name="%s" value="%s">', self::TOKEN_NAME, self::getToken());
    }
    
    public static function validate(?string $token = null): bool
    {
        self::init();
        
        if ($token === null) {
            $token = $_POST[self::TOKEN_NAME] ?? $_GET[self::TOKEN_NAME] ?? '';
        }
        
        if (empty($token) || empty($_SESSION[self::TOKEN_NAME])) {
            return false;
        }
        
        return hash_equals($_SESSION[self::TOKEN_NAME], $token);
    }
    
    public static function requireValid(): void
    {
        if (!self::validate()) {
            http_response_code(403);
            exit('CSRF token validation failed');
        }
    }
    
    public static function rotate(): void
    {
        $_SESSION[self::TOKEN_NAME] = bin2hex(random_bytes(self::TOKEN_LENGTH));
    }
}