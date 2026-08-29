<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/content_protection.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(403);
    exit('You must be logged in.');
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$accessCode = trim((string)($_GET['access'] ?? ''));
$token = trim((string)($_GET['token'] ?? ''));
if ($id <= 0 || $accessCode === '' || $token === '') {
    http_response_code(403);
    exit('Protected viewer access is required.');
}

if (!rv_validate_research_access($conn, (int)$_SESSION['user_id'], $id, $accessCode, $token)) {
    http_response_code(403);
    exit('This viewer link is invalid or expired. Return to the research page and open the PDF again.');
}

$stmt = $conn->prepare('SELECT pdf_path FROM researches WHERE id = ? LIMIT 1');
$stmt->bind_param('i', $id);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();
if (!$row) {
    http_response_code(404);
    exit('Research not found.');
}

$realBase = realpath(__DIR__ . '/uploads/researches');
$realFile = realpath(__DIR__ . '/' . (string)$row['pdf_path']);
if ($realBase === false || $realFile === false || strpos($realFile, $realBase . DIRECTORY_SEPARATOR) !== 0 || !is_file($realFile)) {
    http_response_code(404);
    exit('PDF file not found.');
}

header('Content-Type: application/pdf');
header('Content-Disposition: inline; filename="research-' . $id . '.pdf"');
header('Content-Length: ' . filesize($realFile));
header('Cache-Control: no-store, no-cache, must-revalidate, private, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'self'; sandbox");
readfile($realFile);
exit;
