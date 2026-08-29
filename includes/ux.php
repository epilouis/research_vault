<?php
/** Shared UX helpers for progressive no-reload interactions. */
function rv_is_ajax_request(): bool
{
    $header = strtolower((string)($_SERVER['HTTP_X_RESEARCHVAULT_AJAX'] ?? ''));
    return $header === '1' || isset($_POST['rv_ajax']) || isset($_GET['rv_ajax']);
}

function rv_json_response(array $payload, int $status = 200)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
