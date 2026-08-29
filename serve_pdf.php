<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(403);
    exit('You must be logged in.');
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    http_response_code(400);
    exit('Invalid research ID.');
}

$stmt = $conn->prepare("SELECT pdf_path FROM researches WHERE id = ? LIMIT 1");
$stmt->bind_param('i', $id);
$stmt->execute();
$r = $stmt->get_result()->fetch_assoc();
$stmt->close();
if (!$r) {
    http_response_code(404);
    exit('Research not found.');
}

$uploadsBase = realpath(__DIR__ . '/uploads/researches');
$realFile = realpath(__DIR__ . '/' . $r['pdf_path']);
if ($uploadsBase === false || $realFile === false || strpos($realFile, $uploadsBase . DIRECTORY_SEPARATOR) !== 0 || !is_file($realFile)) {
    http_response_code(404);
    exit('PDF file not found.');
}

header('Content-Type: application/pdf');
header('Content-Disposition: inline; filename="' . basename($realFile) . '"');
header('Content-Length: ' . filesize($realFile));
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
readfile($realFile);
exit;
