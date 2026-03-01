<?php
// ajax_react_comment.php
require_once 'includes/db.php';
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

// Set header for JSON response
header('Content-Type: application/json');

// Check if request is AJAX
if (empty($_SERVER['HTTP_X_REQUESTED_WITH']) || strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) != 'xmlhttprequest') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request']);
    exit();
}

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Not logged in']);
    exit();
}

// Get POST data
$comment_id = isset($_POST['comment_id']) ? intval($_POST['comment_id']) : 0;
$reaction_type = isset($_POST['reaction_type']) ? $_POST['reaction_type'] : '';

// Validate reaction type
if (!in_array($reaction_type, ['like', 'dislike'])) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid reaction type']);
    exit();
}

// Validate comment exists and is not deleted
$check = $conn->prepare("SELECT id FROM comments WHERE id = ? AND (is_deleted = FALSE OR is_deleted IS NULL)");
$check->bind_param("i", $comment_id);
$check->execute();
$result = $check->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['status' => 'error', 'message' => 'Comment not found']);
    exit();
}

// Get user ID
$user_id = $_SESSION['user_id'];

// Check if reaction already exists
$checkReaction = $conn->prepare("SELECT id, reaction_type FROM comment_reactions WHERE user_id = ? AND comment_id = ?");
$checkReaction->bind_param("ii", $user_id, $comment_id);
$checkReaction->execute();
$reactionResult = $checkReaction->get_result();

if ($reactionResult->num_rows > 0) {
    $existing = $reactionResult->fetch_assoc();
    
    // If same reaction, remove it (toggle off)
    if ($existing['reaction_type'] == $reaction_type) {
        $delete = $conn->prepare("DELETE FROM comment_reactions WHERE user_id = ? AND comment_id = ?");
        $delete->bind_param("ii", $user_id, $comment_id);
        if ($delete->execute()) {
            $action = 'removed';
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Failed to remove reaction']);
            exit();
        }
    } else {
        // Update to new reaction type
        $update = $conn->prepare("UPDATE comment_reactions SET reaction_type = ? WHERE user_id = ? AND comment_id = ?");
        $update->bind_param("sii", $reaction_type, $user_id, $comment_id);
        if ($update->execute()) {
            $action = 'updated';
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Failed to update reaction']);
            exit();
        }
    }
} else {
    // Insert new reaction
    $insert = $conn->prepare("INSERT INTO comment_reactions (user_id, comment_id, reaction_type) VALUES (?, ?, ?)");
    $insert->bind_param("iis", $user_id, $comment_id, $reaction_type);
    if ($insert->execute()) {
        $action = 'added';
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to add reaction']);
        exit();
    }
}

// Get updated reaction counts
$counts = getCommentReactions($conn, $comment_id);
$user_reaction = getUserReaction($conn, $user_id, $comment_id);

// Return success response
echo json_encode([
    'status' => 'success',
    'action' => $action,
    'reactions' => $counts,
    'user_reaction' => $user_reaction,
    'likes' => $counts['likes'] ?? 0,
    'dislikes' => $counts['dislikes'] ?? 0
]);
?>