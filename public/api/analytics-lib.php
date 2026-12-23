<?php
declare(strict_types=1);
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) { http_response_code(404); exit; }
const ANALYTICS_ORIGINS = ['https://amaanity.com', 'https://www.amaanity.com'];
const ANALYTICS_KEEP_MONTHS = 25;

/** Records live beside public_html, never inside it, so no web address can reach them. */
function analytics_directory(): ?string {
    $directory = dirname(rtrim((string)$_SERVER['DOCUMENT_ROOT'], '/')) . '/amaanity-analytics';
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) return null;
    return is_writable($directory) ? $directory : null;
}

function analytics_daily_salt(string $directory, string $day): ?string {
    $file = "$directory/salt-$day";
    $handle = @fopen($file, 'c+');
    if (!$handle) return null;
    flock($handle, LOCK_EX);
    $salt = stream_get_contents($handle);
    $fresh = $salt === '' || $salt === false;
    if ($fresh) { $salt = bin2hex(random_bytes(32)); fwrite($handle, $salt); fflush($handle); @chmod($file, 0600); }
    flock($handle, LOCK_UN);
    fclose($handle);
    if ($fresh) analytics_clean_up($directory, $day);
    return $salt;
}

/** Runs once a day: removes yesterday's keys and counters, and records past the retention period. */
function analytics_clean_up(string $directory, string $day): void {
    foreach (glob("$directory/salt-*") ?: [] as $file) if ($file !== "$directory/salt-$day") @unlink($file);
    foreach (glob("$directory/limit-*", GLOB_ONLYDIR) ?: [] as $folder) {
        if ($folder === "$directory/limit-$day") continue;
        foreach (glob("$folder/*") ?: [] as $file) @unlink($file);
        @rmdir($folder);
    }
    $oldest = gmdate('Y-m-d', strtotime('-' . ANALYTICS_KEEP_MONTHS . ' months'));
    foreach (glob("$directory/visits-*.jsonl") ?: [] as $file) if (substr(basename($file), 7, 10) < $oldest) @unlink($file);
}

function analytics_client_ip(): string {
    foreach (explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '')) as $candidate) {
        if (filter_var(trim($candidate), FILTER_VALIDATE_IP)) return trim($candidate);
    }
    return (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

function analytics_browser(string $agent): string {
    foreach (['Instagram' => 'Instagram', 'FBAN|FBAV' => 'Facebook', 'LinkedInApp' => 'LinkedIn', 'Edg' => 'Edge', 'OPR|Opera' => 'Opera', 'SamsungBrowser' => 'Samsung Internet', 'Firefox|FxiOS' => 'Firefox', 'Chrome|CriOS' => 'Chrome', 'Safari' => 'Safari'] as $pattern => $name) {
        if (preg_match("/$pattern/", $agent)) return $name;
    }
    return 'Other';
}

function analytics_system(string $agent): string {
    foreach (['iPhone|iPad' => 'iOS', 'Android' => 'Android', 'Windows' => 'Windows', 'Mac OS X' => 'macOS', 'CrOS' => 'ChromeOS', 'Linux' => 'Linux'] as $pattern => $name) {
        if (preg_match("/$pattern/", $agent)) return $name;
    }
    return 'Other';
}
