<?php
require_once 'includes/db.php';
require_once 'includes/functions.php';

// Get all researches without DOI
$result = $conn->query("SELECT id FROM researches WHERE doi IS NULL OR doi = ''");

while ($row = $result->fetch_assoc()) {
    $doi = generateDOI($conn);
    
    $update = $conn->prepare("UPDATE researches SET doi = ? WHERE id = ?");
    $update->bind_param("si", $doi, $row['id']);
    $update->execute();
    $update->close();
    
    echo "Updated research ID {$row['id']} with DOI: $doi<br>";
}

echo "Migration completed!";
?>