<?php
echo "<h3>PHP Upload Configuration</h3>";
echo "upload_max_filesize: " . ini_get('upload_max_filesize') . "<br>";
echo "post_max_size: " . ini_get('post_max_size') . "<br>";
echo "max_file_uploads: " . ini_get('max_file_uploads') . "<br>";
echo "file_uploads: " . ini_get('file_uploads') . "<br>";
echo "memory_limit: " . ini_get('memory_limit') . "<br>";
echo "max_execution_time: " . ini_get('max_execution_time') . "<br>";

// Check uploads directory
$upload_dir = "uploads/";
echo "<h3>Upload Directory Check</h3>";
echo "Directory exists: " . (is_dir($upload_dir) ? "Yes" : "No") . "<br>";
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
    echo "Directory created<br>";
}
echo "Directory writable: " . (is_writable($upload_dir) ? "Yes" : "No") . "<br>";

// Test file creation
$test_file = $upload_dir . "test.txt";
if (file_put_contents($test_file, "test")) {
    echo "File creation: Success<br>";
    unlink($test_file);
} else {
    echo "File creation: Failed<br>";
}
?>