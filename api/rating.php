<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../includes/security.php';
rv_start_session();
if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Please sign in again.']);
    exit;
}
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}
if (!rv_verify_csrf(isset($_POST['csrf_token']) ? (string)$_POST['csrf_token'] : null)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Your session token expired. Refresh and try again.']);
    exit;
}

$userId = (int)$_SESSION['user_id'];
$researchId = (int)($_POST['research_id'] ?? 0);
$rating = (int)($_POST['rating'] ?? 0);
if ($researchId < 1 || $rating < 1 || $rating > 5) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Choose a rating from 1 to 5 stars.']);
    exit;
}

$exists = $conn->prepare('SELECT id FROM researches WHERE id = ? LIMIT 1');
$exists->bind_param('i', $researchId);
$exists->execute();
$validResearch = (bool)$exists->get_result()->fetch_assoc();
$exists->close();
if (!$validResearch) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Research not found.']);
    exit;
}

$check = $conn->prepare('SELECT id FROM ratings WHERE user_id = ? AND research_id = ? LIMIT 1');
$check->bind_param('ii', $userId, $researchId);
$check->execute();
$existing = $check->get_result()->fetch_assoc();
$check->close();

if ($existing) {
    $stmt = $conn->prepare('UPDATE ratings SET rating = ? WHERE user_id = ? AND research_id = ?');
    $stmt->bind_param('iii', $rating, $userId, $researchId);
    $message = 'Rating updated.';
} else {
    $stmt = $conn->prepare('INSERT INTO ratings (user_id, research_id, rating) VALUES (?, ?, ?)');
    $stmt->bind_param('iii', $userId, $researchId, $rating);
    $message = 'Rating submitted.';
}
if (!$stmt->execute()) {
    $stmt->close();
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not save your rating.']);
    exit;
}
$stmt->close();

$summary = getAverageRating($conn, $researchId);
echo json_encode([
    'success' => true,
    'message' => $message,
    'rating' => $rating,
    'average' => (float)$summary['average'],
    'count' => (int)$summary['count'],
]);
