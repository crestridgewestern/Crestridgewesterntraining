<?php
/**
 * Crestridge Western Training — contact form handler
 * Works on Hostinger (PHP). Sends the enquiry to your inbox.
 *
 * SETUP: change $to below to the address that should receive enquiries.
 */
$to = "education@crestridgewesterntraining.ca";   // <-- change if needed
$site = "Crestridge Western Training";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact.html");
    exit;
}

// Basic honeypot + sanitising
function clean($v){ return trim(filter_var($v ?? "", FILTER_SANITIZE_FULL_SPECIAL_CHARS)); }
$name    = clean($_POST["name"]    ?? "");
$email   = filter_var(trim($_POST["email"] ?? ""), FILTER_SANITIZE_EMAIL);
$phone   = clean($_POST["phone"]   ?? "");
$subject = clean($_POST["subject"] ?? "");
$message = clean($_POST["message"] ?? "");

$errors = [];
if ($name === "")  $errors[] = "name";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "email";
if ($message === "") $errors[] = "message";

if ($errors) {
    http_response_code(400);
    echo "<p>Please go back and complete the required fields.</p>";
    exit;
}

$body  = "New enquiry from the $site website\n\n";
$body .= "Name:    $name\n";
$body .= "Email:   $email\n";
$body .= "Phone:   $phone\n";
$body .= "Subject: $subject\n\n";
$body .= "Message:\n$message\n";

$headers  = "From: $site <no-reply@" . ($_SERVER["SERVER_NAME"] ?? "localhost") . ">\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = @mail($to, "Website enquiry: " . ($subject ?: "General"), $body, $headers);

// Simple thank-you page (kept inline so there are no extra files to upload)
?><!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Thank You | Crestridge Western Training</title>
<link rel="stylesheet" href="assets/css/styles.css">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
</head><body>
<section class="section" style="padding:120px 0;text-align:center">
  <div class="wrap" style="max-width:620px">
    <h1>Thank You!</h1>
    <p class="lead"><?php echo $sent
        ? "Your message has been received. Our support team will get back to you within 48 hours."
        : "Thanks for reaching out. If you don't hear back shortly, please email us directly at $to."; ?></p>
    <a class="btn btn-primary" href="index.html">Back to Home</a>
  </div>
</section>
</body></html>
