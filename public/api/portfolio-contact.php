<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Vary: Origin');
function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body);
    exit;
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ['https://portfolio.amaanity.com', 'http://portfolio.amaanity.com'], true)) {
    respond(403, ['ok' => false, 'error' => 'Please use the contact form on portfolio.amaanity.com.']);
}
header('Access-Control-Allow-Origin: ' . $origin);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, ['ok' => false, 'error' => 'Please use the contact form.']);
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    respond(415, ['ok' => false, 'error' => 'Unsupported submission format.']);
}
$raw = file_get_contents('php://input', false, null, 0, 12001);
if ($raw === false || strlen($raw) > 12000) respond(413, ['ok' => false, 'error' => 'Please shorten your message.']);
$data = json_decode($raw, true);
if (!is_array($data)) respond(400, ['ok' => false, 'error' => 'Invalid message.']);
$name = is_string($data['name'] ?? null) ? trim($data['name']) : '';
$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
$message = is_string($data['message'] ?? null) ? trim($data['message']) : '';
if (!empty($data['website'])) respond(422, ['ok' => false, 'error' => 'Please leave the website field empty.']);
if ($name === '' || strlen($name) > 150 || preg_match('/[\r\n]/', $name) ||
    strlen($email) > 254 || preg_match('/[\r\n]/', $email) || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    strlen($message) < 20 || strlen($message) > 8000) {
    respond(422, ['ok' => false, 'error' => 'Please check your name, email, and message (20–8,000 characters).']);
}
// Store only a per-IP hash and attempt timestamps, outside the public webroot.
$directory = sys_get_temp_dir() . '/amaanity-portfolio-contact-rate';
if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
    respond(503, ['ok' => false, 'error' => 'Sending is temporarily unavailable. Please try again shortly.']);
}
$key = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . __FILE__);
$lock = @fopen($directory . '/' . $key, 'c+');
if (!$lock || !flock($lock, LOCK_EX)) respond(503, ['ok' => false, 'error' => 'Please try again shortly.']);
$attempts = json_decode(stream_get_contents($lock) ?: '[]', true) ?: [];
$now = time();
$attempts = array_values(array_filter($attempts, fn($t) => is_int($t) && $t > $now - 3600));
if (count($attempts) >= 5 || ($attempts && $now - end($attempts) < 45)) {
    flock($lock, LOCK_UN); fclose($lock);
    respond(429, ['ok' => false, 'error' => 'Please wait before sending another message.']);
}
$attempts[] = $now;
rewind($lock); ftruncate($lock, 0); fwrite($lock, json_encode($attempts));
flock($lock, LOCK_UN); fclose($lock);
$headers = [
    'From' => 'Amaan Portfolio <amaan@amaanity.com>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
];
$body = "New personal portfolio enquiry\n\nName: " . $name . "\nEmail: " . $email . "\n\n" . $message . "\n\nSent from portfolio.amaanity.com. Reply to contact the sender.\n";
$sent = function_exists('mail') && @mail('amaan@amaanity.com', 'Portfolio enquiry — ' . $name, $body, $headers);
if (!$sent) respond(503, ['ok' => false, 'error' => 'Your message could not be sent. Please try again or email amaan@amaanity.com.']);
respond(200, ['ok' => true]);
