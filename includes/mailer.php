<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/PHPMailer/src/Exception.php';
require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/src/SMTP.php';

function sendOTP($toEmail, $otp) {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'epilouisbadilla@gmail.com'; // 🔁 CHANGE
        $mail->Password   = 'fgww nmih jefm pujt';   // 🔁 CHANGE
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('epilouisbadilla@gmail.com', 'ResearchVault');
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
?>