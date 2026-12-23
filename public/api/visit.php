<?php
declare(strict_types=1);
// Cookie-free visit counter. IP addresses are used in memory only and are never stored.
require __DIR__ . '/analytics-lib.php';
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function finish(int $status = 204): never { http_response_code($status); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); finish(405); }
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ANALYTICS_ORIGINS, true)) finish(403);
// Respect browser privacy signals and leave out obvious automated traffic.
if (($_SERVER['HTTP_SEC_GPC'] ?? '') === '1' || ($_SERVER['HTTP_DNT'] ?? '') === '1') finish();
$agent = substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 400);
if ($agent === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|monitor|curl|wget|python|scrapy/i', $agent)) finish();
$raw = file_get_contents('php://input', false, null, 0, 2001);
if ($raw === false || strlen($raw) > 2000) finish(413);
$in = json_decode($raw, true);
if (!is_array($in)) finish(400);
$text = fn(string $key, string $pattern): ?string => is_string($in[$key] ?? null) && preg_match($pattern, $in[$key]) ? $in[$key] : null;
$event = $text('e', '/^(?:view|time|brief_open|brief_sent|whatsapp|email|phone|social|video)$/D');
$path = $text('p', '#^/[A-Za-z0-9/_\-]{0,160}$#D');
if ($event === null || $path === null) finish(400);

$directory = analytics_directory();
if ($directory === null) finish(503);
$now = time();
$day = gmdate('Y-m-d', $now);
$salt = analytics_daily_salt($directory, $day);
if ($salt === null) finish(503);
// The key changes every day and the old one is destroyed, so a visitor cannot be followed or identified later.
$visitor = substr(hash_hmac('sha256', analytics_client_ip() . '|' . $agent, $salt), 0, 12);

// Limit each visitor and each day so the counter cannot be used to fill the disk.
$counter = "$directory/limit-$day/$visitor";
if (!is_dir(dirname($counter))) @mkdir(dirname($counter), 0700, true);
if ((@filesize($counter) ?: 0) >= 400) finish(429);
@file_put_contents($counter, '.', FILE_APPEND | LOCK_EX);
$file = "$directory/visits-$day.jsonl";
if ((@filesize($file) ?: 0) > 5_000_000) finish(429);

$row = array_filter([
    't' => $now,
    'v' => $visitor,
    'e' => $event,
    'p' => $path,
    'r' => $text('r', '/^[a-z0-9.\-]{3,100}$/D'),
    's' => $text('s', '/^[A-Za-z0-9 ._\-]{1,60}$/D'),
    'c' => $text('c', '/^[A-Za-z0-9 ._\-]{1,60}$/D'),
    'z' => $text('z', '#^[A-Za-z_+\-0-9]+(?:/[A-Za-z_+\-0-9]+){0,2}$#D'),
    'd' => $text('d', '/^(?:phone|tablet|computer)$/D'),
    'b' => analytics_browser($agent),
    'o' => analytics_system($agent),
    'n' => is_int($in['n'] ?? null) ? max(0, min(3600, $in['n'])) : null,
], fn($value) => $value !== null);
if (@file_put_contents($file, json_encode($row, JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX) === false) finish(503);
finish();
