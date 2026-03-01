<?php
require_once 'includes/db.php';

// auto-delete expired codes (silent cleanup)
$conn->query("DELETE FROM admin_codes WHERE expires_at < NOW()");

$inputCode = $_POST['admin_code'] ?? '';

$stmt = $conn->prepare("SELECT * FROM admin_codes WHERE code = ? LIMIT 1");
$stmt->bind_param("s", $inputCode);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    echo "✅ Code valid. Access granted.";
    
    // optional: delete after use
    $conn->query("DELETE FROM admin_codes WHERE code = '$inputCode'");
} else {
    echo "❌ Invalid or expired code.";
}
