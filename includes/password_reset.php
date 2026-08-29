<?php
require_once __DIR__ . '/schema.php';

const RV_PASSWORD_RESET_TTL = 600;
const RV_PASSWORD_RESET_MAX_ATTEMPTS = 5;

function rv_password_reset_schema_ready(mysqli $conn): bool
{
    if (!rv_schema_table_exists($conn, 'password_reset_otps')) {
        return false;
    }

    foreach (['id', 'email', 'otp_hash', 'expires_at', 'used_at'] as $column) {
        if (!rv_schema_column_exists($conn, 'password_reset_otps', $column)) {
            return false;
        }
    }

    return true;
}

function rv_password_reset_clear_session(): void
{
    unset(
        $_SESSION['reset_email'],
        $_SESSION['reset_email_verified'],
        $_SESSION['otp_verified'],
        $_SESSION['otp_attempts'],
        $_SESSION['otp_attempts_email'],
        $_SESSION['otp_attempts_first_time'],
        $_SESSION['local_reset_otp_hash'],
        $_SESSION['local_reset_otp_expires'],
        $_SESSION['password_reset_authorized_at'],
        $_SESSION['password_reset_otp_id']
    );
}

function rv_password_reset_begin_session(string $email): void
{
    rv_password_reset_clear_session();
    $_SESSION['reset_email'] = $email;

    // Session attempt counters are production-only. Direct local/private XAMPP
    // development must never be locked out while testing recovery.
    $isLocal = function_exists('rv_is_local_development_host') && rv_is_local_development_host();
    if (!$isLocal) {
        $_SESSION['otp_attempts'] = 0;
        $_SESSION['otp_attempts_email'] = $email;
        $_SESSION['otp_attempts_first_time'] = time();
    }
}

function rv_password_reset_authorize_session(string $email, int $otpId = 0): void
{
    $_SESSION['otp_verified'] = true;
    $_SESSION['reset_email_verified'] = $email;
    $_SESSION['password_reset_authorized_at'] = time();
    $_SESSION['password_reset_otp_id'] = $otpId;
}

function rv_password_reset_is_authorized(string $email): bool
{
    $authorizedAt = (int)($_SESSION['password_reset_authorized_at'] ?? 0);
    return $email !== ''
        && !empty($_SESSION['otp_verified'])
        && hash_equals((string)($_SESSION['reset_email_verified'] ?? ''), $email)
        && $authorizedAt > 0
        && (time() - $authorizedAt) <= RV_PASSWORD_RESET_TTL;
}

