<?php
require_once __DIR__ . '/includes/security.php';
rv_start_session();

require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/feedback.php';

ini_set('display_errors', '0');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

function rv_feedback_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    rv_feedback_json([
        'success' => false,
        'message' => 'Method not allowed.'
    ], 405);
}

if (!isset($_SESSION['user_id'])) {
    rv_feedback_json([
        'success' => false,
        'message' => 'Your session has expired. Please sign in again.'
    ], 401);
}

$csrfToken = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null);
if (!rv_verify_csrf(is_string($csrfToken) ? $csrfToken : null)) {
    rv_feedback_json([
        'success' => false,
        'message' => 'Your security token expired. Refresh the page and try again.'
    ], 403);
}

$action = (string)($_POST['action'] ?? '');

try {
    if ($action === 'maybe_later') {
        $_SESSION['feedback_maybe_later'] = time();
        rv_feedback_json([
            'success' => true,
            'message' => 'Feedback reminder postponed.'
        ]);
    }

    if ($action !== 'submit') {
        rv_feedback_json([
            'success' => false,
            'message' => 'Invalid feedback request.'
        ], 400);
    }

    $data = [
        'overall' => (int)($_POST['overall'] ?? 0),
        'navigation' => (int)($_POST['navigation'] ?? 0),
        'search' => (int)($_POST['search'] ?? 0),
        'performance' => (int)($_POST['performance'] ?? 0),
        'design' => (int)($_POST['design'] ?? 0),
        'recommendation' => isset($_POST['recommendation']) && $_POST['recommendation'] !== ''
            ? (int)$_POST['recommendation']
            : null,
        'feedback' => trim((string)($_POST['feedback'] ?? '')),
    ];

    $response = submit_website_review((int)$_SESSION['user_id'], $data);
    $status = !empty($response['success']) ? 200 : 422;
    rv_feedback_json($response, $status);
} catch (Throwable $e) {
    error_log('ResearchVault feedback submission failed: ' . $e->getMessage());
    rv_feedback_json([
        'success' => false,
        'message' => 'The server could not save your feedback. Please try again.'
    ], 500);
}
