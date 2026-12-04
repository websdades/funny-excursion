<?php
/** Download dashboard records as spreadsheet-safe CSV files. */

namespace FunnyExcursions\Admin\Controllers;

use FunnyExcursions\Admin\Core\Auth;
use FunnyExcursions\Admin\Core\Database;
use PDO;

class ExportController
{
    private const PRODUCT_SECTIONS = [
        'excursions' => 'excursion',
        'desert-tours' => 'desert_tour',
        'activities' => 'activity',
        'blog' => 'blog',
    ];

    public function products(string $section): void
    {
        if (!isset(self::PRODUCT_SECTIONS[$section])) {
            http_response_code(404);
            exit('Not found');
        }
        Auth::requirePermission($section);

        $status = (string)($_GET['status'] ?? '');
        $search = trim((string)($_GET['search'] ?? ''));
        $where = ['p.type_id = :type'];
        $params = ['type' => self::PRODUCT_SECTIONS[$section]];
        if (in_array($status, ['draft', 'published', 'archived'], true)) {
            $where[] = 'p.status = :status';
            $params['status'] = $status;
        }
        if ($search !== '') {
            $where[] = '(p.id LIKE :search_id OR tr_en.title LIKE :search_title OR tr_en.slug LIKE :search_slug)';
            $like = '%' . $search . '%';
            $params['search_id'] = $like;
            $params['search_title'] = $like;
            $params['search_slug'] = $like;
        }

        $columns = [
            'p.id AS product_id', 'p.legacy_key', 'p.type_id', 'p.slug AS default_slug', 'p.status',
            'p.is_featured', 'p.sort_order', 'p.image', 'p.image_alt', 'p.gallery_images', 'p.duration',
            'p.distance', 'p.tagline', 'p.pricing_data', 'p.highlights', 'p.includes', 'p.not_included',
            'p.schema_data', 'p.meta_title', 'p.meta_description', 'p.og_image', 'p.created_at',
            'p.updated_at', 'p.published_at',
        ];
        $joins = [];
        $translationFields = [
            'title', 'slug', 'tagline', 'short_description', 'description', 'highlights',
            'includes', 'not_included', 'meta_title', 'meta_description', 'schema_data',
        ];
        $headers = [
            'Product ID', 'Legacy key', 'Type', 'Default slug', 'Status', 'Featured', 'Sort order',
            'Image', 'Image alt text', 'Gallery images (JSON)', 'Duration', 'Distance', 'Tagline',
            'Pricing data (JSON)', 'Highlights (JSON)', 'Includes (JSON)', 'Excludes (JSON)',
            'Structured data (JSON)', 'SEO title', 'SEO description', 'Social image', 'Created at',
            'Updated at', 'Published at',
        ];
        foreach (['en', 'fr', 'es', 'de'] as $language) {
            $alias = 'tr_' . $language;
            $joins[] = "LEFT JOIN product_translations {$alias} ON {$alias}.product_id = p.id AND {$alias}.language_code = '{$language}'";
            foreach ($translationFields as $field) {
                $columns[] = "{$alias}.{$field} AS {$field}_{$language}";
                $headers[] = ucfirst(str_replace('_', ' ', $field)) . ' (' . strtoupper($language) . ')';
            }
        }

        $statement = Database::query(
            'SELECT ' . implode(', ', $columns) . ' FROM products p ' . implode(' ', $joins)
            . ' WHERE ' . implode(' AND ', $where) . ' ORDER BY p.sort_order, p.created_at DESC',
            $params
        );
        $this->sendCsv('products-' . $section . '-' . date('Y-m-d') . '.csv', $headers, $statement);
    }

    public function bookings(): void
    {
        Auth::requirePermission('bookings');

        $status = (string)($_GET['status'] ?? '');
        $search = trim((string)($_GET['search'] ?? ''));
        $where = [];
        $params = [];
        if (in_array($status, ['pending', 'confirmed', 'cancelled', 'completed'], true)) {
            $where[] = 'status = :status';
            $params['status'] = $status;
        }
        if ($search !== '') {
            $where[] = '(reference LIKE :search_reference OR customer_name LIKE :search_name OR customer_email LIKE :search_email OR customer_phone LIKE :search_phone OR product_title LIKE :search_product)';
            $like = '%' . $search . '%';
            $params['search_reference'] = $like;
            $params['search_name'] = $like;
            $params['search_email'] = $like;
            $params['search_phone'] = $like;
            $params['search_product'] = $like;
        }

        $headers = [
            'Reference', 'Product ID', 'Product type', 'Product title', 'Request type', 'Trip type',
            'Transport option', 'Date', 'Time', 'Adults', 'Children', 'Total amount', 'Currency',
            'Adult price', 'Child price', 'Customer name', 'Customer email', 'Customer phone',
            'Customer country', 'Language', 'Pickup location', 'Special requests', 'Status',
            'Email sent', 'Created at', 'Updated at',
        ];
        $columns = [
            'reference', 'product_id', 'product_type', 'product_title', 'request_type', 'trip_type',
            'transport_option', '`date`', '`time`', 'adults', 'children', 'total_amount', 'currency',
            'price_adult', 'price_child', 'customer_name', 'customer_email', 'customer_phone',
            'customer_country', 'language_code', 'pickup_location', 'special_requests', 'status',
            'email_sent', 'created_at', 'updated_at',
        ];
        $sql = 'SELECT ' . implode(', ', $columns) . ' FROM booking_requests'
            . ($where ? ' WHERE ' . implode(' AND ', $where) : '')
            . ' ORDER BY created_at DESC';
        $statement = Database::query($sql, $params);
        $this->sendCsv('bookings-' . date('Y-m-d') . '.csv', $headers, $statement);
    }

    /** @param array<int, string> $headers */
    private function sendCsv(string $filename, array $headers, \PDOStatement $statement): void
    {
        while (ob_get_level() > 0) ob_end_clean();
        header('Content-Type: text/csv; charset=UTF-8');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        header('Cache-Control: no-store, no-cache, must-revalidate');
        header('X-Content-Type-Options: nosniff');

        $output = fopen('php://output', 'wb');
        if ($output === false) {
            http_response_code(500);
            exit('Could not create CSV export');
        }
        fwrite($output, "\xEF\xBB\xBF"); // UTF-8 BOM helps spreadsheet apps display Arabic correctly.
        $this->writeRow($output, $headers);
        while ($row = $statement->fetch(PDO::FETCH_NUM)) {
            $this->writeRow($output, $row);
        }
        fclose($output);
        exit;
    }

    /** @param resource $output @param array<int, mixed> $row */
    private function writeRow($output, array $row): void
    {
        $safe = [];
        foreach ($row as $value) {
            if (is_string($value) && preg_match('/^[\x00-\x20]*[=+\-@]/u', $value)) {
                $value = "'" . $value;
            }
            $safe[] = $value;
        }
        fputcsv($output, $safe, ',', '"', '');
    }
}
