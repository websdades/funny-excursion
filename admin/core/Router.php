<?php
/**
 * Simple Router for Admin Dashboard
 */

namespace FunnyExcursions\Admin\Core;

class Router
{
    private static array $routes = [];
    private static string $basePath = '/admin';
    
    public static function setBasePath(string $path): void
    {
        self::$basePath = rtrim($path, '/');
    }
    
    public static function get(string $pattern, callable $handler): void
    {
        self::$routes['GET'][$pattern] = $handler;
    }
    
    public static function post(string $pattern, callable $handler): void
    {
        self::$routes['POST'][$pattern] = $handler;
    }
    
    public static function any(string $pattern, callable $handler): void
    {
        self::$routes['GET'][$pattern] = $handler;
        self::$routes['POST'][$pattern] = $handler;
    }
    
    public static function dispatch(string $method, string $uri): void
    {
        $method = strtoupper($method);
        $uri = self::normalizeUri($uri);
        
        // Try exact match first
        if (isset(self::$routes[$method][$uri])) {
            call_user_func(self::$routes[$method][$uri]);
            return;
        }
        
        // Try pattern matching
        foreach (self::$routes[$method] ?? [] as $pattern => $handler) {
            $params = self::matchPattern($pattern, $uri);
            if ($params !== false) {
                call_user_func($handler, $params);
                return;
            }
        }
        
        // 404
        http_response_code(404);
        self::render404();
    }
    
    private static function normalizeUri(string $uri): string
    {
        // Remove query string
        $uri = parse_url($uri, PHP_URL_PATH);
        // Remove base path
        if (str_starts_with($uri, self::$basePath)) {
            $uri = substr($uri, strlen(self::$basePath));
        }
        // Ensure leading slash
        if ($uri === '' || $uri[0] !== '/') {
            $uri = '/' . $uri;
        }
        // Remove trailing slash except for root
        if (strlen($uri) > 1 && $uri[-1] === '/') {
            $uri = rtrim($uri, '/');
        }
        return $uri;
    }
    
    private static function matchPattern(string $pattern, string $uri): array|false
    {
        // Convert pattern to regex
        $regex = preg_replace('/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/', '(?P<$1>[^/]+)', $pattern);
        $regex = '#^' . $regex . '$#';
        
        if (preg_match($regex, $uri, $matches)) {
            // Filter out numeric keys
            return array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);
        }
        
        return false;
    }
    
    public static function url(string $path = ''): string
    {
        return self::$basePath . '/' . ltrim($path, '/');
    }
    
    private static function render404(): void
    {
        include __DIR__ . '/../views/errors/404.php';
    }
}