export function hasPhpBackend() {
  if (typeof document === 'undefined') return false;
  const meta = document.querySelector('meta[name="mpi-backend"]');
  return meta?.getAttribute('content') === 'php';
}

function getApiBase() {
  if (typeof document === 'undefined') return './api/';
  const meta = document.querySelector('meta[name="mpi-api-base"]');
  return meta?.getAttribute('content') || './api/';
}

async function parseJsonSafe(res) {
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) {
    throw new Error('Server tidak mengembalikan JSON (mode statis browser)');
  }
  const data = await res.json();
  if (!res.ok || data?.ok === false) {
    throw new Error(data?.error || `HTTP ${res.status}`);
  }
  return data;
}

export async function submitEvaluasiToServer(payload) {
  if (!hasPhpBackend()) {
    return { ok: false, offline: true };
  }
  try {
    const res = await fetch(`${getApiBase()}submit.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await parseJsonSafe(res);
  } catch (err) {
    return { ok: false, error: err.message || 'Gagal mengirim ke server' };
  }
}

export async function fetchTeacherRecap(pin, classFilter = '') {
  if (!hasPhpBackend()) {
    throw new Error('Backend PHP tidak aktif pada mode statis.');
  }
  const q = classFilter ? `?class=${encodeURIComponent(classFilter)}` : '';
  const res = await fetch(`${getApiBase()}rekap.php${q}`, {
    headers: { 'X-Teacher-Pin': pin },
  });
  return parseJsonSafe(res);
}

export async function gradeUraianOnServer(pin, { id, uraianScore, teacherNote }) {
  const res = await fetch(`${getApiBase()}rekap.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Teacher-Pin': pin,
    },
    body: JSON.stringify({
      action: 'grade_uraian',
      id,
      uraianScore,
      teacherNote,
    }),
  });
  return parseJsonSafe(res);
}

export async function deleteSubmissionOnServer(pin, id) {
  const res = await fetch(`${getApiBase()}rekap.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Teacher-Pin': pin,
    },
    body: JSON.stringify({ action: 'delete', id }),
  });
  return parseJsonSafe(res);
}

export async function changeTeacherPinOnServer(pin, newPin) {
  const res = await fetch(`${getApiBase()}rekap.php`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Teacher-Pin': pin,
    },
    body: JSON.stringify({ action: 'change_pin', newPin }),
  });
  return parseJsonSafe(res);
}

export async function downloadCsvFromServer(pin, classFilter = '') {
  const params = new URLSearchParams({ format: 'csv' });
  if (classFilter) params.set('class', classFilter);
  const res = await fetch(`${getApiBase()}rekap.php?${params.toString()}`, {
    headers: { 'X-Teacher-Pin': pin },
  });
  if (!res.ok) {
    throw new Error('Gagal mengunduh CSV (cek PIN guru)');
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'rekap_evaluasi_mpi.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
