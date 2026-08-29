<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/schema.php';


function rv_feedback_votes_ready(): bool {
    global $conn;
    static $ready = null;
    if ($ready !== null) return $ready;
    $ready = rv_schema_table_exists($conn, 'review_helpful_votes');
    if ($ready) {
        foreach (['id','review_id','user_id','created_at'] as $column) {
            if (!rv_schema_column_exists($conn, 'review_helpful_votes', $column)) { $ready = false; break; }
        }
    }
    if (!$ready) rv_schema_report_missing('feedback helpful votes', 'database/migrations/015_feedback_helpful_votes.sql');
    return $ready;
}

/**
 * Check if user has already submitted a review
 */
function has_user_reviewed($user_id) {
    global $conn;
    $stmt = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    return $result->num_rows > 0;
}

/**
 * Submit or update a review
 */
function submit_website_review($user_id, $data) {
    global $conn;
    $overall = (int)$data['overall'];
    $navigation = (int)$data['navigation'];
    $search = (int)$data['search'];
    $performance = (int)$data['performance'];
    $design = (int)$data['design'];
    $recommendation = isset($data['recommendation']) ? (int)$data['recommendation'] : null;
    $feedback = trim($data['feedback'] ?? '');

    // Validate
    if ($overall < 1 || $overall > 5 || $navigation < 1 || $navigation > 5 || 
        $search < 1 || $search > 5 || $performance < 1 || $performance > 5 || 
        $design < 1 || $design > 5) {
        return ['success' => false, 'message' => 'All ratings must be between 1 and 5.'];
    }

    // Check if user already reviewed
    $existing = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
    $existing->bind_param("i", $user_id);
    $existing->execute();
    $existing_result = $existing->get_result();

    if ($existing_result->num_rows > 0) {
        // Update
        $row = $existing_result->fetch_assoc();
        $stmt = $conn->prepare("UPDATE website_reviews SET 
            overall_rating = ?, navigation_rating = ?, search_rating = ?, 
            performance_rating = ?, design_rating = ?, recommendation = ?, feedback = ? 
            WHERE id = ?");
        $stmt->bind_param("iiiiiisi", $overall, $navigation, $search, $performance, $design, $recommendation, $feedback, $row['id']);
        $stmt->execute();
        $success = $stmt->affected_rows >= 0;
        $msg = $success ? 'Your feedback has been updated. Thank you!' : 'No changes were made.';
    } else {
        // Insert
        $stmt = $conn->prepare("INSERT INTO website_reviews 
            (user_id, overall_rating, navigation_rating, search_rating, performance_rating, design_rating, recommendation, feedback) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("iiiiiiis", $user_id, $overall, $navigation, $search, $performance, $design, $recommendation, $feedback);
        $stmt->execute();
        $success = $stmt->affected_rows > 0;
        $msg = $success ? 'Thank you for your feedback!' : 'Failed to save feedback.';
    }

    return ['success' => $success, 'message' => $msg];
}

/**
 * Get aggregated statistics for homepage
 */
function get_website_stats() {
    global $conn;
    $stats = [];

    // Average overall rating
    $res = $conn->query("SELECT AVG(overall_rating) as avg_rating, COUNT(*) as total_reviews 
                          FROM website_reviews");
    $row = $res->fetch_assoc();
    $stats['avg_rating'] = round($row['avg_rating'] ?? 0, 1);
    $stats['total_reviews'] = (int)$row['total_reviews'];

    // Recommendation percentage
    $res = $conn->query("SELECT COUNT(*) as total, 
                         SUM(CASE WHEN recommendation = 1 THEN 1 ELSE 0 END) as yes 
                         FROM website_reviews");
    $row = $res->fetch_assoc();
    $total = (int)$row['total'];
    $yes = (int)$row['yes'];
    $stats['recommend_percent'] = $total > 0 ? round(($yes / $total) * 100) : 0;

    // Rating distribution
    $dist = [];
    for ($i = 5; $i >= 1; $i--) {
        $res = $conn->query("SELECT COUNT(*) as count FROM website_reviews WHERE overall_rating = $i");
        $row = $res->fetch_assoc();
        $dist[$i] = (int)$row['count'];
    }
    $stats['distribution'] = $dist;

    // Average per category
    $cat = ['navigation', 'search', 'performance', 'design'];
    foreach ($cat as $c) {
        $res = $conn->query("SELECT AVG({$c}_rating) as avg FROM website_reviews");
        $row = $res->fetch_assoc();
        $stats[$c.'_avg'] = round($row['avg'] ?? 0, 1);
    }

    // Additional counts for community card (optional)
    $stats['papers'] = (int)$conn->query("SELECT COUNT(*) FROM researches")->fetch_row()[0];
    $stats['users'] = (int)$conn->query("SELECT COUNT(*) FROM users")->fetch_row()[0];
    $stats['downloads'] = (int)$conn->query("SELECT SUM(download_count) FROM researches")->fetch_row()[0] ?? 0;
    // If you have a research_ratings table, you can compute paper_avg, else set a placeholder.
    $stats['paper_avg'] = 4.7; // Placeholder – adjust as needed.

    return $stats;
}

/**
 * Get all reviews for admin with optional filters
 */
function get_all_reviews($filters = []) {
    global $conn;
    $helpfulExpr = rv_feedback_votes_ready()
        ? "(SELECT COUNT(*) FROM review_helpful_votes hv WHERE hv.review_id = r.id)"
        : "0";
    $sql = "SELECT r.*, u.first_name, u.last_name, u.email, {$helpfulExpr} AS helpful_count
            FROM website_reviews r
            JOIN users u ON r.user_id = u.id
            WHERE 1=1";
    $params = [];
    $types = "";

    if (!empty($filters['rating'])) {
        $sql .= " AND r.overall_rating = ?";
        $params[] = (int)$filters['rating'];
        $types .= "i";
    }
    if (isset($filters['recommendation']) && $filters['recommendation'] !== '') {
        $rec = (int)$filters['recommendation'];
        $sql .= " AND r.recommendation = ?";
        $params[] = $rec;
        $types .= "i";
    }
    if (!empty($filters['search'])) {
        $search = '%' . $conn->real_escape_string($filters['search']) . '%';
        $sql .= " AND (u.first_name LIKE ? OR u.last_name LIKE ? OR u.email LIKE ? OR r.feedback LIKE ?)";
        $params[] = $search;
        $params[] = $search;
        $params[] = $search;
        $params[] = $search;
        $types .= "ssss";
    }

    // Sorting
    $sort = $filters['sort'] ?? 'recent';
    switch ($sort) {
        case 'highest': $sql .= " ORDER BY r.overall_rating DESC"; break;
        case 'lowest': $sql .= " ORDER BY r.overall_rating ASC"; break;
        case 'helpful': $sql .= " ORDER BY helpful_count DESC, r.created_at DESC"; break;
        default: $sql .= " ORDER BY r.created_at DESC";
    }

    $stmt = $conn->prepare($sql);
    if (!empty($params)) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    return $stmt->get_result();
}

/**
 * Mark a review as helpful (one vote per user per review)
 */
function mark_review_helpful($review_id, $user_id) {
    global $conn;
    if (!rv_feedback_votes_ready()) {
        return ['success' => false, 'message' => 'Helpful voting is temporarily unavailable.'];
    }
    $check = $conn->prepare("SELECT id FROM review_helpful_votes WHERE review_id = ? AND user_id = ?");
    $check->bind_param("ii", $review_id, $user_id);
    $check->execute();
    if ($check->get_result()->num_rows > 0) {
        $check->close();
        return ['success' => false, 'message' => 'You already marked this as helpful.'];
    }
    $check->close();
    try {
        $insert = $conn->prepare("INSERT INTO review_helpful_votes (review_id, user_id) VALUES (?, ?)");
        $insert->bind_param("ii", $review_id, $user_id);
        $insert->execute();
        $insert->close();
        return ['success' => true, 'message' => 'Marked as helpful!'];
    } catch (mysqli_sql_exception $e) {
        if ((int)$e->getCode() === 1062) return ['success' => false, 'message' => 'You already marked this as helpful.'];
        error_log('ResearchVault helpful vote failed: ' . $e->getMessage());
        return ['success' => false, 'message' => 'Could not save that vote right now.'];
    }
}

/**
 * Sentiment summary: count occurrences of common keywords in feedback
 */
function get_sentiment_summary() {
    global $conn;
    $result = $conn->query("SELECT feedback FROM website_reviews WHERE feedback IS NOT NULL AND feedback != ''");
    $keywords = ['search', 'performance', 'design', 'usability', 'navigation', 'speed', 'interface', 'layout'];
    $counts = array_fill_keys($keywords, 0);
    while ($row = $result->fetch_assoc()) {
        $text = strtolower($row['feedback']);
        foreach ($keywords as $kw) {
            if (strpos($text, $kw) !== false) {
                $counts[$kw]++;
            }
        }
    }
    arsort($counts);
    return $counts;
}

/** Compare the most recent 30 days of feedback with the previous 30 days. */
function get_feedback_trends() {
    global $conn;
    $fields = ['overall_rating','navigation_rating','search_rating','performance_rating','design_rating'];
    $select = implode(', ', array_map(fn($f)=>"AVG($f) AS $f", $fields));
    $out = ['current'=>[],'previous'=>[],'delta'=>[],'current_count'=>0,'previous_count'=>0];
    try {
        $cur = $conn->query("SELECT COUNT(*) c, $select FROM website_reviews WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)")->fetch_assoc() ?: [];
        $prev = $conn->query("SELECT COUNT(*) c, $select FROM website_reviews WHERE created_at < DATE_SUB(NOW(), INTERVAL 30 DAY) AND created_at >= DATE_SUB(NOW(), INTERVAL 60 DAY)")->fetch_assoc() ?: [];
        $out['current_count']=(int)($cur['c']??0); $out['previous_count']=(int)($prev['c']??0);
        foreach($fields as $f){
            $cv=$cur[$f]!==null?(float)$cur[$f]:null; $pv=$prev[$f]!==null?(float)$prev[$f]:null;
            $out['current'][$f]=$cv; $out['previous'][$f]=$pv;
            $out['delta'][$f]=($cv!==null&&$pv!==null)?round($cv-$pv,2):null;
        }
    } catch(Throwable $e){ error_log('ResearchVault feedback trend error: '.$e->getMessage()); }
    return $out;
}
