<?php
/** Imports the current static catalog without editing or deleting public files. */
namespace FunnyExcursions\Admin\Core;

use DOMDocument;
use DOMXPath;
use Throwable;

final class CatalogImporter
{
    private const LANGUAGES = ['en', 'fr', 'es', 'de'];
    private const PREFIX = ['excursion' => 'EXC', 'desert_tour' => 'DES', 'activity' => 'ACT', 'blog' => 'BLOG'];

    public static function import(): array
    {
        $products = 0;
        $translations = 0;
        $warnings = [];
        $typeByKey = self::typeMap();
        $root = PROJECT_ROOT;

        foreach (glob($root . DIRECTORY_SEPARATOR . '*/index.html') ?: [] as $file) {
            if (str_contains($file, DIRECTORY_SEPARATOR . 'admin' . DIRECTORY_SEPARATOR)) continue;
            $html = (string)file_get_contents($file);
            if (!preg_match('/window\.FE_TRIP_ID\s*=\s*["\']([^"\']+)["\']/', $html, $keyMatch)) continue;
            $key = $keyMatch[1];
            $type = $typeByKey[$key] ?? null;
            if (!$type) continue;

            $paths = self::alternatePaths($html);
            $records = [];
            foreach (self::LANGUAGES as $lang) {
                $path = $paths[$lang] ?? null;
                $localeFile = $path ? self::pathToFile($path) : null;
                $records[$lang] = $localeFile && is_file($localeFile) ? self::pageRecord($localeFile, $lang, false) : null;
            }
            if (!$records['en']) continue;
            $slug = self::slugFromPath($paths['en'] ?? ('/' . basename(dirname($file)) . '/'));
            self::saveRecord($type, $key, $slug, $records, self::sharedTripData($records['en'], $type), $products, $translations, $warnings);
        }

        self::importBlogs($products, $translations, $warnings);
        return compact('products', 'translations', 'warnings');
    }

    private static function typeMap(): array
    {
        $map = [];
        foreach ([
            'excursion' => ['essaouira','ourika','troisvallees','imlil','aitbenhaddou','ouzoud','agadir','safran'],
            'desert_tour' => ['ouarzazate2','zagora2','merzouga3','fes4','chegaga5'],
            'activity' => ['citytour','historictour','fantasia','camelride','quad','buggy','agafaycombo','agafaylunch','balloon','horseback','parachute','agafay'],
        ] as $type => $keys) foreach ($keys as $key) $map[$key] = $type;
        return $map;
    }

    private static function alternatePaths(string $html): array
    {
        $doc = self::document($html);
        $xpath = new DOMXPath($doc);
        $paths = [];
        foreach ($xpath->query('//link[@rel="alternate"][@hreflang]') ?: [] as $link) {
            $lang = strtolower(substr($link->getAttribute('hreflang'), 0, 2));
            if (in_array($lang, self::LANGUAGES, true)) $paths[$lang] = (string)(parse_url($link->getAttribute('href'), PHP_URL_PATH) ?: '');
        }
        return $paths;
    }

    private static function pathToFile(string $path): ?string
    {
        $path = trim(rawurldecode($path), '/');
        if ($path === '') return null;
        if (preg_match('#^(fr|es|de)/(.+)$#', $path, $m)) {
            $base = PROJECT_ROOT . DIRECTORY_SEPARATOR . $m[1] . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $m[2]);
        } else {
            $base = PROJECT_ROOT . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path);
        }
        if (str_ends_with(strtolower($base), '.html')) return $base;
        return rtrim($base, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'index.html';
    }

    private static function pageRecord(string $file, string $language, bool $blog): ?array
    {
        $html = (string)file_get_contents($file);
        $doc = self::document($html);
        $xpath = new DOMXPath($doc);
        $h1 = trim($xpath->evaluate('string((//h1)[1])'));
        if ($h1 === '') return null;
        $metaDescription = self::meta($xpath, 'name', 'description');
        $metaTitle = self::nodeText($xpath, '//title');
        $imageUrl = self::meta($xpath, 'property', 'og:image');
        $imagePath = parse_url($imageUrl, PHP_URL_PATH) ?: '';
        $image = ltrim($imagePath, '/');
        $jsonData = [];
        foreach ($xpath->query('//script[@type="application/ld+json"]') ?: [] as $script) {
            $decoded = json_decode($script->textContent, true);
            if (is_array($decoded)) $jsonData = array_merge($jsonData, self::isList($decoded) ? $decoded : [$decoded]);
        }
        $schema = null;
        foreach ($jsonData as $item) {
            if (in_array($blog ? 'Article' : 'TouristTrip', (array)($item['@type'] ?? []), true)) { $schema = $item; break; }
        }
        $description = trim((string)($schema['description'] ?? $metaDescription));
        $duration = $distance = '';
        $pageFacts = $xpath->query('//*[@data-prerendered]')->item(0);
        if ($pageFacts) {
            $factsText = preg_replace('/\s+/u', ' ', $pageFacts->textContent) ?: '';
            if (preg_match('/(?:duration|durée|duración|dauer)\s*:\s*([^·|]+)/iu', $factsText, $factMatch)) $duration = trim($factMatch[1]);
            if (preg_match('/\b\d[\d,.]*\s*km\s+(?:from|de|desde|von)\s+[^·|]+/iu', $factsText, $factMatch)) $distance = trim($factMatch[0]);
        }
        if ($blog) {
            $contentBlocks = [];
            $contentRoot = $xpath->query('//main//article//*[contains(concat(" ", normalize-space(@class), " "), " lg:col-span-8 ")]')->item(0);
            if ($contentRoot) foreach ($contentRoot->childNodes as $child) {
                if ($child->nodeType !== XML_ELEMENT_NODE || strtolower($child->nodeName) === 'img') continue;
                $text = trim(preg_replace('/\s+/u', ' ', $child->textContent) ?: '');
                if ($text !== '') $contentBlocks[] = $text;
            }
            if ($contentBlocks) $description = implode("\n\n", $contentBlocks);
        }
        $highlights = $includes = $excludes = [];
        if (!$blog) {
            $box = $xpath->query('//*[@data-prerendered]')->item(0);
            if ($box) foreach ($xpath->query('.//h2', $box) ?: [] as $heading) {
                $label = mb_strtolower(trim($heading->textContent), 'UTF-8');
                $list = $xpath->query('following-sibling::*[1][self::ul]', $heading)->item(0);
                if (!$list) continue;
                $items = [];
                foreach ($xpath->query('.//li', $list) ?: [] as $li) $items[] = trim($li->textContent);
                if (str_contains($label, 'highlight') || str_contains($label, 'point fort') || str_contains($label, 'destacad') || str_contains($label, 'höhepunkt')) $highlights = $items;
                elseif (str_contains($label, 'not included') || str_contains($label, 'non inclus') || str_contains($label, 'no incluido') || str_contains($label, 'nicht enthalten') || (str_contains($label, 'nicht') && str_contains($label, 'inklusi'))) $excludes = $items;
                elseif (str_contains($label, 'included') || str_contains($label, 'inclus') || str_contains($label, 'incluido') || str_contains($label, 'incluye') || str_contains($label, 'enthalten') || str_contains($label, 'inklusi')) $includes = $items;
            }
        }
        return [
            'title' => $h1,
            'short_description' => $metaDescription,
            'description' => $description,
            'slug' => self::slugFromPath((string)(parse_url(self::canonical($xpath), PHP_URL_PATH) ?: $file)),
            'meta_title' => $metaTitle ?: $h1,
            'meta_description' => $metaDescription,
            'image' => $image,
            'duration' => $duration,
            'distance' => $distance,
            'schema_data' => $schema ?: [],
            'highlights' => $highlights,
            'includes' => $includes,
            'not_included' => $excludes,
        ];
    }

    private static function sharedTripData(array $record, string $type): array
    {
        $offers = $record['schema_data']['offers'] ?? [];
        if (isset($offers['@type'])) $offers = [$offers];
        $pricing = ['private' => null, 'group' => null];
        $activityAmount = 0.0;
        foreach ($offers as $offer) {
            $name = mb_strtolower((string)($offer['name'] ?? ''), 'UTF-8');
            $price = (float)($offer['price'] ?? 0);
            if ($price <= 0) continue;
            if ($type === 'activity' && $activityAmount <= 0) $activityAmount = $price;
            if (str_contains($name, 'group')) $pricing['group'] = ['amount' => $price, 'per' => 'person'];
            elseif (str_contains($name, 'private')) $pricing['private'] = ['amount' => $price, 'per' => 'trip'];
        }
        $first = $pricing['private'] ?: $pricing['group'] ?: ['amount' => 0, 'per' => 'trip'];
        if ($type === 'activity') {
            return [
                'image' => $record['image'] ?: null,
                'pricing_data' => ['person' => $activityAmount ?: (float)$first['amount'], 'transport' => ['type' => 'none']],
                'schema_data' => $record['schema_data'],
                'og_image' => $record['image'] ?: null,
            ];
        }
        $pricing = ['private' => $pricing['private'] ?: $first, 'group' => $pricing['group']];
        return [
            'image' => $record['image'] ?: null,
            'duration' => $record['duration'] ?: '',
            'distance' => $record['distance'] ?: '',
            'pricing_data' => $pricing,
            'schema_data' => $record['schema_data'],
            'og_image' => $record['image'] ?: null,
        ];
    }

    private static function importBlogs(int &$products, int &$translations, array &$warnings): void
    {
        $lists = [];
        foreach (self::LANGUAGES as $lang) {
            $file = PROJECT_ROOT . ($lang === 'en' ? '' : DIRECTORY_SEPARATOR . $lang) . DIRECTORY_SEPARATOR . 'blog.html';
            if (!is_file($file)) { $lists[$lang] = []; continue; }
            $xpath = new DOMXPath(self::document((string)file_get_contents($file)));
            $lists[$lang] = [];
            foreach ($xpath->query('//*[@id="blog-grid"]/article') ?: [] as $article) {
                $href = '';
                foreach ($xpath->query('.//a[@href]', $article) ?: [] as $anchor) {
                    $candidate = $anchor->getAttribute('href');
                    if (str_contains($candidate, 'blogs/')) { $href = $candidate; break; }
                }
                if ($href !== '') $lists[$lang][] = $href;
            }
        }
        $enFiles = $lists['en'] ?? [];
        foreach ($enFiles as $index => $href) {
            $records = [];
            foreach (self::LANGUAGES as $lang) {
                $localized = $lists[$lang][$index] ?? null;
                if (!$localized) { $records[$lang] = null; continue; }
                $folder = $lang === 'en' ? PROJECT_ROOT : PROJECT_ROOT . DIRECTORY_SEPARATOR . $lang;
                $path = $folder . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $localized);
                $records[$lang] = is_file($path) ? self::pageRecord($path, $lang, true) : null;
                if ($records[$lang]) $records[$lang]['slug'] = self::slugFromPath($localized);
            }
            if (!$records['en']) continue;
            $englishSlug = self::slugFromPath($href);
            $legacyKey = 'blog-' . $englishSlug;
            self::saveRecord('blog', $legacyKey, $englishSlug, $records, ['image' => $records['en']['image'], 'og_image' => $records['en']['image']], $products, $translations, $warnings);
        }
    }

    private static function saveRecord(string $type, string $legacyKey, string $slug, array $records, array $shared, int &$products, int &$translationCount, array &$warnings): void
    {
        if (Database::fetch('SELECT id FROM products WHERE legacy_key = :key', ['key' => $legacyKey])) return;
        $missing = [];
        foreach (self::LANGUAGES as $lang) if (empty($records[$lang]['title']) || empty($records[$lang]['description'])) $missing[] = $lang;
        if ($missing) $warnings[] = $legacyKey . ': imported as draft; missing complete translations for ' . implode(', ', $missing);
        $prefix = self::PREFIX[$type];
        $id = self::nextId($prefix);
        try {
            Database::transaction(function () use ($type, $legacyKey, $slug, $records, $shared, $missing, $id, &$translationCount) {
                Database::insert('products', [
                    'id' => $id, 'legacy_key' => $legacyKey, 'type_id' => $type, 'slug' => $slug,
                    'status' => $missing ? 'draft' : 'published', 'sort_order' => 0,
                    'image' => $shared['image'] ?? null, 'og_image' => $shared['og_image'] ?? null,
                    'pricing_data' => isset($shared['pricing_data']) ? json_encode($shared['pricing_data'], JSON_UNESCAPED_UNICODE) : null,
                    'schema_data' => isset($shared['schema_data']) ? json_encode($shared['schema_data'], JSON_UNESCAPED_UNICODE) : null,
                    'published_at' => $missing ? null : date('Y-m-d H:i:s'),
                ]);
                foreach (self::LANGUAGES as $lang) {
                    $t = $records[$lang] ?? null;
                    if (!$t || empty($t['title'])) continue;
                    Database::insert('product_translations', [
                        'product_id' => $id, 'language_code' => $lang, 'slug' => $t['slug'] ?: $slug,
                        'title' => $t['title'], 'tagline' => $t['short_description'] ?: null,
                        'short_description' => $t['short_description'] ?: null, 'description' => $t['description'] ?: null,
                        'highlights' => json_encode($t['highlights'], JSON_UNESCAPED_UNICODE),
                        'includes' => json_encode($t['includes'], JSON_UNESCAPED_UNICODE),
                        'not_included' => json_encode($t['not_included'], JSON_UNESCAPED_UNICODE),
                        'meta_title' => $t['meta_title'], 'meta_description' => $t['meta_description'],
                        'schema_data' => json_encode($t['schema_data'], JSON_UNESCAPED_UNICODE),
                    ]);
                    $translationCount++;
                }
            });
            $products++;
        } catch (Throwable $error) {
            $warnings[] = $legacyKey . ': ' . $error->getMessage();
        }
    }

    private static function nextId(string $prefix): string
    {
        $ids = Database::fetchAll('SELECT id FROM products WHERE id LIKE :prefix', ['prefix' => $prefix . '-%']);
        $max = 0;
        foreach ($ids as $row) if (preg_match('/-(\d+)$/', $row['id'], $m)) $max = max($max, (int)$m[1]);
        return $prefix . '-' . sprintf('%03d', $max + 1);
    }

    private static function canonical(DOMXPath $xpath): string
    {
        return (string)$xpath->evaluate('string((//link[@rel="canonical"]/@href)[1])');
    }

    private static function meta(DOMXPath $xpath, string $attribute, string $value): string
    {
        $nodes = $xpath->query('//meta[@' . $attribute . '="' . $value . '"]/@content');
        return trim($nodes && $nodes->length ? $nodes->item(0)->nodeValue : '');
    }

    private static function nodeText(DOMXPath $xpath, string $query): string
    {
        return trim((string)$xpath->evaluate('string((' . $query . ')[1])'));
    }

    private static function slugFromPath(string $path): string
    {
        $segment = basename(rtrim((string)(parse_url($path, PHP_URL_PATH) ?: $path), '/'));
        $segment = preg_replace('/\.html?$/i', '', $segment) ?: $segment;
        return preg_replace('/[^a-z0-9-]/i', '', strtolower($segment)) ?: 'item-' . substr(sha1($path), 0, 8);
    }

    private static function isList(array $value): bool
    {
        $index = 0;
        foreach ($value as $key => $_) if ($key !== $index++) return false;
        return true;
    }

    private static function document(string $html): DOMDocument
    {
        $doc = new DOMDocument();
        $previous = libxml_use_internal_errors(true);
        $doc->loadHTML('<?xml encoding="UTF-8">' . $html, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
        libxml_clear_errors();
        libxml_use_internal_errors($previous);
        return $doc;
    }
}
