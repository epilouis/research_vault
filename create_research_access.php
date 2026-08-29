<?php
require_once 'includes/auth-check.php';
require_once 'includes/content_protection.php';

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, private');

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

$researchId = isset($_POST['research_id']) ? (int)$_POST['research_id'] : 0;
if ($researchId <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid research.']);
    exit;
}

// Prevent access-log spam without interfering with normal reading.
$limit = rv_rate_limit_consume($conn, 'research_view_open_v1', 'user:' . (int)$user_id, 60, 3600);
if (!$limit['allowed']) {
    http_response_code(429);
    $minutes = max(1, (int)ceil($limit['retry_after'] / 60));
    echo json_encode(['success' => false, 'message' => "Too many viewer sessions were opened. Try again in about {$minutes} minute(s)."]);
    exit;
}

$stmt = $conn->prepare('SELECT id, pdf_path FROM researches WHERE id = ? LIMIT 1');
$stmt->bind_param('i', $researchId);
$stmt->execute();
$research = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$research) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Research not found.']);
    exit;
}

$realBase = realpath(__DIR__ . '/uploads/researches');
$realFile = realpath(__DIR__ . '/' . (string)$research['pdf_path']);
if ($realBase === false || $realFile === false || strpos($realFile, $realBase . DIRECTORY_SEPARATOR) !== 0 || !is_file($realFile)) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Research PDF is unavailable.']);
    exit;
}

try {
    $access = rv_create_research_access($conn, (int)$user_id, $researchId, 1200);
    $viewUrl = 'view_pdf.php?' . http_build_query([
        'id' => $researchId,
        'access' => $access['access_code'],
        'token' => $access['token'],
    ]);

    echo json_encode([
        'success' => true,
        'access_code' => $access['access_code'],
        'research_id' => $researchId,
        'view_url' => $viewUrl,
        'expires_in' => $access['expires_in'],
        'viewed_date' => date('M j, Y'),
    ]);
} catch (Throwable $e) {
    error_log('ResearchVault create viewer access error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not create a protected viewing session.']);
}
