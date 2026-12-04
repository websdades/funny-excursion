<?php
/**
 * Database Connection Wrapper
 * Provides a simple PDO wrapper with common query methods
 */

namespace FunnyExcursions\Admin\Core;

use PDO;

class Database
{
    private static ?PDO $instance = null;
    private static array $config = [];
    
    private function __construct() {}
    
    public static function configure(array $config): void
    {
        self::$config = $config;
        self::$instance = null; // Reset connection on reconfigure
    }
    
    public static function getInstance(): PDO
    {
        if (self::$instance === null) {
            if (empty(self::$config)) {
                // Load default config
                $configFile = __DIR__ . '/../../config/database.php';
                if (file_exists($configFile)) {
                    self::$config = require $configFile;
                } else {
                    throw new \RuntimeException('Database configuration not found. Create config/database.php');
                }
            }
            
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                self::$config['host'],
                self::$config['port'],
                self::$config['database'],
                self::$config['charset']
            );
            
            self::$instance = new PDO(
                $dsn,
                self::$config['username'],
                self::$config['password'],
                self::$config['options']
            );
        }
        
        return self::$instance;
    }
    
    public static function query(string $sql, array $params = []): \PDOStatement
    {
        $stmt = self::getInstance()->prepare($sql);
        $stmt->execute($params);
        return $stmt;
    }
    
    public static function fetch(string $sql, array $params = []): ?array
    {
        $row = self::query($sql, $params)->fetch();
        return $row === false ? null : $row;
    }
    
    public static function fetchAll(string $sql, array $params = []): array
    {
        return self::query($sql, $params)->fetchAll();
    }
    
    public static function fetchColumn(string $sql, array $params = []): mixed
    {
        return self::query($sql, $params)->fetchColumn();
    }
    
    public static function insert(string $table, array $data): int|false
    {
        $columns = implode(', ', array_keys($data));
        $placeholders = ':' . implode(', :', array_keys($data));
        $sql = "INSERT INTO `{$table}` ({$columns}) VALUES ({$placeholders})";
        
        if (self::query($sql, $data)) {
            return (int)self::getInstance()->lastInsertId();
        }
        return false;
    }
    
    public static function update(string $table, array $data, string $where, array $whereParams = []): int
    {
        $set = [];
        foreach (array_keys($data) as $column) {
            $set[] = "`{$column}` = :{$column}";
        }
        $sql = "UPDATE `{$table}` SET " . implode(', ', $set) . " WHERE {$where}";
        $params = array_merge($data, $whereParams);
        return self::query($sql, $params)->rowCount();
    }
    
    public static function delete(string $table, string $where, array $params = []): int
    {
        $sql = "DELETE FROM `{$table}` WHERE {$where}";
        return self::query($sql, $params)->rowCount();
    }

    public static function beginTransaction(): bool
    {
        return self::getInstance()->beginTransaction();
    }

    public static function commit(): bool
    {
        return self::getInstance()->commit();
    }

    public static function rollBack(): bool
    {
        $pdo = self::getInstance();
        return $pdo->inTransaction() ? $pdo->rollBack() : false;
    }
    
    public static function transaction(callable $callback): mixed
    {
        $pdo = self::getInstance();
        $pdo->beginTransaction();
        try {
            $result = $callback($pdo);
            $pdo->commit();
            return $result;
        } catch (\Throwable $e) {
            $pdo->rollBack();
            throw $e;
        }
    }
    
    public static function tableExists(string $table): bool
    {
        // MariaDB/MySQL do not accept bound parameters in SHOW TABLES LIKE.
        // Query information_schema instead so this works with native prepares.
        $sql = 'SELECT 1 FROM information_schema.tables
                WHERE table_schema = DATABASE() AND table_name = :table
                LIMIT 1';
        return (bool)self::fetchColumn($sql, ['table' => $table]);
    }
}
