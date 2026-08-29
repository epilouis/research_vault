<?php
/** Shared HTTP response helpers for consistent Phase 2 endpoints. */

function rv_http_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit();
}

function rv_http_success(string $message, array $data = [], int $status = 200): void
{
    rv_http_json(['success' => true, 'message' => $message, 'data' => $data], $status);
}

function rv_http_error(string $message, int $status = 400, array $data = []): void
{
    rv_http_json(['success' => false, 'message' => $message, 'data' => $data], $status);
}

function rv_http_redirect(string $path): void
{
    if ($path === '' || preg_match('/[\r\n]/', $path) || preg_match('#^[a-z][a-z0-9+.-]*://#i', $path)) {
        throw new InvalidArgumentException('Redirect path must be a local relative path.');
    }
    header('Location: ' . $path);
    exit();
}
