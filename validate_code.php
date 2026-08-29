<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();

// auto-delete expired codes (silent cleanup)
$conn->query("DELETE FROM admin_codes WHERE expires_at < NOW()");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

$limit = rv_rate_limit_consume($conn, 'admin_code', rv_client_ip(), 5, 900);
if (!$limit['allowed']) {
    http_response_code(429);
    exit('Too many attempts. Please try again later.');
}

$inputCode = trim($_POST['admin_code'] ?? '');

$stmt = $conn->prepare("SELECT code FROM admin_codes WHERE code = ? LIMIT 1");
$stmt->bind_param("s", $inputCode);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    echo "✅ Code valid. Access granted.";
    
    // Delete after use with a bound parameter.
    $delete = $conn->prepare("DELETE FROM admin_codes WHERE code = ?");
    $delete->bind_param('s', $inputCode);
    $delete->execute();
    $delete->close();
    rv_rate_limit_clear($conn, 'admin_code', rv_client_ip());
} else {
    echo "❌ Invalid or expired code.";
}
