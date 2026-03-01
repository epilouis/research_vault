<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/db.php';

header('Content-Type: application/json');

// Only admins can view codes
if ($role !== 'admin') {
    echo json_encode(['success' => false, 'message' => 'Unauthorized access']);
    exit;
}

$sql = "SELECT rc.*, 
               CONCAT(u.first_name, ' ', u.last_name) as created_by_name
        FROM registration_codes rc
        LEFT JOIN users u ON rc.created_by = u.id
        ORDER BY rc.created_at DESC
        LIMIT 10";

$result = $conn->query($sql);

if ($result) {
    $codes = [];
    while ($row = $result->fetch_assoc()) {
        $codes[] = [
            'id' => $row['id'],
            'code' => $row['code'],
            'is_active' => $row['is_active'],
            'max_uses' => $row['max_uses'],
            'used_count' => $row['used_count'],
            'expires_at' => $row['expires_at'],
            'created_at' => $row['created_at'],
            'created_by_name' => $row['created_by_name']
        ];
    }
    
    echo json_encode(['success' => true, 'codes' => $codes]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to load codes']);
}
?>