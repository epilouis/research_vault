<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    header('Location: all_researches.php');
    exit();
}
$stmt = $conn->prepare('SELECT doi FROM researches WHERE id = ? LIMIT 1');
$stmt->bind_param('i', $id);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();
if (!$row || empty($row['doi'])) {
    exit('Research not found.');
}
header('Location: research.php?doi=' . urlencode($row['doi']));
exit;
