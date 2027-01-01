<?php
declare(strict_types=1);

$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$pathOnly = strtok($requestUri, '?') ?: '/';
$scriptName = str_replace('\\', '/', $_SERVER['SCRIPT_NAME'] ?? '/index.php');
$baseDir = rtrim(str_replace('\\', '/', dirname($scriptName)), '/');
$targetPrefix = ($baseDir === '' ? '' : $baseDir) . '/';

if ($pathOnly !== $targetPrefix && !str_ends_with($pathOnly, '.php') && !str_ends_with($pathOnly, '/')) {
    $qs = $_SERVER['QUERY_STRING'] ?? '';
    header('Location: ' . $targetPrefix . ($qs !== '' ? '?' . $qs : ''), true, 301);
    exit;
}

$distHtml = __DIR__ . '/dist/index.html';
if (!file_exists($distHtml)) {
    http_response_code(503);
    echo '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>MPI Belum Di-build</title></head><body style="font-family:sans-serif;padding:2rem;line-height:1.6;"><h2>Folder dist belum tersedia</h2><p>Jalankan perintah <code>npm install && npm run build</code> di folder proyek ini lalu muat ulang halaman localhost.</p></body></html>';
    exit;
}

$html = file_get_contents($distHtml);
$distBase = htmlspecialchars($targetPrefix . 'dist/', ENT_QUOTES, 'UTF-8');
$apiBase = htmlspecialchars($targetPrefix . 'api/', ENT_QUOTES, 'UTF-8');
$inject = "<head>\n  <base href=\"{$distBase}\" />\n  <meta name=\"mpi-backend\" content=\"php\" />\n  <meta name=\"mpi-api-base\" content=\"{$apiBase}\" />";
$html = preg_replace('/<head>/i', $inject, (string)$html, 1);
header('Content-Type: text/html; charset=UTF-8');
echo $html;
