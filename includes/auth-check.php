<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

include 'db.php';

$user_id = $_SESSION['user_id'];
$user = $conn->query("SELECT * FROM users WHERE id=$user_id")->fetch_assoc();
$role = $user['role'];
$name = $_SESSION['name'];
$uploads_dir = 'uploads/';
$current_pfp = !empty($user['profile_pic']) && file_exists($uploads_dir . $user['profile_pic'])
    ? $uploads_dir . $user['profile_pic']
    : null;

$profilePic = $current_pfp;
?>