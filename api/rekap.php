<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$pdo = mpi_get_db();
$clientIp = mpi_client_ip();
mpi_enforce_pin_rate_limit($pdo, $clientIp);

$pin = trim((string)($_SERVER['HTTP_X_TEACHER_PIN'] ?? ''));
if ($pin === '' || !mpi_verify_teacher_pin($pin, $pdo)) {
    mpi_record_pin_failure($pdo, $clientIp);
    mpi_json_response(['ok' => false, 'error' => 'PIN Guru tidak valid'], 401);
}
mpi_clear_pin_failures($pdo, $clientIp);
$pinInfo = mpi_teacher_pin_info($pdo);

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function mpi_csv_safe(string $cell): string
{
    $clean = str_replace(["\r", "\n"], ' ', $cell);
    if ($clean !== '' && in_array($clean[0], ['=', '+', '-', '@', "\t"], true)) {
        return "'" . $clean;
    }
    return $clean;
}

if ($method === 'GET') {
    $classFilter = trim((string)($_GET['class'] ?? ''));
    $format = trim((string)($_GET['format'] ?? 'json'));

    if ($classFilter !== '' && $classFilter !== 'Semua') {
        $stmt = $pdo->prepare('SELECT * FROM submissions WHERE student_class = :cls ORDER BY id DESC');
        $stmt->execute([':cls' => $classFilter]);
    } else {
        $stmt = $pdo->query('SELECT * FROM submissions ORDER BY id DESC');
    }
    $rows = $stmt->fetchAll();

    if ($format === 'csv') {
        header('Content-Type: text/csv; charset=UTF-8');
        header('Content-Disposition: attachment; filename="rekap_evaluasi_mpi.csv"');
        echo "\xEF\xBB\xBF";
        $out = fopen('php://output', 'w');
        fputcsv($out, [
            'ID', 'Nama Siswa', 'Kelas', 'PG (20)', 'PGK (10)', 'Jodoh (10)',
            'Isian (10)', 'Skor Objektif', 'Skor Uraian', 'Nilai Akhir',
            'Kuis 1/10', 'Modul Tuntas', 'Blok Dijalankan', 'Catatan Guru', 'Waktu Kirim'
        ]);
        foreach ($rows as $r) {
            fputcsv($out, [
                $r['id'],
                mpi_csv_safe((string)$r['student_name']),
                mpi_csv_safe((string)$r['student_class']),
                $r['pg_ok'],
                $r['pgk_ok'],
                $r['match_ok'],
                $r['isian_ok'],
                $r['objective_score'],
                $r['uraian_score'] ?? '',
                $r['final_score'],
                $r['quiz_best'],
                $r['completed_modules'],
                $r['blocks_run'],
                mpi_csv_safe((string)$r['teacher_note']),
                $r['created_at'],
            ]);
        }
        fclose($out);
        exit;
    }

    $classes = $pdo->query('SELECT DISTINCT student_class FROM submissions ORDER BY student_class ASC')->fetchAll(PDO::FETCH_COLUMN);
    $formatted = array_map(static function (array $r): array {
        $answers = json_decode((string)$r['answers_json'], true);
        return [
            'id' => (int)$r['id'],
            'studentName' => $r['student_name'],
            'studentClass' => $r['student_class'],
            'pgOk' => (int)$r['pg_ok'],
            'pgkOk' => (int)$r['pgk_ok'],
            'matchOk' => (int)$r['match_ok'],
            'isianOk' => (int)$r['isian_ok'],
            'objectiveScore' => (int)$r['objective_score'],
            'uraianScore' => $r['uraian_score'] !== null ? (int)$r['uraian_score'] : null,
            'finalScore' => (int)$r['final_score'],
            'quizBest' => (int)$r['quiz_best'],
            'completedModules' => (int)$r['completed_modules'],
            'blocksRun' => (int)$r['blocks_run'],
            'uraianAnswers' => is_array($answers['uraian'] ?? null) ? $answers['uraian'] : [],
            'teacherNote' => (string)$r['teacher_note'],
            'createdAt' => $r['created_at'],
            'updatedAt' => $r['updated_at'],
        ];
    }, $rows);

    mpi_json_response([
        'ok' => true,
        'rows' => $formatted,
        'classes' => $classes,
        'usingDefaultPin' => $pinInfo['isDefault'],
        'pinSource' => $pinInfo['source'],
    ]);
}

if ($method === 'POST') {
    $data = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($data)) {
        mpi_json_response(['ok' => false, 'error' => 'Payload JSON tidak valid'], 400);
    }
    $action = (string)($data['action'] ?? '');

    if ($action === 'grade_uraian') {
        $id = (int)($data['id'] ?? 0);
        $uraian = max(0, min(100, (int)($data['uraianScore'] ?? 0)));
        $note = mb_substr(trim((string)($data['teacherNote'] ?? '')), 0, 300);

        $rowStmt = $pdo->prepare('SELECT objective_score FROM submissions WHERE id = :id');
        $rowStmt->execute([':id' => $id]);
        $row = $rowStmt->fetch();
        if (!$row) {
            mpi_json_response(['ok' => false, 'error' => 'Data siswa tidak ditemukan'], 404);
        }
        $final = (int)round(((int)$row['objective_score']) * 0.75 + $uraian * 0.25);
        $upd = $pdo->prepare(
            'UPDATE submissions SET uraian_score = :us, final_score = :fs, teacher_note = :tn, updated_at = :ua WHERE id = :id'
        );
        $upd->execute([
            ':us' => $uraian,
            ':fs' => $final,
            ':tn' => $note,
            ':ua' => gmdate('c'),
            ':id' => $id,
        ]);
        mpi_json_response(['ok' => true, 'uraianScore' => $uraian, 'finalScore' => $final]);
    }

    if ($action === 'change_pin') {
        if ($pinInfo['source'] === 'env') {
            mpi_json_response([
                'ok' => false,
                'error' => 'PIN dikunci melalui environment variable MPI_TEACHER_PIN_HASH.',
            ], 409);
        }
        $newPin = trim((string)($data['newPin'] ?? ''));
        if (mb_strlen($newPin) < 6 || mb_strlen($newPin) > 64) {
            mpi_json_response(['ok' => false, 'error' => 'PIN baru wajib minimal 6 karakter'], 422);
        }
        $hash = password_hash($newPin, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare(
            "INSERT INTO settings (key, value) VALUES ('teacher_pin_hash', :val)
             ON CONFLICT(key) DO UPDATE SET value = excluded.value"
        );
        $stmt->execute([':val' => $hash]);
        mpi_json_response(['ok' => true]);
    }

    if ($action === 'delete') {
        $id = (int)($data['id'] ?? 0);
        $del = $pdo->prepare('DELETE FROM submissions WHERE id = :id');
        $del->execute([':id' => $id]);
        mpi_json_response(['ok' => true]);
    }

    mpi_json_response(['ok' => false, 'error' => 'Aksi tidak dikenali'], 400);
}

mpi_json_response(['ok' => false, 'error' => 'Method Not Allowed'], 405);
