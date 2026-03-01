<?php
session_start();
include 'includes/db.php';
if (!isset($_SESSION['user_id'])) { header('Location: login.php'); exit(); }

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$r = $conn->query("SELECT * FROM researches WHERE id=$id")->fetch_assoc();
if (!$r) { echo "Research not found."; exit(); }

// Full path on server
$path = __DIR__ . '/' . $r['pdf_path'];
if (!file_exists($path)) {
    echo "PDF not found at: " . htmlspecialchars($path);
    exit();
}

?>
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title><?php echo htmlspecialchars($r['title']); ?></title>
<style>html,body{height:100%;margin:0}</style>
</head>
<body>
<iframe src="<?php echo htmlspecialchars($r['pdf_path']); ?>" style="width:100%; height:100vh; border:none;"></iframe>

</body>
</html>
