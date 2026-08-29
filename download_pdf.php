<?php
// download_pdf.php - Secure PDF download (tracks downloads for feedback)
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

if (($role ?? '') !== 'admin') {
    http_response_code(403);
    exit('Original PDF downloads are restricted to administrators.');
}

// Track download for feedback trigger (works for all authenticated users)
if (!isset($_SESSION['research_downloads'])) {
    $_SESSION['research_downloads'] = 0;
}
$_SESSION['research_downloads']++;

$doi = isset($_GET['doi']) ? trim($_GET['doi']) : '';
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($doi === '' && $id <= 0) die('No research specified.');

if ($id > 0) {
    $stmt = $conn->prepare("SELECT pdf_path FROM researches WHERE id = ? LIMIT 1");
    $stmt->bind_param("i", $id);
} else {
    $stmt = $conn->prepare("SELECT pdf_path FROM researches WHERE doi = ? LIMIT 1");
    $stmt->bind_param("s", $doi);
}
$stmt->execute();
$result = $stmt->get_result();
if ($result->num_rows === 0) die('Research not found.');
$row = $result->fetch_assoc();
$file = $row['pdf_path'];
$stmt->close();

$realBase = realpath(__DIR__ . '/uploads/researches');
$realFile = realpath(__DIR__ . '/' . $file);
if ($realBase === false || $realFile === false || strpos($realFile, $realBase . DIRECTORY_SEPARATOR) !== 0 || !is_file($realFile)) die('Invalid file path.');

header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="' . basename($file) . '"');
header('Content-Length: ' . filesize($realFile));
header('Cache-Control: no-store, no-cache, must-revalidate, private, max-age=0');
header('Pragma: public');
header('X-Content-Type-Options: nosniff');
readfile($realFile);
exit;