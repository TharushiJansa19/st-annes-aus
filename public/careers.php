<?php
// Receives the Careers "expression of interest" form and emails it.
// Runs on Hostinger (PHP hosting). Upload it to the same folder as index.html.
// IMPORTANT: $from should be a real mailbox on your own domain, or the email may be marked as spam.

$to   = 'info@stannesaustralia.com.au';
$from = 'info@stannesaustralia.com.au';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($ok, $error = null, $code = 200) {
    http_response_code($code);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'method', 405);
}

// Honeypot: real visitors never fill this in. Pretend success so bots move on.
if (!empty($_POST['company'])) {
    respond(true);
}

// Remove line breaks and control characters so nothing can be injected into email headers.
function clean($value, $max) {
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\r\n\t\x00-\x1F\x7F]+/', ' ', $value);
    return mb_substr(trim($value), 0, $max);
}

$name  = clean($_POST['fullName'] ?? '', 100);
$email = clean($_POST['email'] ?? '', 150);
$phone = clean($_POST['phone'] ?? '', 20);

if (mb_strlen($name) < 2) {
    respond(false, 'name', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'email', 422);
}
if (!preg_match('/^[0-9+()\- ]{6,20}$/', $phone)) {
    respond(false, 'phone', 422);
}

$subject = 'Expression of interest: ' . $name;
$body    = "New expression of interest from the website\n\n"
         . "Full name: $name\n"
         . "Email: $email\n"
         . "Contact number: $phone\n";

$headers  = "From: St Anne's Australia <$from>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);

if (!$sent) {
    respond(false, 'send', 500);
}
respond(true);
