<?php
// test_duplicate.php - Test duplicate detection
session_start();
include 'db.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

echo "<h2>Testing Duplicate Detection</h2>";

// Check if researches table has file_hash column
$result = $conn->query("SHOW COLUMNS FROM researches LIKE 'file_hash'");
if ($result->num_rows === 0) {
    echo "<p style='color: red;'>❌ file_hash column is missing from researches table!</p>";
    echo "<p>Run this SQL to add it:</p>";
    echo "<pre>ALTER TABLE researches ADD COLUMN file_hash VARCHAR(64) NOT NULL AFTER pdf_path;</pre>";
} else {
    echo "<p style='color: green;'>✅ file_hash column exists</p>";
}

// Check sample data
echo "<h3>Sample Research Data:</h3>";
$sample = $conn->query("SELECT id, title, file_hash FROM researches LIMIT 5");
if ($sample->num_rows > 0) {
    echo "<table border='1' cellpadding='5'>";
    echo "<tr><th>ID</th><th>Title</th><th>File Hash</th></tr>";
    while ($row = $sample->fetch_assoc()) {
        echo "<tr>";
        echo "<td>{$row['id']}</td>";
        echo "<td>{$row['title']}</td>";
        echo "<td>" . ($row['file_hash'] ? substr($row['file_hash'], 0, 16) . '...' : 'NULL') . "</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p>No research data found.</p>";
}

// Test duplicate check with a known file
echo "<h3>Test Duplicate Check:</h3>";
if (isset($_POST['test_hash'])) {
    $test_hash = $_POST['test_hash'];
    
    $stmt = $conn->prepare("SELECT id, title FROM researches WHERE file_hash = ?");
    $stmt->bind_param("s", $test_hash);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        $existing = $result->fetch_assoc();
        echo "<p style='color: orange;'>⚠️ Duplicate found: {$existing['title']} (ID: {$existing['id']})</p>";
    } else {
        echo "<p style='color: green;'>✅ No duplicate found for this hash</p>";
    }
}

echo "<form method='post'>
    <label>Test File Hash: </label>
    <input type='text' name='test_hash' placeholder='Enter file hash to test' style='width: 300px;'>
    <input type='submit' value='Test Duplicate Check'>
</form>";

echo "<p><strong>Note:</strong> File hashes are SHA-256 hashes (64 characters)</p>";
?>