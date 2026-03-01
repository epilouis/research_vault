<?php
require_once 'includes/auth-check.php';
require_once 'includes/db.php';

// Only admins can generate codes
if ($role !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// Get POST data
$expires_at = !empty($_POST['expires_at']) ? $_POST['expires_at'] : NULL;
$max_uses = !empty($_POST['max_uses']) ? (int)$_POST['max_uses'] : 1;

// Generate a unique code (8 characters)
$code = strtoupper(bin2hex(random_bytes(4))); // 8 characters

// Insert into database
$sql = "INSERT INTO registration_codes (code, created_by, expires_at, max_uses) 
        VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sisi", $code, $user_id, $expires_at, $max_uses);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true, 
        'code' => $code, 
        'message' => 'Registration code generated successfully!'
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to generate code: ' . $stmt->error]);
}

$stmt->close();
?>