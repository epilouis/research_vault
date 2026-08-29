<?php
require_once __DIR__ . '/config_loader.php';

$host = rv_cfg('db', 'host', 'RV_DB_HOST');
$user = rv_cfg('db', 'user', 'RV_DB_USER');
$pass = rv_cfg('db', 'pass', 'RV_DB_PASS');
$db   = rv_cfg('db', 'name', 'RV_DB_NAME');

if (!$host || !$user || !$db || $pass === null) {
    error_log('ResearchVault database configuration is missing.');
    http_response_code(500);
    exit('Server configuration error.');
}

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    error_log('ResearchVault DB connection failed: ' . $conn->connect_error);
    http_response_code(500);
    exit('Database connection unavailable.');
}

$conn->set_charset('utf8mb4');
error_reporting(E_ALL);
ini_set('display_errors', 0);
?>
