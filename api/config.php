<?php
declare(strict_types=1);

// Hash PIN Guru fallback ("guru1234"). Disarankan ubah lewat panel Rekap Guru atau MPI_TEACHER_PIN_HASH.
const MPI_DEFAULT_PIN_HASH = '$2y$10$BdDpBHqlUuM4RHFmXFdi/.eLmaWAIBN5hD29XhnXSMEDCQufB3EPO';

function mpi_json_response(array $payload, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function mpi_get_db(): PDO
{
    $dataDir = __DIR__ . '/data';
    if (!is_dir($dataDir)) {
        mkdir($dataDir, 0755, true);
    }

    $dbPath = $dataDir . '/mpi_evaluasi.sqlite';
    $pdo = new PDO('sqlite:' . $dbPath, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA journal_mode = WAL;');
    $pdo->exec('PRAGMA busy_timeout = 3000;');
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT NOT NULL,
            student_class TEXT NOT NULL,
            pg_ok INTEGER NOT NULL DEFAULT 0,
            pgk_ok INTEGER NOT NULL DEFAULT 0,
            match_ok INTEGER NOT NULL DEFAULT 0,
            isian_ok INTEGER NOT NULL DEFAULT 0,
            objective_score INTEGER NOT NULL DEFAULT 0,
            uraian_score INTEGER DEFAULT NULL,
            final_score INTEGER NOT NULL DEFAULT 0,
            quiz_best INTEGER NOT NULL DEFAULT 0,
            completed_modules INTEGER NOT NULL DEFAULT 0,
            blocks_run INTEGER NOT NULL DEFAULT 0,
            answers_json TEXT NOT NULL,
            teacher_note TEXT NOT NULL DEFAULT "",
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )'
    );
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        )'
    );
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS pin_attempts (
            ip TEXT NOT NULL,
            attempted_at INTEGER NOT NULL
        )'
    );
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_pin_attempts_ip ON pin_attempts (ip, attempted_at)');
    return $pdo;
}

function mpi_teacher_pin_info(?PDO $pdo = null): array
{
    $env = getenv('MPI_TEACHER_PIN_HASH');
    if (is_string($env) && $env !== '') {
        return ['hash' => $env, 'source' => 'env', 'isDefault' => false];
    }
    if ($pdo !== null) {
        $stmt = $pdo->prepare("SELECT value FROM settings WHERE key = 'teacher_pin_hash' LIMIT 1");
        $stmt->execute();
        $row = $stmt->fetch();
        if ($row && is_string($row['value']) && $row['value'] !== '') {
            return ['hash' => $row['value'], 'source' => 'db', 'isDefault' => false];
        }
    }
    return ['hash' => MPI_DEFAULT_PIN_HASH, 'source' => 'default', 'isDefault' => true];
}

function mpi_verify_teacher_pin(string $pin, ?PDO $pdo = null): bool
{
    $info = mpi_teacher_pin_info($pdo);
    return password_verify($pin, $info['hash']);
}

function mpi_client_ip(): string
{
    $ip = trim((string)($_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'));
    return $ip !== '' ? mb_substr($ip, 0, 64) : '127.0.0.1';
}

function mpi_enforce_pin_rate_limit(PDO $pdo, string $ip): void
{
    $cutoff = time() - 300;
    $del = $pdo->prepare('DELETE FROM pin_attempts WHERE attempted_at < :cutoff');
    $del->execute([':cutoff' => $cutoff]);

    $cntStmt = $pdo->prepare('SELECT COUNT(*) FROM pin_attempts WHERE ip = :ip AND attempted_at >= :cutoff');
    $cntStmt->execute([':ip' => $ip, ':cutoff' => $cutoff]);
    $count = (int)$cntStmt->fetchColumn();
    if ($count >= 5) {
        mpi_json_response([
            'ok' => false,
            'error' => 'Terlalu banyak percobaan PIN salah (5 kali). Tunggu 5 menit sebelum mencoba lagi.',
        ], 429);
    }
}

function mpi_record_pin_failure(PDO $pdo, string $ip): void
{
    $ins = $pdo->prepare('INSERT INTO pin_attempts (ip, attempted_at) VALUES (:ip, :ts)');
    $ins->execute([':ip' => $ip, ':ts' => time()]);
}

function mpi_clear_pin_failures(PDO $pdo, string $ip): void
{
    $clr = $pdo->prepare('DELETE FROM pin_attempts WHERE ip = :ip');
    $clr->execute([':ip' => $ip]);
}
