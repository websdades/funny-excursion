-- Funny Excursions Admin Dashboard Database Schema
-- Supports 4 languages: EN (default), FR, ES, DE
-- Products: Excursions, Desert Tours, Activities, Blog Posts

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ============================================
-- CORE TABLES
-- ============================================

-- Admin users table
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(100) DEFAULT NULL,
  `role` ENUM('super_admin', 'admin', 'editor') NOT NULL DEFAULT 'editor',
  `permissions` TEXT DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login` DATETIME DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`),
  UNIQUE KEY `uk_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Short-lived, hashed identifiers used to limit repeated login attempts.
CREATE TABLE IF NOT EXISTS `admin_login_attempts` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `bucket_hash` CHAR(64) NOT NULL,
  `attempted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_admin_login_attempts_bucket_time` (`bucket_hash`, `attempted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Languages table
CREATE TABLE IF NOT EXISTS `languages` (
  `code` CHAR(2) NOT NULL,
  `name` VARCHAR(50) NOT NULL,
  `native_name` VARCHAR(50) NOT NULL,
  `is_default` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default languages
INSERT INTO `languages` (`code`, `name`, `native_name`, `is_default`, `is_active`, `sort_order`) VALUES
('en', 'English', 'English', 1, 1, 1),
('fr', 'French', 'Français', 0, 1, 2),
('es', 'Spanish', 'Español', 0, 1, 3),
('de', 'German', 'Deutsch', 0, 1, 4)
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`), `native_name`=VALUES(`native_name`);

-- Product categories/types
CREATE TABLE IF NOT EXISTS `product_types` (
  `id` VARCHAR(20) NOT NULL,
  `name` VARCHAR(50) NOT NULL,
  `slug` VARCHAR(50) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `has_pricing` TINYINT(1) NOT NULL DEFAULT 1,
  `has_transport` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_types` (`id`, `name`, `slug`, `description`, `has_pricing`, `has_transport`, `sort_order`) VALUES
('excursion', 'Day Excursions', 'excursions', 'Single day trips from Marrakech', 1, 0, 1),
('desert_tour', 'Desert Tours', 'desert-tours', 'Multi-day Sahara desert tours', 1, 0, 2),
('activity', 'Activities', 'activities', 'Experiences and activities in Marrakech', 1, 1, 3),
('blog', 'Blog Posts', 'blog', 'Travel guides and articles', 0, 0, 4)
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- ============================================
-- PRODUCT TABLES
-- ============================================

-- Main products table (language-agnostic data)
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(20) NOT NULL COMMENT 'Unique ID like EXC-001, DES-001, ACT-001, BLOG-001',
  `legacy_key` VARCHAR(60) DEFAULT NULL COMMENT 'Existing website product key, when imported',
  `type_id` VARCHAR(20) NOT NULL,
  `slug` VARCHAR(100) NOT NULL COMMENT 'URL slug for default language (EN)',
  `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `image` VARCHAR(255) DEFAULT NULL COMMENT 'Main image path relative to /images/',
  `image_alt` VARCHAR(255) DEFAULT NULL,
  `gallery_images` JSON DEFAULT NULL COMMENT 'Array of additional image paths',
  `duration` VARCHAR(100) DEFAULT NULL COMMENT 'e.g., "8-9 hours", "2 days"',
  `distance` VARCHAR(100) DEFAULT NULL COMMENT 'e.g., "175 km from Marrakech"',
  `tagline` VARCHAR(255) DEFAULT NULL COMMENT 'Short tag like "1 Day · Every day · Private Tour"',
  `pricing_data` JSON DEFAULT NULL COMMENT 'Structured pricing from destinations.js',
  `highlights` JSON DEFAULT NULL COMMENT 'Array of highlight strings (language-agnostic keys)',
  `includes` JSON DEFAULT NULL COMMENT 'Array of included items (language-agnostic keys)',
  `not_included` JSON DEFAULT NULL COMMENT 'Array of not included items (language-agnostic keys)',
  `schema_data` JSON DEFAULT NULL COMMENT 'Structured data for SEO (TouristTrip, Article, etc.)',
  `meta_title` VARCHAR(255) DEFAULT NULL COMMENT 'Default SEO title (EN)',
  `meta_description` VARCHAR(500) DEFAULT NULL COMMENT 'Default SEO description (EN)',
  `og_image` VARCHAR(255) DEFAULT NULL COMMENT 'Open Graph image',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `published_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_slug` (`slug`),
  UNIQUE KEY `uk_legacy_key` (`legacy_key`),
  KEY `idx_type_status` (`type_id`, `status`),
  KEY `idx_featured` (`is_featured`),
  CONSTRAINT `fk_products_type` FOREIGN KEY (`type_id`) REFERENCES `product_types` (`id`) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product translations (all translatable content)
CREATE TABLE IF NOT EXISTS `product_translations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_id` VARCHAR(20) NOT NULL,
  `language_code` CHAR(2) NOT NULL,
  `slug` VARCHAR(100) NOT NULL COMMENT 'Localized URL slug',
  `title` VARCHAR(255) NOT NULL,
  `tagline` VARCHAR(255) DEFAULT NULL,
  `short_description` TEXT DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `highlights` JSON DEFAULT NULL COMMENT 'Localized highlights array',
  `includes` JSON DEFAULT NULL COMMENT 'Localized includes array',
  `not_included` JSON DEFAULT NULL COMMENT 'Localized not_included array',
  `meta_title` VARCHAR(255) DEFAULT NULL,
  `meta_description` VARCHAR(500) DEFAULT NULL,
  `schema_data` JSON DEFAULT NULL COMMENT 'Localized structured data',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_lang` (`product_id`, `language_code`),
  UNIQUE KEY `uk_slug_lang` (`slug`, `language_code`),
  KEY `idx_language` (`language_code`),
  CONSTRAINT `fk_translations_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT `fk_translations_language` FOREIGN KEY (`language_code`) REFERENCES `languages` (`code`) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- BOOKING TABLES
-- ============================================

-- Bookings (mirrors booking.php JSONL log but queryable)
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference` VARCHAR(20) NOT NULL COMMENT 'Unique booking reference like FE-20241201-001',
  `product_id` VARCHAR(20) DEFAULT NULL,
  `product_type` VARCHAR(20) DEFAULT NULL,
  `product_title` VARCHAR(255) NOT NULL COMMENT 'Snapshot of title at booking time',
  `trip_type` ENUM('private', 'group') NOT NULL DEFAULT 'private',
  `transport_option` VARCHAR(20) DEFAULT NULL COMMENT 'For activities: group, private, none',
  `adults` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `children` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `date` DATE NOT NULL,
  `total_amount` DECIMAL(10,2) NOT NULL,
  `currency` CHAR(3) NOT NULL DEFAULT 'EUR',
  `customer_name` VARCHAR(100) NOT NULL,
  `customer_email` VARCHAR(150) NOT NULL,
  `customer_phone` VARCHAR(30) DEFAULT NULL,
  `customer_country` VARCHAR(100) DEFAULT NULL,
  `pickup_location` VARCHAR(255) DEFAULT NULL,
  `special_requests` TEXT DEFAULT NULL,
  `status` ENUM('pending', 'confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'pending',
  `email_sent` TINYINT(1) NOT NULL DEFAULT 0,
  `email_sent_at` DATETIME DEFAULT NULL,
  `email_error` TEXT DEFAULT NULL,
  `source_ip` VARCHAR(45) DEFAULT NULL,
  `user_agent` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_reference` (`reference`),
  KEY `idx_product_date` (`product_id`, `date`),
  KEY `idx_status_date` (`status`, `date`),
  KEY `idx_customer_email` (`customer_email`),
  KEY `idx_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Booking status history
CREATE TABLE IF NOT EXISTS `booking_status_history` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id` BIGINT UNSIGNED NOT NULL,
  `old_status` VARCHAR(20) DEFAULT NULL,
  `new_status` VARCHAR(20) NOT NULL,
  `changed_by` INT UNSIGNED DEFAULT NULL COMMENT 'admin_users.id',
  `note` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_booking` (`booking_id`),
  CONSTRAINT `fk_history_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT `fk_history_admin` FOREIGN KEY (`changed_by`) REFERENCES `admin_users` (`id`) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Safe inbox mirror for booking.php. The email endpoint remains authoritative;
-- this table only receives an optional copy after the mail is sent.
CREATE TABLE IF NOT EXISTS `booking_requests` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference` VARCHAR(20) NOT NULL,
  `product_id` VARCHAR(60) DEFAULT NULL,
  `product_type` VARCHAR(20) DEFAULT NULL,
  `product_title` VARCHAR(255) NOT NULL,
  `request_type` VARCHAR(20) NOT NULL DEFAULT 'booking',
  `trip_type` VARCHAR(20) DEFAULT NULL,
  `transport_option` VARCHAR(20) DEFAULT NULL,
  `date` VARCHAR(40) DEFAULT NULL,
  `time` VARCHAR(40) DEFAULT NULL,
  `adults` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `children` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `total_amount` VARCHAR(120) DEFAULT NULL,
  `currency` CHAR(3) DEFAULT NULL,
  `price_adult` DECIMAL(10,2) DEFAULT NULL,
  `price_child` DECIMAL(10,2) DEFAULT NULL,
  `customer_name` VARCHAR(100) NOT NULL,
  `customer_email` VARCHAR(150) DEFAULT NULL,
  `customer_phone` VARCHAR(40) NOT NULL,
  `customer_country` VARCHAR(100) DEFAULT NULL,
  `language_code` CHAR(2) NOT NULL DEFAULT 'en',
  `pickup_location` VARCHAR(500) DEFAULT NULL,
  `special_requests` TEXT DEFAULT NULL,
  `status` ENUM('pending', 'confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'pending',
  `email_sent` TINYINT(1) NOT NULL DEFAULT 1,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `user_agent` TEXT DEFAULT NULL,
  `page_url` VARCHAR(500) DEFAULT NULL,
  `payload_json` JSON DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_booking_request_reference` (`reference`),
  KEY `idx_booking_request_status_date` (`status`, `created_at`),
  KEY `idx_booking_request_email` (`customer_email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `booking_request_history` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id` BIGINT UNSIGNED NOT NULL,
  `status` VARCHAR(20) NOT NULL,
  `notes` VARCHAR(255) DEFAULT NULL,
  `changed_by` INT UNSIGNED DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_booking_request_history` (`booking_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- SETTINGS & CONFIG
-- ============================================

-- Site settings (key-value store)
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_value` LONGTEXT DEFAULT NULL,
  `setting_type` ENUM('string', 'number', 'boolean', 'json', 'text') NOT NULL DEFAULT 'string',
  `description` VARCHAR(255) DEFAULT NULL,
  `is_public` TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Whether exposed to frontend',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Default settings
INSERT INTO `site_settings` (`setting_key`, `setting_value`, `setting_type`, `description`, `is_public`) VALUES
('site_name', 'Funny Excursions', 'string', 'Site name', 1),
('site_email', 'contact@funny-excursions.com', 'string', 'Contact email', 1),
('site_phone', '+212632902094', 'string', 'Contact phone', 1),
('booking_email', 'bookings@funny-excursions.com', 'string', 'Booking notification email', 0),
('default_currency', 'EUR', 'string', 'Default currency code', 1),
('base_currency', 'USD', 'string', 'Base currency for pricing calculations', 1),
('maintenance_mode', '0', 'boolean', 'Maintenance mode', 0),
('items_per_page', '20', 'number', 'Admin list items per page', 0)
ON DUPLICATE KEY UPDATE `setting_value`=VALUES(`setting_value`);

-- ============================================
-- AUDIT LOG
-- ============================================

CREATE TABLE IF NOT EXISTS `audit_log` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `action` VARCHAR(50) NOT NULL COMMENT 'create, update, delete, publish, unpublish, login, etc.',
  `entity_type` VARCHAR(50) NOT NULL COMMENT 'product, booking, setting, user',
  `entity_id` VARCHAR(50) DEFAULT NULL,
  `old_data` JSON DEFAULT NULL,
  `new_data` JSON DEFAULT NULL,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `user_agent` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_action` (`user_id`, `action`),
  KEY `idx_entity` (`entity_type`, `entity_id`),
  KEY `idx_created` (`created_at`),
  CONSTRAINT `fk_audit_user` FOREIGN KEY (`user_id`) REFERENCES `admin_users` (`id`) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
