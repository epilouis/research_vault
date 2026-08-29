<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit();
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}
rv_require_csrf();

$user_id = (int)$_SESSION['user_id'];
$name = trim($_POST['name'] ?? '');
$password = $_POST['password'] ?? '';
$current_password = $_POST['current_password'] ?? '';
$remove_pfp = isset($_POST['remove_pfp']) && $_POST['remove_pfp'] == 'on' ? 1 : 0;

// Validate name
if (empty($name) || strlen($name) < 2 || strlen($name) > 100) {
    echo json_encode(['success' => false, 'message' => 'Name must be between 2 and 100 characters']);
    exit();
}

// Get current user data
$userStmt = $conn->prepare("SELECT password_hash, profile_pic FROM users WHERE id = ? LIMIT 1");
$userStmt->bind_param('i', $user_id);
$userStmt->execute();
$user = $userStmt->get_result()->fetch_assoc();
$userStmt->close();
$current_profile_pic = $user['profile_pic'] ?? 'default.png';
$uploads_dir = 'uploads/';

// Handle remove profile pic
if ($remove_pfp && $current_profile_pic !== 'default.png') {
    if (file_exists($uploads_dir . $current_profile_pic)) {
        unlink($uploads_dir . $current_profile_pic);
    }
    $new_profile_pic = 'default.png';
} else {
    $new_profile_pic = $current_profile_pic;
}

// Handle new profile pic upload
if (isset($_FILES['profile_pic']) && $_FILES['profile_pic']['error'] === UPLOAD_ERR_OK) {
    $file = $_FILES['profile_pic'];
    $file_size = $file['size'];
    $max_size = 5 * 1024 * 1024; // 5MB
    $safe_ext = rv_safe_image_extension($file['tmp_name']);
    
    if ($safe_ext === null) {
        echo json_encode(['success' => false, 'message' => 'Only valid JPG, PNG, GIF, or WebP images are allowed']);
        exit();
    }
    
    if ($file_size > $max_size) {
        echo json_encode(['success' => false, 'message' => 'File size must be less than 5MB']);
        exit();
    }
    
    // Generate unique filename
    $new_filename = 'profile_' . $user_id . '_' . bin2hex(random_bytes(8)) . '.' . $safe_ext;
    $upload_path = $uploads_dir . $new_filename;
    
    // Remove old pic if not default
    if ($current_profile_pic !== 'default.png') {
        $old_pic_path = $uploads_dir . $current_profile_pic;
        if (file_exists($old_pic_path)) {
            unlink($old_pic_path);
        }
    }
    
    if (move_uploaded_file($file['tmp_name'], $upload_path)) {
        $new_profile_pic = $new_filename;
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to upload profile picture. Make sure uploads/ is writable.']);
        exit();
    }
}

// Handle password update
$hashed_password = $user['password_hash'];
if (!empty($password)) {
    if (!password_verify($current_password, $user['password_hash'])) {
        echo json_encode(['success' => false, 'message' => 'Current password is incorrect']);
        exit();
    }
    if (strlen($password) < 8) {
        echo json_encode(['success' => false, 'message' => 'Password must be at least 8 characters']);
        exit();
    }
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);
}

// Update database
$stmt = $conn->prepare("UPDATE users SET name = ?, password_hash = ?, profile_pic = ? WHERE id = ?");
$stmt->bind_param("sssi", $name, $hashed_password, $new_profile_pic, $user_id);

if ($stmt->execute()) {
    // Update session
    $_SESSION['name'] = $name;
    $_SESSION['profile_pic'] = $new_profile_pic;
    
    echo json_encode([
        'success' => true,
        'message' => 'Profile updated successfully',
        'user' => [
            'name' => $name,
            'profile_pic' => $uploads_dir . $new_profile_pic,
            'profile_pic_filename' => $new_profile_pic
        ]
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to update profile in database: ' . $conn->error]);
}

$stmt->close();
?>