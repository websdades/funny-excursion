<?php
/** Optional, post-email copy of a validated site booking request. */
namespace FunnyExcursions\Admin\Core;

use PDO;

final class BookingInbox
{
    public static function record(array $booking): void
    {
        $config = require __DIR__ . '/../config/database.php';
        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', $config['host'], $config['port'], $config['database'], $config['charset']);
        $pdo = new PDO($dsn, $config['username'], $config['password'], $config['options']);
        $sql = 'INSERT INTO booking_requests (
                    reference, product_id, product_type, product_title, request_type, trip_type, transport_option,
                    date, adults, children, total_amount, currency, customer_name, customer_email, customer_phone,
                    language_code, pickup_location, special_requests, status, email_sent, ip_address,
                    user_agent, page_url, payload_json
                ) VALUES (
                    :reference, :product_id, :product_type, :product_title, :request_type, :trip_type, :transport_option,
                    :date, :adults, :children, :total_amount, :currency, :customer_name, :customer_email, :customer_phone,
                    :language_code, :pickup_location, :special_requests, \'pending\', 1, :ip_address,
                    :user_agent, :page_url, :payload_json
                ) ON DUPLICATE KEY UPDATE reference = VALUES(reference)';
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            'reference' => $booking['reference'],
            'product_id' => $booking['product_id'] ?: null,
            'product_type' => $booking['product_type'] ?: null,
            'product_title' => $booking['product_title'] ?: 'Website inquiry',
            'request_type' => $booking['request_type'] ?: 'booking',
            'trip_type' => $booking['trip_type'] ?: null,
            'transport_option' => $booking['transport_option'] ?: null,
            'date' => $booking['date'] ?: null,
            'adults' => max(0, min(50, (int)$booking['adults'])),
            'children' => max(0, min(50, (int)$booking['children'])),
            'total_amount' => $booking['total_amount'] ?: null,
            'currency' => $booking['currency'] ?: null,
            'customer_name' => $booking['customer_name'],
            'customer_email' => $booking['customer_email'] ?: null,
            'customer_phone' => $booking['customer_phone'],
            'language_code' => $booking['language_code'],
            'pickup_location' => $booking['pickup_location'] ?: null,
            'special_requests' => $booking['special_requests'] ?: null,
            'ip_address' => $booking['ip_address'] ?: null,
            'user_agent' => $booking['user_agent'] ?: null,
            'page_url' => $booking['page_url'] ?: null,
            'payload_json' => json_encode($booking, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE),
        ]);
    }
}
