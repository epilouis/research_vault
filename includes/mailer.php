<?php
use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/PHPMailer/src/Exception.php';
require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/src/SMTP.php';
require_once __DIR__ . '/config_loader.php';

function rv_smtp_mailer(): PHPMailer
{
    $host = trim((string)rv_cfg('smtp', 'host', 'RV_SMTP_HOST', 'smtp.gmail.com'));
    $username = trim((string)rv_cfg('smtp', 'username', 'RV_SMTP_USER', ''));
    $password = preg_replace('/\s+/', '', (string)rv_cfg('smtp', 'password', 'RV_SMTP_PASS', ''));
    $fromEmail = trim((string)rv_cfg('smtp', 'from_email', 'RV_SMTP_FROM', $username));

    if ($host === '' || $username === '' || $password === '' || !filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('SMTP configuration is incomplete.');
    }

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $host;
    $mail->SMTPAuth = true;
    $mail->Username = $username;
    $mail->Password = $password;
    $mail->Port = (int)rv_cfg('smtp', 'port', 'RV_SMTP_PORT', 587);
    $encryption = strtolower(trim((string)rv_cfg('smtp', 'encryption', 'RV_SMTP_ENCRYPTION', 'tls')));
    $mail->SMTPSecure = in_array($encryption, ['ssl', 'smtps'], true)
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout = 15;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($fromEmail, (string)rv_cfg('smtp', 'from_name', 'RV_SMTP_FROM_NAME', 'ResearchVault'));
    return $mail;
}

function sendOTP(string $toEmail, $otp): bool {
    $mail = null;

    try {
        if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
            throw new InvalidArgumentException('Invalid OTP recipient.');
        }
        $mail = rv_smtp_mailer();
        $mail->addAddress($toEmail);

        $mail->isHTML(true);
        $mail->Subject = 'Password Reset OTP';
        $safeOtp = htmlspecialchars((string)$otp, ENT_QUOTES, 'UTF-8');
        $mail->Body = "
            <h2>Password Reset</h2>
            <p>Your OTP is:</p>
            <h1 style='letter-spacing:5px;'>{$safeOtp}</h1>
            <p>Expires in 10 minutes.</p>
        ";

        $mail->AltBody = "Your OTP is {$otp}. Expires in 10 minutes.";
        return $mail->send();
    } catch (Throwable $e) {
        $detail = $mail instanceof PHPMailer && $mail->ErrorInfo !== '' ? $mail->ErrorInfo : $e->getMessage();
        error_log("Password reset mailer error: " . $detail);
        return false;
    }
}

function sendVerificationCode(string $toEmail, string $code): bool
{
    $mail = null;
    try {
        if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
            throw new InvalidArgumentException('Invalid verification recipient.');
        }
        $mail = rv_smtp_mailer();
        $mail->addAddress($toEmail);
        $mail->isHTML(true);
        $mail->Subject = 'Your Research Vault verification code';
        $mail->Body = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">'
            . '<h2>Research Vault</h2><p>Your verification code is:</p>'
            . '<div style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#4f46e5;margin:24px 0">'
            . htmlspecialchars($code, ENT_QUOTES, 'UTF-8') . '</div>'
            . '<p>This code expires in 10 minutes.</p>'
            . '<p>If you did not create this account, you can ignore this email.</p></div>';
        $mail->AltBody = "Research Vault\n\nYour verification code is: {$code}\n\nThis code expires in 10 minutes.\n\nIf you did not create this account, you can ignore this email.";
        return $mail->send();
    } catch (Throwable $e) {
        $detail = $mail instanceof PHPMailer && $mail->ErrorInfo !== '' ? $mail->ErrorInfo : $e->getMessage();
        error_log('Verification mailer error: ' . $detail);
        return false;
    }
}
