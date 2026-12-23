<?php
declare(strict_types=1);
// Visitor records for the /admin panel. Every request must carry a valid sign-in token from a studio admin.
require __DIR__ . '/analytics-lib.php';
const FIREBASE_PROJECT = 'juicy-arcade-9bpf3';
const ADMIN_ACCOUNTS = ['amaanityofficial@gmail.com', 'amaan@amaanity.com', 'hafizamaan18@gmail.com'];
const CERTIFICATES_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
function refuse(int $status, string $message): never {
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}
function decode_part(string $part): string { return (string)base64_decode(strtr($part, '-_', '+/')); }

function signing_certificates(string $directory): array {
    $cache = "$directory/google-certificates.json";
    if (is_file($cache) && filemtime($cache) > time() - 3600) {
        $saved = json_decode((string)file_get_contents($cache), true);
        if (is_array($saved) && $saved) return $saved;
    }
    $raw = @file_get_contents(CERTIFICATES_URL, false, stream_context_create(['http' => ['timeout' => 8]]));
    $certificates = is_string($raw) ? json_decode($raw, true) : null;
    if (!is_array($certificates) || !$certificates) return [];
    @file_put_contents($cache, json_encode($certificates), LOCK_EX);
    return $certificates;
}

/** Follows Google's published rules for verifying a Firebase ID token. */
function is_studio_admin(string $token, array $certificates): bool {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return false;
    $head = json_decode(decode_part($parts[0]), true);
    $claims = json_decode(decode_part($parts[1]), true);
    if (!is_array($head) || !is_array($claims) || ($head['alg'] ?? '') !== 'RS256') return false;
    $key = is_string($head['kid'] ?? null) ? ($certificates[$head['kid']] ?? null) : null;
    if (!is_string($key) || openssl_verify("$parts[0].$parts[1]", decode_part($parts[2]), $key, OPENSSL_ALGO_SHA256) !== 1) return false;
    $now = time();
    return ($claims['aud'] ?? '') === FIREBASE_PROJECT
        && ($claims['iss'] ?? '') === 'https://securetoken.google.com/' . FIREBASE_PROJECT
        && is_int($claims['exp'] ?? null) && $claims['exp'] > $now
        && is_int($claims['iat'] ?? null) && $claims['iat'] <= $now + 60
        && is_string($claims['sub'] ?? null) && $claims['sub'] !== ''
        && ($claims['email_verified'] ?? false) === true
        && in_array(strtolower((string)($claims['email'] ?? '')), ADMIN_ACCOUNTS, true);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); refuse(405, 'Open this from the admin panel.'); }
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ANALYTICS_ORIGINS, true)) refuse(403, 'Open this from the admin panel.');
$request = json_decode((string)file_get_contents('php://input', false, null, 0, 8000), true);
$token = is_array($request) && is_string($request['token'] ?? null) ? $request['token'] : '';
if ($token === '') refuse(401, 'Please sign in again.');
$directory = analytics_directory();
if ($directory === null) refuse(503, 'The visitor records folder is not available on the server.');
$certificates = signing_certificates($directory);
if (!$certificates) refuse(503, 'Sign-in could not be checked. Please try again shortly.');
if (!is_studio_admin($token, $certificates)) refuse(403, 'This account cannot view visitor records.');

$days = is_int($request['days'] ?? null) ? max(1, min(800, $request['days'])) : 31;
$first = gmdate('Y-m-d', time() - $days * 86400);
$files = glob("$directory/visits-*.jsonl") ?: [];
sort($files);
$since = $files ? substr(basename($files[0]), 7, 10) : null;
ini_set('zlib.output_compression', '1');
echo '{"ok":true,"now":' . time() . ',"since":' . json_encode($since) . ',"rows":[';
$separator = '';
foreach ($files as $file) {
    if (substr(basename($file), 7, 10) < $first) continue;
    $handle = @fopen($file, 'r');
    if (!$handle) continue;
    while (($line = fgets($handle)) !== false) {
        $line = trim($line);
        // A half-written line must not break the whole report.
        if ($line === '' || json_decode($line) === null) continue;
        echo $separator . $line;
        $separator = ',';
    }
    fclose($handle);
}
echo ']}';
