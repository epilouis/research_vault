<?php
require_once __DIR__ . '/security.php';
rv_start_session();
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

require_once __DIR__ . '/db.php';

$user_id = (int)$_SESSION['user_id'];
$stmt = $conn->prepare("SELECT * FROM users WHERE id = ? LIMIT 1");
$stmt->bind_param('i', $user_id);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
$stmt->close();
if (!$user) {
    session_unset();
    session_destroy();
    header('Location: login.php');
    exit();
}
$role = (string)($user['role'] ?? 'student');
if (!in_array($role, ['student', 'admin'], true)) {
    $role = 'student';
}
$_SESSION['role'] = $role;
$name = (string)($_SESSION['name'] ?? $user['email'] ?? 'Research Vault user');
$uploads_dir = 'uploads/';
$current_pfp = !empty($user['profile_pic']) && file_exists($uploads_dir . $user['profile_pic'])
    ? $uploads_dir . $user['profile_pic']
    : null;

$profilePic = $current_pfp;
?>
