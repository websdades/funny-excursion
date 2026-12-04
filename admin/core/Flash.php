<?php
/**
 * Flash Messages for Admin Dashboard
 */

namespace FunnyExcursions\Admin\Core;

class Flash
{
    private const SESSION_KEY = 'flash_messages';
    
    public static function init(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        if (!isset($_SESSION[self::SESSION_KEY])) {
            $_SESSION[self::SESSION_KEY] = [];
        }
    }
    
    public static function set(string $type, string $message): void
    {
        self::init();
        $_SESSION[self::SESSION_KEY][] = ['type' => $type, 'message' => $message];
    }
    
    public static function success(string $message): void
    {
        self::set('success', $message);
    }
    
    public static function error(string $message): void
    {
        self::set('error', $message);
    }
    
    public static function warning(string $message): void
    {
        self::set('warning', $message);
    }
    
    public static function info(string $message): void
    {
        self::set('info', $message);
    }
    
    public static function get(): array
    {
        self::init();
        $messages = $_SESSION[self::SESSION_KEY] ?? [];
        $_SESSION[self::SESSION_KEY] = [];
        return $messages;
    }
    
    public static function has(): bool
    {
        self::init();
        return !empty($_SESSION[self::SESSION_KEY]);
    }
}