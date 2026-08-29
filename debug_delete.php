<?php
session_start();
include 'db.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit();
}

echo "<!DOCTYPE html><html><head><title>Admin Research List</title><style>body{font-family:Arial,sans-serif;padding:20px;background:#1a1a2e;color:white;} table{border-collapse:collapse;width:100%;} th,td{padding:8px;text-align:left;border-bottom:1px solid #333;} th{background:#333;}</style></head><body>";
echo "<h1>Research Records</h1>";

// Show all researches (read-only)
echo "<h2>All Research Records</h2>";
$research_sql = "SELECT id, title, uploaded_at FROM researches ORDER BY id";
$research_result = $conn->query($research_sql);

if ($research_result && $research_result->num_rows > 0) {
    echo "<table><tr><th>ID</th><th>Title</th><th>Date</th></tr>";
    while ($research = $research_result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>{$research['id']}</td>";
        echo "<td>" . htmlspecialchars($research['title']) . "</td>";
        echo "<td>{$research['uploaded_at']}</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p>No research records found.</p>";
}

echo "<p><a href='adminpanel.php'>Back to Admin Panel</a></p>";
echo "</body></html>";
?>