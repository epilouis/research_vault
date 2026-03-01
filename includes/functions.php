<?php
function formatDate($dateString) {
    if (empty($dateString)) {
        return 'Date not set';
    }
    try {
        $date = new DateTime($dateString);
        return $date->format('M d, Y');
    } catch (Exception $e) {
        return 'Invalid date';
    }
}

function js_json($arr) { 
    return json_encode($arr, JSON_NUMERIC_CHECK|JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_QUOT|JSON_HEX_AMP); 
}

function getActiveClass($currentPage, $pageName) {
    return $currentPage === $pageName ? 'active' : '';
}
function generateDOI($conn) {
    $prefix = "10.7777";
    $year = date("Y");
    $random = strtoupper(bin2hex(random_bytes(4))); // 8 characters
    
    $doi = $prefix . "/RV." . $year . "." . $random;
    
    // Ensure uniqueness
    $check = $conn->prepare("SELECT id FROM researches WHERE doi = ?");
    $check->bind_param("s", $doi);
    $check->execute();
    $result = $check->get_result();
    
    if ($result->num_rows > 0) {
        // If duplicate, generate new one recursively
        return generateDOI($conn);
    }
    
    return $doi;
}

function getAverageRating($conn, $research_id) {
    $stmt = $conn->prepare("SELECT AVG(rating) as avg_rating, COUNT(*) as total FROM ratings WHERE research_id = ?");
    $stmt->bind_param("i", $research_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $data = $result->fetch_assoc();
    
    return [
        'average' => $data['avg_rating'] ? round($data['avg_rating'], 1) : 0,
        'count' => $data['total']
    ];
}

function getUserRating($conn, $user_id, $research_id) {
    $stmt = $conn->prepare("SELECT rating FROM ratings WHERE user_id = ? AND research_id = ?");
    $stmt->bind_param("ii", $user_id, $research_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        return $result->fetch_assoc()['rating'];
    }
    
    return null;
}

function getCommentReactions($conn, $comment_id) {
    $stmt = $conn->prepare("
        SELECT 
            COUNT(CASE WHEN reaction_type = 'like' THEN 1 END) as likes,
            COUNT(CASE WHEN reaction_type = 'dislike' THEN 1 END) as dislikes
        FROM comment_reactions 
        WHERE comment_id = ?
    ");
    $stmt->bind_param("i", $comment_id);
    $stmt->execute();
    $result = $stmt->get_result();
    return $result->fetch_assoc();
}

function getUserReaction($conn, $user_id, $comment_id) {
    $stmt = $conn->prepare("SELECT reaction_type FROM comment_reactions WHERE user_id = ? AND comment_id = ?");
    $stmt->bind_param("ii", $user_id, $comment_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        return $result->fetch_assoc()['reaction_type'];
    }
    
    return null;
}

function deleteComment($conn, $comment_id, $user_id, $role) {
    // Check if comment exists and user owns it
    $stmt = $conn->prepare("SELECT user_id FROM comments WHERE id = ? AND (is_deleted = FALSE OR is_deleted IS NULL)");
    $stmt->bind_param("i", $comment_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        return ['success' => false, 'message' => 'Comment not found'];
    }
    
    $comment = $result->fetch_assoc();
    
    // Allow deletion if user is comment owner or admin
    if ($comment['user_id'] == $user_id || $role === 'admin') {
        $update = $conn->prepare("UPDATE comments SET is_deleted = TRUE, deleted_at = NOW() WHERE id = ?");
        $update->bind_param("i", $comment_id);
        
        if ($update->execute()) {
            return ['success' => true, 'message' => 'Comment deleted'];
        } else {
            return ['success' => false, 'message' => 'Failed to delete comment'];
        }
    }
    
    return ['success' => false, 'message' => 'You are not authorized to delete this comment'];
}

function toggleReaction($conn, $user_id, $comment_id, $reaction_type) {
    // Check if reaction already exists
    $check = $conn->prepare("SELECT id, reaction_type FROM comment_reactions WHERE user_id = ? AND comment_id = ?");
    $check->bind_param("ii", $user_id, $comment_id);
    $check->execute();
    $result = $check->get_result();
    
    if ($result->num_rows > 0) {
        $existing = $result->fetch_assoc();
        
        // If same reaction, remove it (toggle off)
        if ($existing['reaction_type'] == $reaction_type) {
            $delete = $conn->prepare("DELETE FROM comment_reactions WHERE user_id = ? AND comment_id = ?");
            $delete->bind_param("ii", $user_id, $comment_id);
            return $delete->execute() ? 'removed' : 'error';
        } else {
            // Update to new reaction type
            $update = $conn->prepare("UPDATE comment_reactions SET reaction_type = ? WHERE user_id = ? AND comment_id = ?");
            $update->bind_param("sii", $reaction_type, $user_id, $comment_id);
            return $update->execute() ? 'updated' : 'error';
        }
    } else {
        // Insert new reaction
        $insert = $conn->prepare("INSERT INTO comment_reactions (user_id, comment_id, reaction_type) VALUES (?, ?, ?)");
        $insert->bind_param("iis", $user_id, $comment_id, $reaction_type);
        return $insert->execute() ? 'added' : 'error';
    }
}


/**
 * Get nested comments with replies
 */
function getNestedComments($conn, $research_id) {
    $stmt = $conn->prepare("
        SELECT c.*, 
               CONCAT(
                   u.first_name, 
                   ' ', 
                   CASE WHEN u.middle_name IS NOT NULL AND u.middle_name != '' 
                        THEN CONCAT(u.middle_name, ' ') 
                        ELSE '' 
                   END,
                   u.last_name
               ) as commenter_name,
               u.profile_pic,
               u.id as commenter_id
        FROM comments c 
        JOIN users u ON c.user_id = u.id 
        WHERE c.research_id = ? 
        AND (c.is_deleted = FALSE OR c.is_deleted IS NULL)
        ORDER BY COALESCE(c.parent_id, c.id), c.created_at
    ");
    $stmt->bind_param("i", $research_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $comments_by_id = [];
    $nested_comments = [];
    
    // Store all comments in an array indexed by id
    while ($row = $result->fetch_assoc()) {
        $row['replies'] = []; // Initialize replies array
        $row['reaction_counts'] = getCommentReactions($conn, $row['id']);
        $row['user_reaction'] = getUserReaction($conn, $_SESSION['user_id'] ?? 0, $row['id']);
        $comments_by_id[$row['id']] = $row;
    }
    
    // Build nested structure
    foreach ($comments_by_id as $id => $comment) {
        if ($comment['parent_id']) {
            // This is a reply, add it to parent's replies
            if (isset($comments_by_id[$comment['parent_id']])) {
                $comments_by_id[$comment['parent_id']]['replies'][] = &$comments_by_id[$id];
            }
        } else {
            // This is a top-level comment
            $nested_comments[] = &$comments_by_id[$id];
        }
    }
    
    return $nested_comments;
}

/**
 * Add a reply to a comment
 */
function addCommentReply($conn, $user_id, $research_id, $comment_text, $parent_id) {
    $stmt = $conn->prepare("INSERT INTO comments (user_id, research_id, comment, parent_id) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("iisi", $user_id, $research_id, $comment_text, $parent_id);
    
    if ($stmt->execute()) {
        return ['success' => true, 'message' => 'Reply posted successfully!', 'comment_id' => $stmt->insert_id];
    } else {
        return ['success' => false, 'message' => 'Failed to post reply.'];
    }
}

// ... other existing functions ...
?>