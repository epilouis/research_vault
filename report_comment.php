<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/comment_reports.php';

header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Please log in first.']);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}
if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Your session token expired. Refresh the page and try again.']);
    exit;
}

$userId = (int)$_SESSION['user_id'];
$limit = rv_rate_limit_consume($conn, 'comment_report', $userId . '|' . rv_client_ip(), 10, 3600);
if (!$limit['allowed']) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many reports submitted. Please try again later.']);
    exit;
}

if (!rv_ensure_comment_reports_table($conn)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Comment reporting is not configured yet. Run comment_reports.sql first.']);
    exit;
}

$commentId = (int)($_POST['comment_id'] ?? 0);
$reason = trim((string)($_POST['reason'] ?? ''));
$details = trim((string)($_POST['details'] ?? ''));
$allowedReasons = ['spam', 'harassment', 'inappropriate', 'misinformation', 'other'];

if ($commentId < 1 || !in_array($reason, $allowedReasons, true)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please choose a valid report reason.']);
    exit;
}
if ((function_exists('mb_strlen') ? mb_strlen($details) : strlen($details)) > 500) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Report details must be 500 characters or fewer.']);
    exit;
}

$check = $conn->prepare("SELECT user_id FROM comments WHERE id = ? AND (is_deleted = FALSE OR is_deleted IS NULL)");
$check->bind_param('i', $commentId);
$check->execute();
$comment = $check->get_result()->fetch_assoc();
$check->close();
if (!$comment) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Comment not found.']);
    exit;
}
if ((int)$comment['user_id'] === $userId) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'You cannot report your own comment.']);
    exit;
}

$stmt = $conn->prepare("INSERT INTO comment_reports (comment_id, reporter_id, reason, details) VALUES (?, ?, ?, NULLIF(?, ''))");
$stmt->bind_param('iiss', $commentId, $userId, $reason, $details);
try {
    $stmt->execute();
    echo json_encode(['success' => true, 'message' => 'Report sent to the administrators for review.']);
} catch (mysqli_sql_exception $e) {
    if ((int)$e->getCode() === 1062) {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'You already reported this comment.']);
    } else {
        error_log('Comment report error: ' . $e->getMessage());
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Could not submit the report. Please try again.']);
    }
}
$stmt->close();
