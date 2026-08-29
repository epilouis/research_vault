<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}
rv_require_csrf();
$id = (int)($_POST['id'] ?? 0);
$stmt = $conn->prepare("DELETE FROM website_reviews WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
header('Location: admin_feedback.php');
exit;