<?php
/**
 * Security router for PHP's built-in server.
 * Start from this directory with:
 * php -S 127.0.0.1:8080 router.php
 */

$requestPath = rawurldecode((string)(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/'));
$relativePath = ltrim(str_replace('\\', '/', $requestPath), '/');

if (str_contains($relativePath, "\0") || preg_match('#(?:^|/)\.\.(?:/|$)#', $relativePath)) {
    http_response_code(400);
    exit('Bad request.');
}

$blockedPrefixes = ['includes/', 'database/', 'logs/', 'vendor/', 'node_modules/', 'frontend/', '.git/'];
$blockedFiles = [
    '.env', '.gitignore', 'config.php', 'router.php',
    'check_db_structure.php', 'check_upload_settings.php', 'create_admin_action.php',
    'debug_delete.php', 'debug_upload.php', 'migrate_comments.php',
    'migrate_dois.php', 'test_duplicate.php', 'validate_code.php',
    'verify.php', 'index2.html', 'package.json',
    'package-lock.json', 'README.txt', 'README_AI_FIX.txt',
    'UX_PATCH_MANIFEST.txt', 'DEPLOYMENT_README.txt',
];

$blocked = in_array($relativePath, $blockedFiles, true);
foreach ($blockedPrefixes as $prefix) {
    if (str_starts_with($relativePath, $prefix)) {
        $blocked = true;
        break;
    }
}

if (str_starts_with($relativePath, 'uploads/')
    && !preg_match('/\.(?:pdf|png|jpe?g|gif|webp)$/i', $relativePath)) {
    $blocked = true;
}

if ($blocked) {
    http_response_code(404);
    exit('Not found.');
}

if ($relativePath === '') {
    require __DIR__ . '/index.php';
    return true;
}

$target = __DIR__ . '/' . $relativePath;
if (is_file($target)) {
    return false;
}

http_response_code(404);
exit('Not found.');
