<?php
$pdo = new PDO('mysql:host=127.0.0.1;charset=utf8mb4', 'root', '', [PDO::ATTR_TIMEOUT => 5]);
echo "Connected: " . $pdo->query('SELECT 1')->fetchColumn();