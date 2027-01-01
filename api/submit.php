<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    mpi_json_response(['ok' => false, 'error' => 'Method Not Allowed'], 405);
}

$raw = file_get_contents('php://input');
$data = json_decode((string)$raw, true);
if (!is_array($data)) {
    mpi_json_response(['ok' => false, 'error' => 'Payload JSON tidak valid'], 400);
}

$studentName = trim((string)($data['studentName'] ?? ''));
$studentClass = trim((string)($data['studentClass'] ?? 'IX'));
if ($studentName === '') {
    mpi_json_response(['ok' => false, 'error' => 'Nama siswa wajib diisi sebelum mengirim ke server kelas'], 422);
}

$studentName = mb_substr($studentName, 0, 80);
$studentClass = mb_substr($studentClass !== '' ? $studentClass : 'IX', 0, 24);
$answers = is_array($data['evalAnswers'] ?? null) ? $data['evalAnswers'] : [];

function mpi_normalize_isian(string $rawVal): string
{
    $val = mb_strtolower(trim($rawVal));
    if ($val === '') {
        return '';
    }
    $subscripts = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
    $val = str_replace($subscripts, '', $val);
    $val = (string)preg_replace('/\((biner|desimal|oktal|heksadesimal|basis\s*\d+)\)/u', '', $val);
    $val = (string)preg_replace('/\bbasis\s*\d+\b/u', '', $val);
    return trim((string)preg_replace('/\s+/u', ' ', $val));
}

$key = require __DIR__ . '/answer_key.php';

$pgOk = 0;
foreach ($key['pg'] as $id => $expected) {
    $picked = $answers['pg'][(string)$id] ?? $answers['pg'][$id] ?? null;
    if ($picked !== null && is_numeric($picked) && (int)$picked === (int)$expected) {
        $pgOk++;
    }
}

$pgkOk = 0;
foreach ($key['pgk'] as $id => $expected) {
    $rawPicked = $answers['pgk'][(string)$id] ?? $answers['pgk'][$id] ?? [];
    if (!is_array($rawPicked) || count($rawPicked) !== 2) {
        continue;
    }
    $picked = array_map('intval', $rawPicked);
    sort($picked);
    $exp = $expected;
    sort($exp);
    if ($picked === $exp) {
        $pgkOk++;
    }
}

$matchOk = 0;
foreach ($key['match'] as $id => $expected) {
    $picked = (string)($answers['match'][(string)$id] ?? $answers['match'][$id] ?? '');
    if ($picked === $expected) {
        $matchOk++;
    }
}

$isianOk = 0;
foreach ($key['isian'] as $id => $rule) {
    $rawVal = (string)($answers['isian'][(string)$id] ?? $answers['isian'][$id] ?? '');
    $norm = mpi_normalize_isian($rawVal);
    if ($norm === '') {
        continue;
    }
    $matched = false;
    foreach ($rule['accept'] as $acc) {
        if ($rule['exact']) {
            if ($norm === $acc) {
                $matched = true;
                break;
            }
        } else {
            if ($norm === $acc || str_contains($norm, $acc)) {
                $matched = true;
                break;
            }
        }
    }
    if ($matched) {
        $isianOk++;
    }
}

$score = (int)round(
    ($pgOk / count($key['pg'])) * 40 +
    ($pgkOk / count($key['pgk'])) * 25 +
    ($matchOk / count($key['match'])) * 15 +
    ($isianOk / count($key['isian'])) * 20
);

$quizBest = max(0, min(100, (int)($data['bestQuizScore'] ?? 0)));
$completedModules = max(0, min(6, (int)($data['completedModulesCount'] ?? 0)));
$blocksRun = max(0, (int)($data['blocksRunCount'] ?? 0));
$now = gmdate('c');
$answersJson = json_encode($answers, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?: '{}';

try {
    $pdo = mpi_get_db();

    // Mencegah duplikasi baris jika siswa menekan tombol Kirim dua kali berturut-turut dengan data identik
    $recentStmt = $pdo->prepare(
        'SELECT id, objective_score, created_at FROM submissions
         WHERE student_name = :name AND student_class = :cls AND answers_json = :ans
         ORDER BY id DESC LIMIT 1'
    );
    $recentStmt->execute([
        ':name' => $studentName,
        ':cls' => $studentClass,
        ':ans' => $answersJson,
    ]);
    $recent = $recentStmt->fetch();
    if ($recent) {
        $age = time() - (int)strtotime((string)$recent['created_at']);
        if ($age >= 0 && $age <= 30) {
            mpi_json_response([
                'ok' => true,
                'id' => (int)$recent['id'],
                'score' => (int)$recent['objective_score'],
                'breakdown' => [
                    'pgOk' => $pgOk,
                    'pgkOk' => $pgkOk,
                    'matchOk' => $matchOk,
                    'isianOk' => $isianOk,
                ],
                'savedAt' => $recent['created_at'],
                'deduplicated' => true,
            ]);
        }
    }

    $stmt = $pdo->prepare(
        'INSERT INTO submissions (
            student_name, student_class, pg_ok, pgk_ok, match_ok, isian_ok,
            objective_score, uraian_score, final_score, quiz_best,
            completed_modules, blocks_run, answers_json, teacher_note, created_at, updated_at
        ) VALUES (
            :name, :cls, :pg, :pgk, :m, :isi,
            :obj, NULL, :fin, :qb,
            :cm, :br, :ans, "", :ca, :ua
        )'
    );
    $stmt->execute([
        ':name' => $studentName,
        ':cls' => $studentClass,
        ':pg' => $pgOk,
        ':pgk' => $pgkOk,
        ':m' => $matchOk,
        ':isi' => $isianOk,
        ':obj' => $score,
        ':fin' => $score,
        ':qb' => $quizBest,
        ':cm' => $completedModules,
        ':br' => $blocksRun,
        ':ans' => $answersJson,
        ':ca' => $now,
        ':ua' => $now,
    ]);
    $newId = (int)$pdo->lastInsertId();
    mpi_json_response([
        'ok' => true,
        'id' => $newId,
        'score' => $score,
        'breakdown' => [
            'pgOk' => $pgOk,
            'pgkOk' => $pgkOk,
            'matchOk' => $matchOk,
            'isianOk' => $isianOk,
        ],
        'savedAt' => $now,
    ]);
} catch (Throwable $e) {
    mpi_json_response(['ok' => false, 'error' => 'Gagal menyimpan data ke SQLite'], 500);
}
