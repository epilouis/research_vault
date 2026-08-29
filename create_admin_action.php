<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

// Check if user is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    die("Access denied");
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();

    $name  = trim($_POST['name']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    // Validate inputs
    if ($name === '' || $email === '' || $password === '') {
        die("All fields are required");
    }

    // Auto-generate nickname (first name)
    $nickname = explode(' ', $name)[0];

    // Check if email already exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        echo "<script>
            alert('Email already exists!');
            window.location.href = 'dashboard.php';
        </script>";
        exit;
    }

    // Hash password
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Insert new admin
    $stmt = $conn->prepare("
        INSERT INTO users (name, nickname, email, password_hash, role, profile_pic)
        VALUES (?, ?, ?, ?, 'admin', 'default-profile.png')
    ");

    $stmt->bind_param(
        "ssss",
        $name,
        $nickname,
        $email,
        $hashed_password
    );

    if ($stmt->execute()) {
        echo "<script>
            alert('Admin account created successfully!');
            window.location.href = 'dashboard.php';
        </script>";
    } else {
        echo "<script>
            alert('Error creating admin');
            window.location.href = 'dashboard.php';
        </script>";
    }

} else {
    header("Location: dashboard.php");
    exit;
}
?>
