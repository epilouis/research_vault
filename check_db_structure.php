<?php
include 'db.php';

echo "<h2>Database Structure Check</h2>";

// Check researches table structure
$result = $conn->query("DESCRIBE researches");
echo "<h3>Researches Table Structure:</h3>";
echo "<table border='1' cellpadding='5'>";
echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Extra</th></tr>";
while ($row = $result->fetch_assoc()) {
    echo "<tr>";
    echo "<td>{$row['Field']}</td>";
    echo "<td>{$row['Type']}</td>";
    echo "<td>{$row['Null']}</td>";
    echo "<td>{$row['Key']}</td>";
    echo "<td>{$row['Default']}</td>";
    echo "<td>{$row['Extra']}</td>";
    echo "</tr>";
}
echo "</table>";

// Check if file_hash has data
echo "<h3>File Hash Data Sample:</h3>";
$hash_check = $conn->query("SELECT id, title, file_hash, LENGTH(file_hash) as hash_length FROM researches LIMIT 10");
echo "<table border='1' cellpadding='5'>";
echo "<tr><th>ID</th><th>Title</th><th>File Hash</th><th>Length</th></tr>";
while ($row = $hash_check->fetch_assoc()) {
    echo "<tr>";
    echo "<td>{$row['id']}</td>";
    echo "<td>{$row['title']}</td>";
    echo "<td>" . ($row['file_hash'] ? substr($row['file_hash'], 0, 20) . '...' : 'NULL/EMPTY') . "</td>";
    echo "<td>{$row['hash_length']}</td>";
    echo "</tr>";
}
echo "</table>";

// Count researches with valid file hashes
$count_result = $conn->query("SELECT 
    COUNT(*) as total,
    COUNT(file_hash) as with_hash,
    SUM(CASE WHEN file_hash = '' THEN 1 ELSE 0 END) as empty_hash,
    SUM(CASE WHEN file_hash IS NULL THEN 1 ELSE 0 END) as null_hash
FROM researches");

$counts = $count_result->fetch_assoc();
echo "<h3>File Hash Statistics:</h3>";
echo "<ul>";
echo "<li>Total Researches: {$counts['total']}</li>";
echo "<li>With File Hash: {$counts['with_hash']}</li>";
echo "<li>Empty File Hash: {$counts['empty_hash']}</li>";
echo "<li>NULL File Hash: {$counts['null_hash']}</li>";
echo "</ul>";
?>