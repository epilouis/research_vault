<?php
require_once __DIR__ . '/includes/security.php';
rv_start_session();
header('Content-Type: application/json; charset=utf-8');

$json_error = static function (string $message, int $status): never {
    http_response_code($status);
    echo json_encode(['success' => false, 'message' => $message], JSON_UNESCAPED_SLASHES);
    exit();
};

// API requests must not receive auth-check.php's HTML login redirect.
if (!isset($_SESSION['user_id'])) {
    $json_error('Your session has expired. Please sign in again.', 401);
}

require_once __DIR__ . '/includes/auth-check.php';

// Only admins can generate codes
if ($role !== 'admin') {
    $json_error('You are not authorized to generate registration codes.', 403);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $json_error('Method not allowed.', 405);
}

if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    $json_error('Your session token expired. Refresh and try again.', 403);
}

try {
    $max_uses_input = $_POST['max_uses'] ?? '1';
    if (filter_var($max_uses_input, FILTER_VALIDATE_INT) === false || (int)$max_uses_input < 1 || (int)$max_uses_input > 1000) {
        $json_error('Maximum uses must be a whole number between 1 and 1000.', 422);
    }
    $max_uses = (int)$max_uses_input;

    $expires_at = null;
    $expires_input = trim((string)($_POST['expires_at'] ?? ''));
    if ($expires_input !== '') {
        $expires_date = DateTime::createFromFormat('!Y-m-d\TH:i', $expires_input);
        $date_errors = DateTime::getLastErrors();
        if (!$expires_date || ($date_errors !== false && ($date_errors['warning_count'] > 0 || $date_errors['error_count'] > 0))) {
            $json_error('Please enter a valid expiration date.', 422);
        }
        $expires_at = $expires_date->format('Y-m-d H:i:s');
    }

    // Generate a unique code (8 characters).
    $code = strtoupper(bin2hex(random_bytes(4)));

    $sql = "INSERT INTO registration_codes (code, created_by, expires_at, max_uses)
            VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('sisi', $code, $user_id, $expires_at, $max_uses);

    $stmt->execute();
    $stmt->close();

    echo json_encode([
        'success' => true,
        'code' => $code,
        'message' => 'Registration code generated successfully.'
    ], JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    if (isset($stmt) && $stmt instanceof mysqli_stmt) {
        $stmt->close();
    }
    error_log('ResearchVault registration code generation failed: ' . $e->getMessage());
    $json_error('Registration code could not be generated. Please try again.', 500);
}
?>
