<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/PHPMailer/src/Exception.php';
require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/src/SMTP.php';
require_once __DIR__ . '/config_loader.php';

function sendOTP($toEmail, $otp) {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = rv_cfg('smtp', 'host', 'RV_SMTP_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth   = true;
        $mail->Username   = rv_cfg('smtp', 'username', 'RV_SMTP_USER');
        // Gmail displays app passwords with spaces; SMTP authentication expects the compact value.
        $mail->Password   = preg_replace('/\s+/', '', (string)rv_cfg('smtp', 'password', 'RV_SMTP_PASS'));
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = (int)rv_cfg('smtp', 'port', 'RV_SMTP_PORT', 587);
        $mail->Timeout    = 15;

        $mail->setFrom(
            rv_cfg('smtp', 'from_email', 'RV_SMTP_FROM', $mail->Username),
            rv_cfg('smtp', 'from_name', 'RV_SMTP_FROM_NAME', 'ResearchVault')
        );
        $mail->addAddress($toEmail);

        $mail->isHTML(true);
        $mail->Subject = 'Password Reset OTP';
        $mail->Body = "
            <h2>Password Reset</h2>
            <p>Your OTP is:</p>
            <h1 style='letter-spacing:5px;'>$otp</h1>
            <p>Expires in 10 minutes.</p>
        ";

        $mail->AltBody = "Your OTP is $otp. Expires in 10 minutes.";

        // ACTUALLY SEND THE EMAIL
        if ($mail->send()) {
            return true;
        } else {
            return false;
        }
        
    } catch (Exception $e) {
        // Log the error for debugging
        error_log("Mailer Error: " . $mail->ErrorInfo);
        return false;
    }
}

function sendVerificationCode(string $toEmail, string $code): bool
{
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = rv_cfg('smtp', 'host', 'RV_SMTP_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth = true;
        $mail->Username = rv_cfg('smtp', 'username', 'RV_SMTP_USER');
        $mail->Password = preg_replace('/\s+/', '', (string)rv_cfg('smtp', 'password', 'RV_SMTP_PASS'));
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = (int)rv_cfg('smtp', 'port', 'RV_SMTP_PORT', 587);
        $mail->Timeout = 15;
        $mail->setFrom(
            rv_cfg('smtp', 'from_email', 'RV_SMTP_FROM', $mail->Username),
            rv_cfg('smtp', 'from_name', 'RV_SMTP_FROM_NAME', 'ResearchVault')
        );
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
    } catch (Exception $e) {
        error_log('Verification mailer error: ' . $mail->ErrorInfo);
        return false;
    }
}
?>
