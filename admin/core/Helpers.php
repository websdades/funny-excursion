<?php
/**
 * Helper Functions for Admin Dashboard
 */

namespace {

function e(mixed $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf_field(): string
{
    return \FunnyExcursions\Admin\Core\Csrf::getField();
}

function csrf_token(): string
{
    return \FunnyExcursions\Admin\Core\Csrf::getToken();
}

function route(string $path = '', array $params = []): string
{
    $url = \FunnyExcursions\Admin\Core\Router::url($path);
    
    // Separate path params from query params
    $query = [];
    foreach ($params as $key => $value) {
        $placeholder = '{' . $key . '}';
        if (str_contains($url, $placeholder)) {
            $url = str_replace($placeholder, $value, $url);
        } else {
            $query[$key] = $value;
        }
    }
    
    if (!empty($query)) {
        $url .= '?' . http_build_query($query);
    }
    
    return $url;
}

function asset(string $path): string
{
    return \FunnyExcursions\Admin\Core\Router::url('assets/' . ltrim($path, '/'));
}

function projectUrl(string $path = ''): string
{
    $base = preg_replace('#/admin$#', '', rtrim(\FunnyExcursions\Admin\Core\Router::url('/'), '/')) ?? '';
    return ($base === '' ? '' : $base) . '/' . ltrim($path, '/');
}

function adminImageUrl(?string $image): string
{
    $image = trim((string)$image);
    $remoteUrl = '';

    if ($image === '') return '';
    if (preg_match('#^(https?:)?//#i', $image)) {
        $parsed = parse_url($image);
        $host = strtolower((string)($parsed['host'] ?? ''));
        $requestHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
        if ($host !== '' && $requestHost !== '' && $host !== preg_replace('/:\\d+$/', '', $requestHost)) $remoteUrl = $image;
        $image = (string)($parsed['path'] ?? '');
    }

    $projectBase = rtrim((string)parse_url(projectUrl(), PHP_URL_PATH), '/');
    $imagePath = (string)(parse_url($image, PHP_URL_PATH) ?? $image);
    $imagePath = str_replace('\\', '/', $imagePath);
    if ($projectBase !== '' && str_starts_with($imagePath, $projectBase . '/')) {
        $imagePath = substr($imagePath, strlen($projectBase) + 1);
    }
    $imagePath = ltrim(rawurldecode($imagePath), '/');
    if ($imagePath === '') return '';
    if (!preg_match('#^(images|uploads|wp-content)/#i', $imagePath)) {
        $imagePath = 'images/' . $imagePath;
    }

    $localFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $imagePath);
    if ($remoteUrl !== '' && !is_file($localFile)) return $remoteUrl;

    return projectUrl($imagePath);
}

function adminProductImage(array $product): string
{
    $image = trim((string)($product['image'] ?? ''));
    if ($image === '' && !empty($product['legacy_key'])) {
        static $legacyImages = null;
        if ($legacyImages === null) {
            $legacyImages = [];
            foreach (glob(PROJECT_ROOT . DIRECTORY_SEPARATOR . '*' . DIRECTORY_SEPARATOR . 'index.html') ?: [] as $page) {
                $html = (string)@file_get_contents($page);
                if (!preg_match('/window\\.FE_TRIP_ID\\s*=\\s*["\\x27]([^"\\x27]+)["\\x27]/', $html, $keyMatch)) continue;
                if (!preg_match('/<meta\\b(?=[^>]*\\bproperty=["\\x27]og:image["\\x27])(?=[^>]*\\bcontent=["\\x27]([^"\\x27]+)["\\x27])[^>]*>/i', $html, $imageMatch)) continue;
                $legacyImages[$keyMatch[1]] = $imageMatch[1];
            }
        }
        $image = (string)($legacyImages[$product['legacy_key']] ?? '');
        if ($image === '' && preg_match('/^blog-(.+)$/', (string)$product['legacy_key'], $blogKey)) {
            $blogFile = PROJECT_ROOT . DIRECTORY_SEPARATOR . 'blogs' . DIRECTORY_SEPARATOR . $blogKey[1] . '.html';
            if (is_file($blogFile)) {
                $html = (string)@file_get_contents($blogFile);
                if (preg_match('/<meta\\b(?=[^>]*\\bproperty=["\\x27]og:image["\\x27])(?=[^>]*\\bcontent=["\\x27]([^"\\x27]+)["\\x27])[^>]*>/i', $html, $imageMatch)) {
                    $image = $imageMatch[1];
                }
            }
        }
    }

    return adminImageUrl($image);
}

function sanitizeBlogHtml(string $content): string
{
    $content = trim(str_replace(['\\<', '\\>'], ['<', '>'], $content));
    if ($content === '' || !preg_match('/<\/?[a-z][^>]*>/i', $content)) return $content;
    if (!class_exists('DOMDocument')) return htmlspecialchars($content, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $previousErrorMode = libxml_use_internal_errors(true);
    $document = new \DOMDocument('1.0', 'UTF-8');
    $document->loadHTML('<!doctype html><html><head><meta charset="utf-8"></head><body><div id="blog-content">' . $content . '</div></body></html>', LIBXML_NONET | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    libxml_use_internal_errors($previousErrorMode);

    $root = $document->getElementsByTagName('div')->item(0);
    if (!$root) return '';

    $allowed = ['h2', 'h3', 'h4', 'p', 'strong', 'b', 'em', 'i', 'u', 'a', 'blockquote', 'ul', 'ol', 'li', 'br', 'hr'];
    $blocked = ['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math', 'form', 'input', 'button', 'textarea'];
    $sanitizeNode = function (\DOMNode $node) use (&$sanitizeNode, $document, $allowed, $blocked): ?\DOMNode {
        if ($node->nodeType === XML_TEXT_NODE) return $document->createTextNode($node->nodeValue ?? '');
        if ($node->nodeType !== XML_ELEMENT_NODE) return null;

        $tag = strtolower($node->nodeName);
        if (in_array($tag, $blocked, true)) return null;
        $children = [];
        foreach ($node->childNodes as $child) {
            $safeChild = $sanitizeNode($child);
            if ($safeChild) $children[] = $safeChild;
        }

        if (!in_array($tag, $allowed, true)) {
            $fragment = $document->createDocumentFragment();
            foreach ($children as $child) $fragment->appendChild($child);
            return $fragment;
        }

        $safe = $document->createElement($tag);
        if ($tag === 'a') {
            $href = trim($node->getAttribute('href'));
            $scheme = strtolower((string)parse_url($href, PHP_URL_SCHEME));
            $validHref = $href !== ''
                && !preg_match('/[\x00-\x20]/', $href)
                && !str_starts_with($href, '//')
                && ($scheme === '' || in_array($scheme, ['http', 'https', 'mailto', 'tel'], true));
            if ($validHref) $safe->setAttribute('href', $href);
            if ($node->hasAttribute('title')) $safe->setAttribute('title', $node->getAttribute('title'));
            if ($node->getAttribute('target') === '_blank') {
                $safe->setAttribute('target', '_blank');
                $safe->setAttribute('rel', 'noopener noreferrer');
            }
        }
        foreach ($children as $child) $safe->appendChild($child);
        return $safe;
    };

    $html = '';
    foreach ($root->childNodes as $child) {
        $safeChild = $sanitizeNode($child);
        if ($safeChild) $html .= $document->saveHTML($safeChild);
    }
    return trim($html);
}

function old(string $key, mixed $default = ''): mixed
{
    $value = $_SESSION['old'] ?? [];
    foreach (explode('.', $key) as $segment) {
        if (!is_array($value) || !array_key_exists($segment, $value)) return $default;
        $value = $value[$segment];
    }
    return $value;
}

function setOld(array $data): void
{
    $_SESSION['old'] = $data;
}

function clearOld(): void
{
    unset($_SESSION['old']);
}

function flash(): array
{
    return \FunnyExcursions\Admin\Core\Flash::get();
}

function auth(): ?array
{
    return \FunnyExcursions\Admin\Core\Auth::user();
}

function can(string ...$roles): bool
{
    return \FunnyExcursions\Admin\Core\Auth::hasRole(...$roles);
}

function setting(string $key, mixed $default = null): mixed
{
    $result = \FunnyExcursions\Admin\Core\Database::fetch(
        "SELECT `setting_value`, `setting_type` FROM `site_settings` WHERE `setting_key` = :key",
        ['key' => $key]
    );
    
    if (!$result) {
        return $default;
    }
    
    return match ($result['setting_type']) {
        'number' => (float)$result['setting_value'],
        'boolean' => (bool)$result['setting_value'],
        'json' => json_decode($result['setting_value'], true),
        default => $result['setting_value'],
    };
}

function formatDate(string $date, string $format = 'M d, Y'): string
{
    return date($format, strtotime($date));
}

function formatDateTime(string $datetime, string $format = 'M d, Y H:i'): string
{
    return date($format, strtotime($datetime));
}

function slugify(string $text): string
{
    $text = mb_strtolower($text, 'UTF-8');
    $text = preg_replace('/[^\p{L}\p{N}\s-]/u', '', $text);
    $text = preg_replace('/[\s-]+/', '-', $text);
    return trim($text, '-');
}

function generateId(string $prefix): string
{
    $ids = \FunnyExcursions\Admin\Core\Database::fetchAll(
        "SELECT `id` FROM `products` WHERE `id` LIKE :prefix",
        ['prefix' => $prefix . '-%']
    );
    $max = 0;
    foreach ($ids as $row) {
        if (preg_match('/^' . preg_quote($prefix, '/') . '-(\d+)$/', $row['id'], $match)) {
            $max = max($max, (int)$match[1]);
        }
    }
    return sprintf('%s-%03d', $prefix, $max + 1);
}

function generateBookingReference(): string
{
    return 'FE-' . date('Ymd') . '-' . str_pad((string)random_int(1, 999), 3, '0', STR_PAD_LEFT);
}

function jsonResponse(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function redirect(string $url, int $status = 302): void
{
    http_response_code($status);
    header('Location: ' . $url);
    exit;
}

function back(): void
{
    $referer = $_SERVER['HTTP_REFERER'] ?? route('/');
    redirect($referer);
}

function isAjax(): bool
{
    return !empty($_SERVER['HTTP_X_REQUESTED_WITH']) && 
           strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
}

function config(string $key, mixed $default = null): mixed
{
    $keys = explode('.', $key);
    $value = require __DIR__ . '/../config/app.php';
    
    foreach ($keys as $k) {
        if (!isset($value[$k])) {
            return $default;
        }
        $value = $value[$k];
    }
    
    return $value;
}

function view(string $path, array $data = []): void
{
    extract($data);
    include __DIR__ . "/../views/{$path}.php";
}

function langName(string $code): string
{
    $languages = [
        'en' => 'English',
        'fr' => 'Français',
        'es' => 'Español',
        'de' => 'Deutsch',
    ];
    return $languages[$code] ?? $code;
}

function langNativeName(string $code): string
{
    $languages = [
        'en' => 'English',
        'fr' => 'Français',
        'es' => 'Español',
        'de' => 'Deutsch',
    ];
    return $languages[$code] ?? $code;
}

function availableLanguages(): array
{
    return \FunnyExcursions\Admin\Core\Database::fetchAll(
        "SELECT `code`, `name`, `native_name` FROM `languages` WHERE `is_active` = 1 ORDER BY `sort_order`"
    );
}

function productTypes(): array
{
    return \FunnyExcursions\Admin\Core\Database::fetchAll(
        "SELECT * FROM `product_types` ORDER BY `sort_order`"
    );
}

function auditLog(string $action, string $entityType, ?string $entityId = null, ?array $oldData = null, ?array $newData = null): void
{
    \FunnyExcursions\Admin\Core\Database::insert('audit_log', [
        'user_id' => \FunnyExcursions\Admin\Core\Auth::id(),
        'action' => $action,
        'entity_type' => $entityType,
        'entity_id' => $entityId,
        'old_data' => $oldData ? json_encode($oldData) : null,
        'new_data' => $newData ? json_encode($newData) : null,
        'ip_address' => $_SERVER['REMOTE_ADDR'] ?? null,
        'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? null,
    ]);
}
}

namespace FunnyExcursions\Admin\Core {
    /** Namespaced facade retained for controllers that call Helpers:: methods. */
    final class Helpers
    {
        public static function redirect(string $url, int $status = 302): void
        {
            \redirect($url, $status);
        }

        public static function jsonResponse(array $data, int $status = 200): void
        {
            \jsonResponse($data, $status);
        }
    }
}
