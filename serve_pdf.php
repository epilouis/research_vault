<?php
session_start();
include 'db.php';

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$r = $conn->query("SELECT * FROM researches WHERE id=$id")->fetch_assoc();

$path = __DIR__ . '/' . $r['pdf_path']; // Or '/uploads/' . basename($r['pdf_path']);

if (!file_exists($path)) {
    die("PDF file not found.");
}

header('Content-Type: application/pdf');
header('Content-Disposition: inline; filename="' . basename($r['pdf_path']) . '"');
readfile($path);

exit();
