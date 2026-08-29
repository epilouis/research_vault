<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/email_verification.php';

// Include PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Check if using Composer autoload or manual inclusion
if (file_exists('vendor/autoload.php')) {
    require 'vendor/autoload.php';
} else {
    // Manual inclusion if not using Composer
    require_once 'includes/PHPMailer/src/Exception.php';
    require_once 'includes/PHPMailer/src/PHPMailer.php';
    require_once 'includes/PHPMailer/src/SMTP.php';
}

// Initialize rate limiting
if (!isset($_SESSION['registration_attempts'])) {
    $_SESSION['registration_attempts'] = 0;
    $_SESSION['first_attempt_time'] = time();
}

$error = "";
$success = "";
$otp_sent = false;

// NEW: Helper function for Luhn algorithm check (for detecting fake numbers)
function isValidLRNLuhn($lrn) {
    $sum = 0;
    $numDigits = strlen($lrn);
    $parity = $numDigits % 2;
    
    for ($i = 0; $i < $numDigits; $i++) {
        $digit = (int)$lrn[$i];
        
        if ($i % 2 == $parity) {
            $digit *= 2;
            if ($digit > 9) {
                $digit -= 9;
            }
        }
        
        $sum += $digit;
    }
    
    return ($sum % 10 == 0);
}

// NEW: Additional function to detect highly suspicious patterns
function isHighlySuspiciousPattern($lrn) {
    // Patterns that are almost certainly fake
    $highly_suspicious = [
        // Patterns with 10+ same digits
        '/^\d{2}(\d)\1{9}$/', // Like 109999999999
        '/^\d{3}(\d)\1{8}$/', // Like 12399999999
        '/^\d(\d)\1{10}$/',   // Like 199999999999
        
        // Patterns with all digits the same except one
        '/^(\d)\1{10}\d$/',   // Like 111111111112
        '/^\d(\d)\1{10}$/',   // Like 211111111111
        
        // Obvious fake patterns
        '/^12345\d{7}$/',     // Starts with 12345
        '/^54321\d{7}$/',     // Starts with 54321
        '/^98765\d{7}$/',     // Starts with 98765
        
        // Year-like patterns followed by repeats
        '/^20\d{2}(\d)\1{7}$/', // Like 202299999999
        '/^19\d{2}(\d)\1{7}$/', // Like 199988888888
    ];
    
    foreach ($highly_suspicious as $pattern) {
        if (preg_match($pattern, $lrn)) {
            return true;
        }
    }
    
    return false;
}

// Function to check for invalid LRN patterns - IMPROVED VERSION
function isInvalidLRNPattern($lrn) {
    // Check for all same digits (111111111111, 000000000000, etc.)
    if (preg_match('/^(\d)\1{11}$/', $lrn)) {
        return true;
    }
    
    // Check for sequential numbers (e.g., 123456789012)
    $sequential_patterns = [
        '012345678901', '123456789012', '234567890123', '345678901234',
        '456789012345', '567890123456', '678901234567', '789012345678',
        '890123456789', '901234567890',
        // Reverse sequences
        '098765432109', '987654321098', '876543210987', '765432109876',
        '654321098765', '543210987654', '432109876543', '321098765432',
        '210987654321', '109876543210'
    ];
    
    if (in_array($lrn, $sequential_patterns)) {
        return true;
    }
    
    // IMPROVED: Check for patterns with 10 or more same consecutive digits
    // This will catch 109999999999, 108888888888, etc.
    if (preg_match('/(\d)\1{9,}/', $lrn)) {
        return true;
    }
    
    // NEW: Check for patterns like 10xxxx (where x are same digits)
    // This specifically catches 109999999999, 108888888888, 107777777777, etc.
    if (preg_match('/^10(\d)\1{9}$/', $lrn)) {
        return true;
    }
    
    // NEW: Check for repeated blocks (like 101010101010, 121212121212)
    if (preg_match('/^(\d{2,3})\1{4,}$/', $lrn)) {
        return true;
    }
    
    // NEW: Check for LRNs with only 1-2 unique digits in the entire number
    $unique_digits = count(array_unique(str_split($lrn)));
    if ($unique_digits <= 2) {
        // Allow if it's a real pattern like 121212121212 (2 unique digits in pattern)
        // But block if it's like 100000000001 (only 2 digits total)
        $digit_counts = array_count_values(str_split($lrn));
        arsort($digit_counts);
        $max_count = reset($digit_counts);
        if ($max_count >= 10) {
            return true;
        }
    }
    
    // Check for obvious fake patterns - UPDATED to include more patterns
    $fake_patterns = [
        '000000000000', '111111111111', '222222222222', '333333333333',
        '444444444444', '555555555555', '666666666666', '777777777777',
        '888888888888', '999999999999',
        '123412341234', '432143214321', '111122223333', '444455556666',
        '012301230123', '321032103210', '101010101010', '010101010101',
        '111111111110', '222222222220', '333333333330', '444444444440',
        '555555555550', '666666666660', '777777777770', '888888888880',
        '999999999990', '000000000001',
        // NEW: Added patterns similar to 109999999999
        '109999999999', '108888888888', '107777777777', '106666666666',
        '105555555555', '104444444444', '103333333333', '102222222222',
        '101111111111', '100000000000',
        // Also check reverse
        '119999999999', '118888888888', '117777777777', '116666666666',
        '115555555555', '114444444444', '113333333333', '112222222222',
        '111100000000', '222200000000', '333300000000', '444400000000',
        '555500000000', '666600000000', '777700000000', '888800000000',
        '999900000000'
    ];
    
    if (in_array($lrn, $fake_patterns)) {
        return true;
    }
    
    // NEW: Check for suspicious patterns in the first 3 digits followed by repeats
    // Example: 123999999999, 456888888888
    $first_three = substr($lrn, 0, 3);
    $remaining = substr($lrn, 3);
    if (strlen($remaining) >= 9) {
        // If remaining digits are all the same
      if (preg_match('/^(\d)\1{8,}$/', $remaining)) {
            // Check if first 3 digits look like a year or suspicious
            if ($first_three == '109' || $first_three == '108' || $first_three == '107' ||
                $first_three == '123' || $first_three == '234' || $first_three == '345') {
                return true;
            }
        }
    }
    
    // NEW: LRN validation using Luhn algorithm check (optional)
    if (!isValidLRNLuhn($lrn)) {
        // Note: Real LRNs don't use Luhn, but fake ones often fail this
        // This is an additional layer of suspicion
        if (isHighlySuspiciousPattern($lrn)) {
            return true;
        }
    }
    
    return false;
}

// Function to generate OTP
function generateOTP() {
    return str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT);
}

// Function to send OTP email using PHPMailer
function sendOTPEmail($email, $otp) {
    $mail = new PHPMailer(true);
    
    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = rv_cfg('smtp', 'host', 'RV_SMTP_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth   = true;
        $mail->Username   = rv_cfg('smtp', 'username', 'RV_SMTP_USER');
        $mail->Password   = rv_cfg('smtp', 'password', 'RV_SMTP_PASS');
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = (int)rv_cfg('smtp', 'port', 'RV_SMTP_PORT', 587);
        
        // Alternatively, use mail() as fallback
        // $mail->isMail();
        
        // Recipients
        $mail->setFrom(
            rv_cfg('smtp', 'from_email', 'RV_SMTP_FROM', $mail->Username),
            rv_cfg('smtp', 'from_name', 'RV_SMTP_FROM_NAME', 'ResearchVault')
        );
        $mail->addAddress($email);
        $mail->addReplyTo('support@researchvault.com', 'ResearchVault Support');
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = 'ResearchVault - Email Verification Code';
        
        // HTML email content
        $htmlContent = '
        <!DOCTYPE html>
        <html>
        <head>
            <title>ResearchVault - Email Verification</title>
            <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&amp;family=Inter:wght@300;400;500;600;700&amp;display=swap">
<style>
                body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
                .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                .header { background: linear-gradient(135deg, #8B5CF6, #FBBF24); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
                .otp-code { font-size: 32px; font-weight: bold; color: #8B5CF6; text-align: center; margin: 30px 0; letter-spacing: 10px; background: #f8f9fa; padding: 15px; border-radius: 8px; border: 2px dashed #8B5CF6; }
                .info-box { background: #e9f7fe; border-left: 4px solid #2196F3; padding: 15px; margin: 20px 0; border-radius: 4px; }
                .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px; text-align: center; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="margin: 0; font-size: 24px;">ResearchVault</h1>
                    <h2 style="margin: 5px 0 0 0; font-size: 18px; font-weight: normal;">Email Verification</h2>
                </div>
                
                <p style="font-size: 16px; color: #333;">Hello,</p>
                <p style="font-size: 16px; color: #333;">Thank you for registering with ResearchVault. Use the following OTP to verify your email address:</p>
                
                <div class="otp-code">' . $otp . '</div>
                
                <div class="info-box">
                    <p style="margin: 0; color: #0c5460;">
                        <strong>⚠️ Important:</strong> This OTP is valid for <strong>10 minutes</strong>.
                        Do not share this code with anyone.
                    </p>
                </div>
                
                <p style="font-size: 16px; color: #333;">
                    Enter this code on the verification page to complete your registration.
                </p>
                
                <p style="font-size: 14px; color: #666;">
                    If you did not request this verification, please ignore this email.
                </p>
                
                <div class="footer">
                    <p style="margin: 0;">Luis Y. Ferrer Jr. Senior High School - ResearchVault System</p>
                    <p style="margin: 5px 0 0 0;">This is an automated message, please do not reply.</p>
                </div>
            </div>
        </body>
        </html>';
        
        $mail->Body = $htmlContent;
        
        // Plain text alternative
        $mail->AltBody = "ResearchVault - Email Verification\n\n" .
                         "Your verification code is: $otp\n\n" .
                         "This code is valid for 10 minutes.\n\n" .
                         "If you did not request this, please ignore this email.\n\n" .
                         "Luis Y. Ferrer Jr. Senior High School - ResearchVault System";
        
        // Send email
        return $mail->send();
        
    } catch (Exception $e) {
        // Log error and try fallback
        error_log("PHPMailer Error: " . $mail->ErrorInfo);
        return sendOTPFallback($email, $otp);
    }
}

// Fallback function using PHP's mail()
function sendOTPFallback($email, $otp) {
    $subject = "ResearchVault - Email Verification Code";
    
    $message = "
    ResearchVault - Email Verification
    ==================================
    
    Your verification code is: $otp
    
    This code is valid for 10 minutes.
    
    Enter this code on the verification page to complete your registration.
    
    If you did not request this verification, please ignore this email.
    
    ----------------------------------
    Luis Y. Ferrer Jr. Senior High School
    ResearchVault System
    This is an automated message, please do not reply.
    ";
    
    $headers = "From: ResearchVault <noreply@researchvault.com>\r\n";
    $headers .= "Reply-To: no-reply@researchvault.com\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    return mail($email, $subject, $message, $headers);
}

if ($_SERVER["REQUEST_METHOD"] === "POST" && !rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    $error = "⚠️ Your session token expired. Refresh and try again.";
} elseif ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Server-side rate limiting survives cookie/session resets.
    $signupIpLimit = rv_rate_limit_consume($conn, 'signup_ip', rv_client_ip(), 12, 3600);
    if (!$signupIpLimit['allowed']) {
        $error = "⚠️ Too many registration attempts. Please try again later.";
    }

    // Existing session limiter remains as a second layer.
    // Check rate limiting (5 attempts per hour)
    $current_time = time();
    $time_since_first_attempt = $current_time - $_SESSION['first_attempt_time'];
    
    if ($time_since_first_attempt > 3600) {
        // Reset after 1 hour
        $_SESSION['registration_attempts'] = 0;
        $_SESSION['first_attempt_time'] = $current_time;
    }
    
    if ($_SESSION['registration_attempts'] >= 5) {
        $error = "⚠️ Too many registration attempts. Please try again in 1 hour.";
        // Log this for admin review
        $log_message = date('Y-m-d H:i:s') . " - Rate limit exceeded from IP: " . $_SERVER['REMOTE_ADDR'] . 
                       " User Agent: " . $_SERVER['HTTP_USER_AGENT'] . "\n";
        @file_put_contents('logs/rate_limit.log', $log_message, FILE_APPEND);
    } else {
        $_SESSION['registration_attempts']++;
    }
    
    // Check if this is OTP verification step
    if (isset($_POST['verify_otp'])) {
        $email = trim($_POST['email'] ?? '');
        $otp_code = trim($_POST['otp_code'] ?? '');
        
        if (empty($email) || empty($otp_code)) {
            $error = "⚠️ Please enter the OTP code.";
        } else {
            $signupOtpLimit = rv_rate_limit_consume($conn, 'signup_otp', $email . '|' . rv_client_ip(), 5, 900);
            if (!$signupOtpLimit['allowed']) {
                $error = "⚠️ Too many verification attempts. Please try again later.";
            } else {
            // Verify OTP from database
            $otp_sql = "SELECT * FROM otp_verifications 
                       WHERE email = ? AND otp_code = ? AND is_verified = FALSE 
                       AND expires_at > NOW()";
            $otp_stmt = $conn->prepare($otp_sql);
            $otp_stmt->bind_param("ss", $email, $otp_code);
            $otp_stmt->execute();
            $otp_result = $otp_stmt->get_result();
            
            if ($otp_result->num_rows === 1) {
                $otp_data = $otp_result->fetch_assoc();
                
                // Mark OTP as verified
                $update_otp_sql = "UPDATE otp_verifications SET is_verified = TRUE WHERE id = ?";
                $update_stmt = $conn->prepare($update_otp_sql);
                $update_stmt->bind_param("i", $otp_data['id']);
                $update_stmt->execute();
                $update_stmt->close();
                
                // Now create the account using stored session data
                if (isset($_SESSION['signup_data'])) {
                    $signup_data = $_SESSION['signup_data'];
                    
                    // Verify registration code
                    $code_sql = "SELECT * FROM registration_codes 
                                WHERE code = ? AND is_active = TRUE 
                                AND (expires_at IS NULL OR expires_at > NOW())
                                AND used_count < max_uses";
                    $code_stmt = $conn->prepare($code_sql);
                    $code_stmt->bind_param("s", $signup_data['registration_code']);
                    $code_stmt->execute();
                    $code_result = $code_stmt->get_result();
                    
                    if ($code_result->num_rows === 0) {
                        $error = "⚠️ Invalid or expired registration code. Please contact your administrator.";
                        $code_stmt->close();
                        unset($_SESSION['signup_data']);
                    } else {
                        $valid_code = $code_result->fetch_assoc();
                        $code_id = $valid_code['id'];
                        $code_stmt->close();
                        
                        // Check if Email or LRN already exists
                        $check_registered_sql = "SELECT id FROM users WHERE lrn = ? OR email = ?";
                        $check_registered_stmt = $conn->prepare($check_registered_sql);
                        $check_registered_stmt->bind_param("ss", $signup_data['lrn'], $signup_data['email']);
                        $check_registered_stmt->execute();
                        $registered_result = $check_registered_stmt->get_result();

                        if ($registered_result->num_rows > 0) {
                            $error = "⚠️ This LRN or email is already registered. Please login instead.";
                            $check_registered_stmt->close();
                            unset($_SESSION['signup_data']);
                        } else {
                            $hashed_password = $signup_data['password_hash'];
                            
                            // Determine role value based on database structure
                            $check_role_sql = "SHOW COLUMNS FROM users WHERE Field = 'role'";
                            $role_result = $conn->query($check_role_sql);
                            
                            if ($role_result && $role_result->num_rows > 0) {
                                $role_column = $role_result->fetch_assoc();
                                $role_type = $role_column['Type'] ?? '';
                                
                                // Set appropriate role value
                                if (stripos($role_type, 'enum') !== false || stripos($role_type, 'varchar(1)') !== false) {
                                    $role_value = 's';
                                } elseif (stripos($role_type, 'varchar(3)') !== false) {
                                    $role_value = 'stu';
                                } else {
                                    $role_value = 'student';
                                }
                            } else {
                                // Default to 'student' if we can't determine the column type
                                $role_value = 'student';
                            }
                            
                            // Start transaction
                            $conn->begin_transaction();
                            
                            try {
                                // Insert user into database with separate name fields
                                $insert_sql = "INSERT INTO users (first_name, middle_name, last_name, email, lrn, password_hash, role, profile_pic, verified, terms_agreed_at) 
                                               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
                                $insert_stmt = $conn->prepare($insert_sql);
                                
                                if ($insert_stmt) {
                                    // Create a variable for verified status
                                     $verified_status = 0;
                                    $terms_agreed_at = date('Y-m-d H:i:s');
                                    
                                    $insert_stmt->bind_param("ssssssssis", 
                                        $signup_data['first_name'], 
                                        $signup_data['middle_name'], 
                                        $signup_data['last_name'], 
                                        $signup_data['email'], 
                                        $signup_data['lrn'], 
                                        $hashed_password,
                                        $role_value, 
                                        $signup_data['profile_pic'], 
                                        $verified_status,
                                        $terms_agreed_at
                                    );
                                    
                                    if ($insert_stmt->execute()) {
                                        $user_id = $insert_stmt->insert_id;
                                        
                                        // Update code usage count
                                        $update_code_sql = "UPDATE registration_codes 
                                                           SET used_count = used_count + 1 
                                                           WHERE id = ?";
                                        $update_stmt = $conn->prepare($update_code_sql);
                                        $update_stmt->bind_param("i", $code_id);
                                        $update_stmt->execute();
                                        $update_stmt->close();
                                        
                                        // Commit transaction
                                        $conn->commit();
                                        
                                        // Clear session data
                                        unset($_SESSION['signup_data']);
                                        
                                        // Reset rate limiting on successful registration
                                        $_SESSION['registration_attempts'] = 0;
                                        
                                        $success = "✅ Account created successfully! You can now login.";
                                        
                                    } else {
                                        throw new Exception("Database error: " . $insert_stmt->error);
                                    }
                                    $insert_stmt->close();
                                } else {
                                    throw new Exception("Database error: " . $conn->error);
                                }
                            } catch (Exception $e) {
                                // Rollback transaction on error
                                $conn->rollback();
                                $error = "❌ " . $e->getMessage();
                            }
                        }
                        $check_registered_stmt->close();
                    }
                } else {
                    $error = "⚠️ Session expired. Please start registration again.";
                }
            } else {
                $error = "⚠️ Invalid or expired OTP code. Please try again.";
            }
            $otp_stmt->close();
            }
        }
    }
    // Check if this is OTP resend request
    elseif (isset($_POST['resend_otp'])) {
        $email = trim($_POST['email'] ?? '');
        
        if (!empty($email)) {
            // Generate new OTP
            $new_otp = generateOTP();
            
            // Clear old OTPs for this email
            $clear_sql = "UPDATE otp_verifications SET is_verified = TRUE WHERE email = ? AND is_verified = FALSE";
            $clear_stmt = $conn->prepare($clear_sql);
            $clear_stmt->bind_param("s", $email);
            $clear_stmt->execute();
            $clear_stmt->close();
            
            // Insert new OTP
            $insert_otp_sql = "INSERT INTO otp_verifications (email, otp_code) VALUES (?, ?)";
            $insert_otp_stmt = $conn->prepare($insert_otp_sql);
            $insert_otp_stmt->bind_param("ss", $email, $new_otp);
            
            if ($insert_otp_stmt->execute()) {
                // Send email using PHPMailer
                if (sendOTPEmail($email, $new_otp)) {
                    $success = "✅ New OTP sent to your email! Check your inbox (and spam folder).";
                } else {
                    $error = "⚠️ Failed to send OTP email. Please try again or contact support.";
                }
            } else {
                $error = "⚠️ Failed to generate OTP. Please try again.";
            }
            $insert_otp_stmt->close();
        }
    }
    // This is initial registration form submission
    else {
        // Get and sanitize form data
        $first_name = trim($_POST['first_name'] ?? '');
        $middle_name = trim($_POST['middle_name'] ?? '');
        $last_name = trim($_POST['last_name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $lrn = trim($_POST['lrn'] ?? '');
        $password = $_POST['password'] ?? '';
        $confirm = $_POST['confirm'] ?? '';
        $registration_code = trim($_POST['registration_code'] ?? '');
        $agree_terms = isset($_POST['agree_terms']) && $_POST['agree_terms'] == '1';

        // Handle profile picture upload
        $profile_pic = 'default.png';
        if (!empty($_FILES['profile_pic']['name'])) {
            if ($_FILES['profile_pic']['error'] === UPLOAD_ERR_OK) {
                $file_name = $_FILES['profile_pic']['name'];
                $file_tmp = $_FILES['profile_pic']['tmp_name'];
                $file_size = $_FILES['profile_pic']['size'];
                $safe_ext = rv_safe_image_extension($file_tmp);
                
                if ($safe_ext !== null) {
                    if ($file_size <= 2097152) {
                        $file_name_new = uniqid('pp_', true) . "." . $safe_ext;
                        $upload_dir = "uploads/";
                        
                        if (!is_dir($upload_dir)) {
                            mkdir($upload_dir, 0755, true);
                        }
                        
                        if (move_uploaded_file($file_tmp, $upload_dir . $file_name_new)) {
                            $profile_pic = $file_name_new;
                        } else {
                            $error = "⚠️ Failed to upload profile picture. Please try again.";
                        }
                    } else {
                        $error = "⚠️ Profile picture must be less than 2MB.";
                    }
                } else {
                    $error = "⚠️ Profile picture must be JPG, PNG, or GIF.";
                }
            } else {
                $error = "⚠️ File upload error. Please try again.";
            }
        }

        // Validate inputs if no upload errors
        if (empty($error)) {
            // Validate registration code first
            if (empty($registration_code)) {
                $error = "⚠️ Registration code is required.";
            }
            // Validate first name
            elseif (empty($first_name)) {
                $error = "⚠️ Please enter your first name.";
            }
            // Validate last name
            elseif (empty($last_name)) {
                $error = "⚠️ Please enter your last name.";
            }
            // Validate email
            elseif (empty($email)) {
                $error = "⚠️ Email address is required.";
            }
            elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $error = "⚠️ Please enter a valid email address.";
            }
            // Validate LRN format (12 digits)
            elseif (empty($lrn)) {
                $error = "⚠️ LRN is required.";
            }
            elseif (!preg_match('/^\d{12}$/', $lrn)) {
                $error = "⚠️ Please enter a valid 12-digit LRN.";
            }
            // NEW: Check for all same digits (e.g., 111111111111, 000000000000)
            elseif (preg_match('/^(\d)\1{11}$/', $lrn)) {
                $error = "⚠️ Invalid LRN number. LRN cannot consist of all identical digits.";
                // Log suspicious attempt
                logSuspiciousLRN($lrn, "All identical digits");
            }
            // NEW: Check for suspicious patterns like 109999999999
            elseif (preg_match('/^10(\d)\1{9}$/', $lrn)) {
                $error = "⚠️ Invalid LRN number. This pattern appears to be fake or test data.";
                logSuspiciousLRN($lrn, "Pattern like 10xxxx");
            }
            // NEW: Check for 10+ consecutive same digits
            elseif (preg_match('/(\d)\1{9,}/', $lrn)) {
                $error = "⚠️ Invalid LRN number. Too many consecutive identical digits.";
                logSuspiciousLRN($lrn, "10+ consecutive same digits");
            }
            // NEW: Check for common invalid patterns
            elseif (isInvalidLRNPattern($lrn)) {
                $error = "⚠️ Invalid LRN number. Please enter a valid 12-digit LRN.";
                logSuspiciousLRN($lrn, "Invalid pattern detected");
            }
            // Validate password
            elseif (strlen($password) < 6) {
                $error = "⚠️ Password must be at least 6 characters long.";
            }
            elseif ($password !== $confirm) {
                $error = "⚠️ Passwords do not match.";
            }
            // Validate terms agreement
            elseif (!$agree_terms) {
                $error = "⚠️ You must agree to the Terms and Conditions to register.";
            }
        }

        // If no validation errors, check registration code
        if (empty($error)) {
            // Verify registration code
            $code_sql = "SELECT * FROM registration_codes 
                        WHERE code = ? AND is_active = TRUE 
                        AND (expires_at IS NULL OR expires_at > NOW())
                        AND used_count < max_uses";
            $code_stmt = $conn->prepare($code_sql);
            $code_stmt->bind_param("s", $registration_code);
            $code_stmt->execute();
            $code_result = $code_stmt->get_result();
            
            if ($code_result->num_rows === 0) {
                $error = "⚠️ Invalid or expired registration code. Please contact your administrator.";
                $code_stmt->close();
            } else {
                $valid_code = $code_result->fetch_assoc();
                $code_id = $valid_code['id'];
                $code_stmt->close();
                
                // Check if Email or LRN already exists
                $check_registered_sql = "SELECT id FROM users WHERE lrn = ? OR email = ?";
                $check_registered_stmt = $conn->prepare($check_registered_sql);
                $check_registered_stmt->bind_param("ss", $lrn, $email);
                $check_registered_stmt->execute();
                $registered_result = $check_registered_stmt->get_result();

                if ($registered_result->num_rows > 0) {
                    $error = "⚠️ This LRN or email is already registered. Please login instead.";
                    $check_registered_stmt->close();
                } else {
                    try {
                        $conn->begin_transaction();
                        $insert_sql = "INSERT INTO users (first_name, middle_name, last_name, email, lrn, password_hash, role, profile_pic, verified, terms_agreed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ? )";
                        $insert_stmt = $conn->prepare($insert_sql);
                        $password_hash = password_hash($password, PASSWORD_DEFAULT);
                        $terms_agreed_at = date('Y-m-d H:i:s');
                        $insert_stmt->bind_param("sssssssss", $first_name, $middle_name, $last_name, $email, $lrn, $password_hash, $role_value, $profile_pic, $terms_agreed_at);
                        $insert_stmt->execute();
                        $new_user_id = (int)$insert_stmt->insert_id;
                        $insert_stmt->close();

                        $update_code_stmt = $conn->prepare("UPDATE registration_codes SET used_count = used_count + 1 WHERE id = ?");
                        $update_code_stmt->bind_param("i", $code_id);
                        $update_code_stmt->execute();
                        $update_code_stmt->close();
                        $conn->commit();

                        $issued = rv_issue_verification_code($conn, $new_user_id);
                        if (!sendVerificationCode($email, $issued['code'])) {
                            $error = "⚠️ Account created, but the verification email could not be sent. Try logging in to request a new code.";
                        } else {
                            $_SESSION['pending_verification_user_id'] = $new_user_id;
                            $_SESSION['pending_verification_email'] = $email;
                            header('Location: verify-email.php');
                            exit();
                        }
                    } catch (Throwable $e) {
                        $conn->rollback();
                        error_log('Registration verification setup failed: ' . $e->getMessage());
                        $error = "⚠️ We could not complete registration. Please try again.";
                    }
                }
               
            }
        }
    }
}

// NEW: Function to log suspicious LRN attempts
function logSuspiciousLRN($lrn, $reason) {
    $log_message = date('Y-m-d H:i:s') . " - Suspicious LRN attempt: " . $lrn . 
                   " | Reason: " . $reason .
                   " | IP: " . $_SERVER['REMOTE_ADDR'] . 
                   " | User Agent: " . ($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown') . 
                   " | Referer: " . ($_SERVER['HTTP_REFERER'] ?? 'Unknown') . "\n";
    
    // Create logs directory if it doesn't exist
    if (!is_dir('logs')) {
        mkdir('logs', 0755, true);
    }
    
    @file_put_contents('logs/suspicious_lrn.log', $log_message, FILE_APPEND);
    
    // Also log to PHP error log for sysadmin monitoring
    error_log("Suspicious LRN detected: $lrn - $reason from IP: " . $_SERVER['REMOTE_ADDR']);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ResearchVault – Student Sign Up</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<style>
:root {
    --primary-purple: #8B5CF6;
    --deep-purple: #6D28D9;
    --vibrant-yellow: #FBBF24;
    --gold-yellow: #F59E0B;
    --electric-yellow: #FFD700;
    --dark-bg: #0F0F1F;
}

* {
    box-sizing: border-box;
}

body, html {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: 'Inter', sans-serif;
    background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a2e 50%, #16213e 100%);
    background-attachment: fixed;
    overflow-x: hidden;
    position: relative;
}

body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
        radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(251, 191, 36, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(107, 33, 168, 0.1) 0%, transparent 50%);
    z-index: -2;
}

.floating-particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
}

.particle {
    position: absolute;
    background: radial-gradient(circle, var(--vibrant-yellow) 0%, transparent 70%);
    border-radius: 50%;
    opacity: 0.3;
    animation: float-particle 20s infinite linear;
}

.particle:nth-child(2n) {
    background: radial-gradient(circle, var(--primary-purple) 0%, transparent 70%);
    animation-duration: 25s;
    animation-delay: -5s;
}

.particle:nth-child(3n) {
    background: radial-gradient(circle, var(--electric-yellow) 0%, transparent 70%);
    animation-duration: 30s;
    animation-delay: -10s;
}

@keyframes float-particle {
    0% {
        transform: translateY(100vh) translateX(0) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 0.3;
    }
    90% {
        opacity: 0.3;
    }
    100% {
        transform: translateY(-100px) translateX(100px) rotate(360deg);
        opacity: 0;
    }
}

.signup-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 1rem;
    position: relative;
    z-index: 1;
}

.glass-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(25px);
    border-radius: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: clamp(1.5rem, 4vw, 3rem);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 500px;
    width: 100%;
    box-shadow: 
        0 20px 40px rgba(139, 92, 246, 0.2),
        0 0 60px rgba(251, 191, 36, 0.1);
    position: relative;
    overflow: hidden;
}

.glass-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
        transparent, 
        var(--vibrant-yellow), 
        var(--primary-purple), 
        var(--vibrant-yellow), 
        transparent);
}

.glass-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
        0 30px 60px rgba(139, 92, 246, 0.4),
        0 0 80px rgba(251, 191, 36, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
    border-color: rgba(139, 92, 246, 0.6);
}

@media (max-width: 768px) {
    .glass-card {
        padding: 2rem 1.5rem;
        margin: 1rem;
        border-radius: 1.5rem;
    }
}

@media (max-width: 480px) {
    .glass-card {
        padding: 1.5rem 1.25rem;
        border-radius: 1.25rem;
    }
}

.logo-section {
    text-align: center;
    margin-bottom: 2rem;
}

.logo-images {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
}

.logo-images img {
    width: 4rem;
    height: 4rem;
    border-radius: 1rem;
    border: 2px solid rgba(251, 191, 36, 0.3);
    object-fit: cover;
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
    transition: all 0.3s ease;
}

.logo-images img:hover {
    transform: scale(1.05);
    border-color: var(--vibrant-yellow);
    box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
}

.main-heading {
    font-size: clamp(2rem, 5vw, 2.5rem);
    font-weight: 900;
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple), var(--electric-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: 'Orbitron', sans-serif;
    text-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
    letter-spacing: -0.5px;
    line-height: 1.1;
    margin-bottom: 0.5rem;
    position: relative;
}

.main-heading::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, 
        var(--vibrant-yellow), 
        var(--primary-purple), 
        var(--vibrant-yellow));
    border-radius: 2px;
}

.sub-heading {
    color: rgba(255, 255, 255, 0.8);
    font-size: clamp(0.9rem, 2vw, 1.1rem);
    font-weight: 500;
    margin-top: 0.5rem;
}

.school-notice {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(251, 191, 36, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.4);
    color: #E9D5FF;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    backdrop-filter: blur(10px);
    border-left: 4px solid var(--vibrant-yellow);
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.2);
    font-weight: 500;
}

.form-group {
    margin-bottom: 1.75rem;
    position: relative;
}

.form-input {
    width: 100%;
    padding: 1.25rem 1.5rem 1.25rem 3.5rem;
    border-radius: 1rem;
    border: 1px solid rgba(139, 92, 246, 0.3);
    outline: none;
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.08);
    color: white;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    box-sizing: border-box;
    font-weight: 500;
}

.form-input:focus {
    border-color: var(--vibrant-yellow);
    box-shadow: 
        0 0 0 3px rgba(251, 191, 36, 0.1),
        0 10px 30px rgba(139, 92, 246, 0.3);
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-2px);
}

.form-input::placeholder {
    color: rgba(255, 255, 255, 0.6);
    font-weight: 400;
}

@media (max-width: 768px) {
    .form-input {
        padding: 1rem 1.25rem 1rem 3rem;
        font-size: 16px;
        border-radius: 0.875rem;
    }
}

@media (max-width: 480px) {
    .form-input {
        padding: 0.875rem 1rem 0.875rem 2.75rem;
    }
}

.input-icon {
    position: absolute;
    left: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--vibrant-yellow);
    z-index: 2;
    font-size: 1.1rem;
}

@media (max-width: 768px) {
    .input-icon {
        left: 1rem;
        font-size: 1rem;
    }
}

.file-input {
    padding-left: 3.5rem;
    cursor: pointer;
}

.file-input::file-selector-button {
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.75rem;
    margin-right: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 600;
    font-family: 'Inter', sans-serif;
}

.file-input::file-selector-button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
}

.signup-button {
    width: 100%;
    padding: 1.25rem 2rem;
    font-weight: 700;
    font-size: 1.1rem;
    border-radius: 1rem;
    border: none;
    cursor: pointer;
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    color: white;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    box-shadow: 
        0 8px 25px rgba(139, 92, 246, 0.4),
        0 4px 15px rgba(251, 191, 36, 0.3);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    margin-top: 1rem;
    min-height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    position: relative;
    overflow: hidden;
    font-family: 'Inter', sans-serif;
}

.signup-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.2), 
        transparent);
    transition: left 0.6s ease;
}

.signup-button:hover::before {
    left: 100%;
}

.signup-button:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 
        0 15px 35px rgba(139, 92, 246, 0.6),
        0 8px 25px rgba(251, 191, 36, 0.4);
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
}

.signup-button:active {
    transform: translateY(0) scale(1);
}

.signup-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

@media (max-width: 768px) {
    .signup-button {
        padding: 1.125rem 1.5rem;
        min-height: 56px;
        font-size: 1.05rem;
        border-radius: 0.875rem;
    }
}

.login-link {
    text-align: center;
    margin-top: 2.5rem;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 500;
    font-size: 1rem;
}

.login-link a {
    color: var(--vibrant-yellow);
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    border-bottom: 1px solid transparent;
    padding-bottom: 1px;
}

.login-link a:hover {
    color: var(--electric-yellow);
    border-bottom-color: var(--electric-yellow);
}

.error-msg {
    background: linear-gradient(135deg, rgba(185, 28, 28, 0.15), rgba(139, 92, 246, 0.1));
    border: 1px solid rgba(185, 28, 28, 0.4);
    color: #FECACA;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    backdrop-filter: blur(10px);
    border-left: 4px solid #B91C1C;
    box-shadow: 0 4px 15px rgba(185, 28, 28, 0.2);
    font-weight: 500;
}

.success-msg {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(251, 191, 36, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.4);
    color: #E9D5FF;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    backdrop-filter: blur(10px);
    border-left: 4px solid var(--vibrant-yellow);
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.2);
    font-weight: 500;
}

.lrn-status {
    font-size: 0.875rem;
    margin-top: 0.5rem;
    margin-left: 1rem;
    font-weight: 500;
}

.lrn-valid {
    color: #10B981;
}

.lrn-invalid {
    color: #EF4444;
}

.lrn-suspicious {
    color: #F59E0B;
    font-weight: 600;
}

.password-strength {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    margin-left: 1rem;
    font-weight: 500;
}

.strength-weak { color: #EF4444; }
.strength-fair { color: #F59E0B; }
.strength-good { color: #10B981; }
.strength-strong { color: #059669; }

.file-info {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.875rem;
    margin-top: 0.5rem;
    margin-left: 1rem;
    font-weight: 500;
}

.loading-spinner {
    display: inline-block;
    width: 1.25rem;
    height: 1.25rem;
    border: 2px solid transparent;
    border-top: 2px solid currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

@supports(padding: max(0px)) {
    .signup-container {
        padding-left: max(1rem, env(safe-area-inset-left));
        padding-right: max(1rem, env(safe-area-inset-right));
        padding-top: max(1rem, env(safe-area-inset-top));
        padding-bottom: max(1rem, env(safe-area-inset-bottom));
    }
}

.form-input:focus-visible {
    outline: 2px solid var(--vibrant-yellow);
    outline-offset: 2px;
}

.signup-button:focus-visible {
    outline: 2px solid white;
    outline-offset: 2px;
}

.file-input:focus-visible {
    outline: 2px solid var(--vibrant-yellow);
    outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
    .glass-card,
    .form-input,
    .signup-button,
    .logo-images img {
        transition: none;
    }
    
    .floating-particles {
        display: none;
    }
    
    .loading-spinner {
        animation: none;
    }
}

@media (prefers-contrast: high) {
    .glass-card {
        border: 2px solid white;
        background: rgba(0, 0, 0, 0.9);
    }
    
    .form-input {
        border: 2px solid white;
        background: black;
    }
}

@media (max-height: 700px) and (orientation: landscape) {
    .signup-container {
        padding: 0.5rem;
    }
    
    .glass-card {
        padding: 1.5rem;
        margin: 0.5rem;
    }
    
    .logo-section {
        margin-bottom: 1.5rem;
    }
    
    .logo-images img {
        width: 3rem;
        height: 3rem;
    }
    
    .form-group {
        margin-bottom: 1rem;
    }
    
    .school-notice {
        margin-bottom: 1.5rem;
        padding: 1rem;
    }
}
/* Add terms checkbox styling */
.terms-checkbox {
    margin: 1.5rem 0;
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1rem;
    background: rgba(139, 92, 246, 0.1);
    border-radius: 1rem;
    border: 1px solid rgba(139, 92, 246, 0.3);
}

.terms-checkbox input[type="checkbox"] {
    margin-top: 0.25rem;
    width: 1.25rem;
    height: 1.25rem;
    accent-color: var(--vibrant-yellow);
    cursor: pointer;
}

.terms-checkbox label {
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.95rem;
    line-height: 1.4;
    cursor: pointer;
    flex: 1;
}

.terms-checkbox a {
    color: var(--vibrant-yellow);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: all 0.3s ease;
    font-weight: 600;
}

.terms-checkbox a:hover {
    color: var(--electric-yellow);
    border-bottom-color: var(--electric-yellow);
}

.terms-required {
    color: #EF4444;
    font-weight: 600;
}

.terms-summary {
    margin-top: 0.5rem;
    padding: 0.75rem;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 0.75rem;
    border-left: 3px solid var(--vibrant-yellow);
}

.terms-summary ul {
    list-style-type: none;
    padding-left: 0;
    margin: 0.5rem 0;
}

.terms-summary li {
    margin-bottom: 0.25rem;
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.7);
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
}

.terms-summary li:before {
    content: "•";
    color: var(--vibrant-yellow);
    font-weight: bold;
}

@media (max-width: 768px) {
    .terms-checkbox {
        margin: 1.25rem 0;
        padding: 0.875rem;
    }
    
    .terms-checkbox label {
        font-size: 0.9rem;
    }
    
    .terms-summary {
        padding: 0.625rem;
    }
}

@media (max-width: 480px) {
    .terms-checkbox {
        margin: 1rem 0;
        padding: 0.75rem;
    }
    
    .terms-checkbox label {
        font-size: 0.85rem;
    }
}
/* Add OTP-specific styles */
.otp-container {
    display: flex;
    gap: 10px;
    justify-content: center;
    margin: 20px 0;
}

.otp-input {
    width: 50px;
    height: 60px;
    text-align: center;
    font-size: 24px;
    font-weight: bold;
    border: 2px solid #8B5CF6;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    color: white;
    transition: all 0.3s ease;
}

.otp-input:focus {
    border-color: #FBBF24;
    box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
    background: rgba(255, 255, 255, 0.15);
    outline: none;
}

.resend-link {
    color: #FBBF24;
    cursor: pointer;
    text-decoration: underline;
    font-weight: 500;
    transition: all 0.3s ease;
}

.resend-link:hover {
    color: #FFD700;
}

.timer-text {
    color: #8B5CF6;
    font-weight: 600;
    margin-top: 10px;
}

.otp-email {
    color: #FBBF24;
    font-weight: 600;
    word-break: break-all;
}

.back-button {
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.4);
    color: white;
    padding: 10px 20px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
}

.back-button:hover {
    background: rgba(139, 92, 246, 0.4);
    border-color: #FBBF24;
}
</style>
</head>
<body>

<div class="floating-particles" id="particles-container"></div>

<div class="signup-container">
  <div class="glass-card">
    <div class="logo-section">
      <div class="logo-images">
        <img src="logo.png" alt="ResearchVault Logo" onerror="this.style.display='none'">
        <img src="logo3.jpg" alt="School Logo" onerror="this.style.display='none'">
      </div>
      <h1 class="main-heading">ResearchVault</h1>
      <p class="sub-heading">
        <?php echo $otp_sent ? 'Email Verification' : 'Student Registration'; ?>
      </p>
    </div>

    <div class="school-notice">
      <strong>🏫 Luis Y. Ferrer Jr. Senior High School</strong><br>
      <small>
        <?php echo $otp_sent ? 'Verify your email to complete registration' : 'Registration requires a code from administrator'; ?>
      </small>
    </div>

    <?php if (!empty($error)): ?>
      <div class="error-msg"><?php echo htmlspecialchars($error); ?></div>
    <?php endif; ?>

    <?php if (!empty($success)): ?>
      <div class="success-msg"><?php echo htmlspecialchars($success); ?></div>
    <?php endif; ?>

    <?php if ($otp_sent && isset($_SESSION['signup_data']['email'])): ?>
      <!-- OTP Verification Form -->
      <form action="signup.php" method="POST" id="otpForm">
        <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8'); ?>">
        <input type="hidden" name="email" value="<?php echo htmlspecialchars($_SESSION['signup_data']['email']); ?>">
        
        <div class="back-button" onclick="window.location.href='signup.php'">
          <i class="fas fa-arrow-left"></i> Back to Registration
        </div>
        
        <div class="school-notice">
          <p>We sent a 6-digit OTP to:</p>
          <p class="otp-email"><?php echo htmlspecialchars($_SESSION['signup_data']['email']); ?></p>
          <p><small>Check your spam folder if you don't see it in your inbox.</small></p>
        </div>
        
        <div class="form-group">
          <div class="otp-container" id="otpContainer">
            <input type="text" name="otp1" class="otp-input" maxlength="1" data-index="1" autocomplete="off">
            <input type="text" name="otp2" class="otp-input" maxlength="1" data-index="2" autocomplete="off">
            <input type="text" name="otp3" class="otp-input" maxlength="1" data-index="3" autocomplete="off">
            <input type="text" name="otp4" class="otp-input" maxlength="1" data-index="4" autocomplete="off">
            <input type="text" name="otp5" class="otp-input" maxlength="1" data-index="5" autocomplete="off">
            <input type="text" name="otp6" class="otp-input" maxlength="1" data-index="6" autocomplete="off">
          </div>
          <input type="hidden" name="otp_code" id="otpCode">
          
          <div class="text-center mt-4">
            <p class="timer-text" id="timer">10:00</p>
            <p>Didn't receive the code? 
              <span class="resend-link" id="resendLink" onclick="resendOTP()">Resend OTP</span>
            </p>
          </div>
        </div>
        
        <button type="submit" name="verify_otp" class="signup-button">
          <i class="fas fa-check-circle"></i> Verify & Create Account
        </button>
        
        <form action="signup.php" method="POST" style="display: none;" id="resendForm">
          <input type="hidden" name="email" value="<?php echo htmlspecialchars($_SESSION['signup_data']['email']); ?>">
          <input type="hidden" name="resend_otp" value="1">
        </form>
      </form>
      
    <?php else: ?>
      <!-- Original Registration Form -->
      <form action="signup.php" method="POST" enctype="multipart/form-data" id="signupForm">
        <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8'); ?>">
        <!-- Registration Code Field -->
        <div class="form-group">
          <i class="input-icon fas fa-key"></i>
          <input type="text" name="registration_code" placeholder="Registration Code *" 
                 class="form-input" value="<?php echo htmlspecialchars($_POST['registration_code'] ?? ''); ?>" 
                 required autocomplete="off">
          <p class="file-info">Enter the code provided by your administrator</p>
        </div>

        <!-- Name Fields -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="form-group">
            <i class="input-icon fas fa-user"></i>
            <input type="text" name="first_name" placeholder="First Name *" class="form-input" 
                   value="<?php echo htmlspecialchars($_POST['first_name'] ?? ''); ?>" required 
                   autocomplete="given-name">
          </div>

          <div class="form-group">
            <i class="input-icon fas fa-user"></i>
            <input type="text" name="middle_name" placeholder="Middle Name" class="form-input" 
                   value="<?php echo htmlspecialchars($_POST['middle_name'] ?? ''); ?>" 
                   autocomplete="additional-name">
          </div>

          <div class="form-group">
            <i class="input-icon fas fa-user"></i>
            <input type="text" name="last_name" placeholder="Last Name *" class="form-input" 
                   value="<?php echo htmlspecialchars($_POST['last_name'] ?? ''); ?>" required 
                   autocomplete="family-name">
          </div>
        </div>
        
        <div class="form-group">
          <i class="input-icon fas fa-envelope"></i>
          <input type="email" name="email" placeholder="Email Address *" class="form-input" 
                 value="<?php echo htmlspecialchars($_POST['email'] ?? ''); ?>" required 
                 autocomplete="email">
        </div>
        
        <div class="form-group">
          <i class="input-icon fas fa-graduation-cap"></i>
          <input type="text" name="lrn" id="lrn" placeholder="12-digit LRN *" class="form-input" 
                 pattern="\d{12}" title="Please enter exactly 12 digits" maxlength="12" 
                 value="<?php echo htmlspecialchars($_POST['lrn'] ?? ''); ?>" required 
                 autocomplete="off">
          <p id="lrn-status" class="lrn-status"></p>
        </div>

        <div class="form-group">
          <i class="input-icon fas fa-lock"></i>
          <input type="password" name="password" id="password" placeholder="Password (min. 6 characters) *" class="form-input" required minlength="6" autocomplete="new-password">
          <p id="password-strength" class="password-strength"></p>
        </div>

        <div class="form-group">
          <i class="input-icon fas fa-check-circle"></i>
          <input type="password" name="confirm" id="confirm" placeholder="Confirm Password *" class="form-input" required minlength="6" autocomplete="new-password">
          <p id="password-match" class="password-strength"></p>
        </div>

        <div class="form-group">
          <i class="input-icon fas fa-camera"></i>
          <input type="file" name="profile_pic" accept="image/*" class="form-input file-input">
          <p class="file-info">Optional: Upload your profile picture (max 2MB)</p>
        </div>

        <!-- Terms and Conditions Checkbox -->
        <div class="terms-checkbox">
          <input type="checkbox" name="agree_terms" id="agree_terms" value="1" required
                 <?php echo isset($_POST['agree_terms']) ? 'checked' : ''; ?>>
          <label for="agree_terms">
            I agree to the <a href="terms.php" target="_blank">Terms and Conditions</a> 
            <span class="terms-required">*</span>
            <div class="terms-summary">
              <small>By registering, you agree to:</small>
              <ul>
                <li>Maintain academic integrity and avoid plagiarism</li>
                <li>Protect your account credentials</li>
                <li>Follow school policies and guidelines</li>
                <li>Accept data storage and privacy terms</li>
                <li>Use the platform responsibly for academic purposes</li>
              </ul>
            </div>
          </label>
        </div>

        <button type="submit" class="signup-button" id="submitBtn">
          <span id="buttonText"><i class="fas fa-envelope"></i> Send Verification OTP</span>
          <span id="buttonSpinner" class="loading-spinner" style="display: none;"></span>
        </button>
      </form>
    <?php endif; ?>

    <div class="login-link">
      Already have an account? <a href="login.php">Login here</a> |
      Need a code? <a href="contact_admin.php">Contact Administrator</a>
    </div>
  </div>
</div>

<script>
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 12;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 80 + 40;
        const left = Math.random() * 100;
        const animationDelay = Math.random() * 20;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${animationDelay}s`;
        
        container.appendChild(particle);
    }
}

// Helper function to detect suspicious LRN patterns in JavaScript
function isSuspiciousLRN(lrn) {
    // All same digits
    if (/^(\d)\1{11}$/.test(lrn)) return true;
    
    // 10 or more consecutive same digits
    if (/(\d)\1{9,}/.test(lrn)) return true;
    
    // Patterns like 109999999999
    if (/^10(\d)\1{9}$/.test(lrn)) return true;
    
    // Only 1-2 unique digits in the entire number
    const uniqueDigits = new Set(lrn.split('')).size;
    if (uniqueDigits <= 2) {
        // Count digit frequencies
        const counts = {};
        for (let digit of lrn) {
            counts[digit] = (counts[digit] || 0) + 1;
        }
        const maxCount = Math.max(...Object.values(counts));
        if (maxCount >= 10) return true;
    }
    
    // Check against known fake patterns
    const fakePatterns = [
        '000000000000', '111111111111', '222222222222', '333333333333',
        '444444444444', '555555555555', '666666666666', '777777777777',
        '888888888888', '999999999999',
        '109999999999', '108888888888', '107777777777', '106666666666',
        '105555555555', '104444444444', '103333333333', '102222222222',
        '101111111111', '100000000000'
    ];
    
    if (fakePatterns.includes(lrn)) return true;
    
    // Check for sequential patterns
    const sequentialPatterns = [
        '012345678901', '123456789012', '234567890123', '345678901234',
        '456789012345', '567890123456', '678901234567', '789012345678',
        '890123456789', '901234567890',
        '098765432109', '987654321098', '876543210987', '765432109876',
        '654321098765', '543210987654', '432109876543', '321098765432',
        '210987654321', '109876543210'
    ];
    
    if (sequentialPatterns.includes(lrn)) return true;
    
    return false;
}

function isValidLRNFormat(lrn) {
    // Basic 12-digit check
    return /^\d{12}$/.test(lrn);
}

document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    
    <?php if ($otp_sent): ?>
    // OTP input handling
    const otpInputs = document.querySelectorAll('.otp-input');
    const otpCodeInput = document.getElementById('otpCode');
    
    otpInputs.forEach((input, index) => {
        // Focus on first input
        if (index === 0) {
            input.focus();
        }
        
        input.addEventListener('input', (e) => {
            const value = e.target.value;
            
            // If value is entered, move to next input
            if (value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
            
            // Update hidden OTP code
            updateOTPCode();
        });
        
        input.addEventListener('keydown', (e) => {
            // Handle backspace
            if (e.key === 'Backspace') {
                if (input.value === '' && index > 0) {
                    otpInputs[index - 1].focus();
                }
                // Clear current input on backspace
                setTimeout(() => updateOTPCode(), 0);
            }
        });
        
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pasteData = e.clipboardData.getData('text').trim();
            if (/^\d{6}$/.test(pasteData)) {
                for (let i = 0; i < 6; i++) {
                    if (otpInputs[i]) {
                        otpInputs[i].value = pasteData[i];
                    }
                }
                updateOTPCode();
                otpInputs[5].focus();
            }
        });
    });
    
    function updateOTPCode() {
        let otp = '';
        otpInputs.forEach(input => {
            otp += input.value;
        });
        otpCodeInput.value = otp;
    }
    
    // Start OTP timer
    startTimer(600); // 10 minutes
    
    <?php endif; ?>
});

// OTP Timer Function
function startTimer(duration) {
    let timer = duration;
    const timerElement = document.getElementById('timer');
    const resendLink = document.getElementById('resendLink');
    
    const interval = setInterval(function () {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (--timer < 0) {
            clearInterval(interval);
            timerElement.textContent = "OTP Expired";
            resendLink.style.display = 'inline';
        }
    }, 1000);
}

// Resend OTP Function
function resendOTP() {
    const resendLink = document.getElementById('resendLink');
    const timerElement = document.getElementById('timer');
    
    // Disable resend link temporarily
    resendLink.style.opacity = '0.5';
    resendLink.style.pointerEvents = 'none';
    resendLink.textContent = 'Sending...';
    
    // Submit the resend form
    document.getElementById('resendForm').submit();
    
    // Re-enable after 30 seconds
    setTimeout(() => {
        resendLink.style.opacity = '1';
        resendLink.style.pointerEvents = 'auto';
        resendLink.textContent = 'Resend OTP';
        timerElement.textContent = "Resend available";
    }, 30000);
}

// Enhanced LRN validation with pattern detection
document.getElementById('lrn')?.addEventListener('input', function(e) {
    this.value = this.value.replace(/\D/g, '').slice(0, 12);
    
    const status = document.getElementById('lrn-status');
    const lrn = this.value;
    
    if (lrn.length === 12) {
        // Check for suspicious patterns
        if (isSuspiciousLRN(lrn)) {
            status.textContent = '⚠️ This LRN looks suspicious. Please verify.';
            status.className = 'lrn-status lrn-suspicious';
            this.style.borderColor = '#F59E0B';
            this.style.boxShadow = '0 0 0 3px rgba(245, 158, 11, 0.1)';
        } else if (isValidLRNFormat(lrn)) {
            status.textContent = '✓ Valid LRN format';
            status.className = 'lrn-status lrn-valid';
            this.style.borderColor = '#10B981';
            this.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
        } else {
            status.textContent = '✓ Valid LRN format';
            status.className = 'lrn-status lrn-valid';
            this.style.borderColor = '#8B5CF6';
            this.style.boxShadow = 'none';
        }
    } else if (lrn.length > 0) {
        status.textContent = 'LRN must be exactly 12 digits';
        status.className = 'lrn-status lrn-invalid';
        this.style.borderColor = '#EF4444';
        this.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    } else {
        status.textContent = '';
        this.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        this.style.boxShadow = 'none';
    }
});

document.getElementById('password')?.addEventListener('input', function(e) {
    const password = this.value;
    const strength = document.getElementById('password-strength');
    
    if (password.length === 0) {
        strength.textContent = '';
        return;
    }
    
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    switch(score) {
        case 0:
        case 1:
            strength.textContent = '🔴 Weak password';
            strength.className = 'password-strength strength-weak';
            break;
        case 2:
            strength.textContent = '🟡 Fair password';
            strength.className = 'password-strength strength-fair';
            break;
        case 3:
            strength.textContent = '🟢 Good password';
            strength.className = 'password-strength strength-good';
            break;
        case 4:
        case 5:
            strength.textContent = '✅ Strong password';
            strength.className = 'password-strength strength-strong';
            break;
    }
});

document.getElementById('confirm')?.addEventListener('input', function(e) {
    const password = document.getElementById('password').value;
    const confirm = this.value;
    const match = document.getElementById('password-match');
    
    if (confirm.length === 0) {
        match.textContent = '';
        return;
    }
    
    if (password === confirm) {
        match.textContent = '✅ Passwords match';
        match.className = 'password-strength strength-strong';
    } else {
        match.textContent = '❌ Passwords do not match';
        match.className = 'password-strength strength-weak';
    }
});

document.getElementById('signupForm')?.addEventListener('submit', function(e) {
    const submitBtn = document.getElementById('submitBtn');
    const buttonText = document.getElementById('buttonText');
    const buttonSpinner = document.getElementById('buttonSpinner');
    
    submitBtn.disabled = true;
    buttonText.textContent = 'Sending OTP...';
    buttonSpinner.style.display = 'inline-block';
    
    // Check terms and conditions
    const termsCheckbox = document.getElementById('agree_terms');
    if (!termsCheckbox.checked) {
        alert('You must agree to the Terms and Conditions to register!');
        e.preventDefault();
        resetButtonState();
        termsCheckbox.focus();
        return;
    }
    
    const registrationCode = document.querySelector('input[name="registration_code"]');
    const first_name = document.querySelector('input[name="first_name"]');
    const last_name = document.querySelector('input[name="last_name"]');
    const lrn = document.getElementById('lrn');
    const password = document.getElementById('password');
    const confirm = document.getElementById('confirm');
    
    // Check registration code
    if (registrationCode.value.trim() === '') {
        alert('Registration code is required!');
        e.preventDefault();
        resetButtonState();
        return;
    }
    
    // Check first name
    if (first_name.value.trim() === '') {
        alert('First name is required!');
        e.preventDefault();
        resetButtonState();
        return;
    }
    
    // Check last name
    if (last_name.value.trim() === '') {
        alert('Last name is required!');
        e.preventDefault();
        resetButtonState();
        return;
    }
    
    // Check LRN
    if (!/^\d{12}$/.test(lrn.value)) {
        alert('Please enter a valid 12-digit LRN!');
        e.preventDefault();
        resetButtonState();
        return;
    }
    
    // Check if LRN is suspicious
    if (isSuspiciousLRN(lrn.value)) {
        if (!confirm('⚠️ This LRN looks suspicious. Are you sure this is your correct LRN?')) {
            e.preventDefault();
            resetButtonState();
            lrn.focus();
            return;
        }
    }
    
    // Check password
    if (password.value.length < 6) {
        alert('Password must be at least 6 characters long!');
        e.preventDefault();
        resetButtonState();
        return;
    }
    
    if (password.value !== confirm.value) {
        alert('Passwords do not match!');
        e.preventDefault();
        resetButtonState();
        return;
    }
});

function resetButtonState() {
    const submitBtn = document.getElementById('submitBtn');
    const buttonText = document.getElementById('buttonText');
    const buttonSpinner = document.getElementById('buttonSpinner');
    
    if (submitBtn) {
        submitBtn.disabled = false;
        buttonText.textContent = '🎓 Register with Code';
        buttonSpinner.style.display = 'none';
    }
}

window.addEventListener('pageshow', function(e) {
    if (e.persisted || (window.performance && window.performance.navigation.type === 2)) {
        resetButtonState();
    }
});

// OTP Form Validation
document.getElementById('otpForm')?.addEventListener('submit', function(e) {
    const otpCode = document.getElementById('otpCode').value;
    
    if (!/^\d{6}$/.test(otpCode)) {
        e.preventDefault();
        alert('Please enter a valid 6-digit OTP code.');
        return;
    }
});
</script>

</body>
</html>
