import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Lock,
  RefreshCw,
  Server,
  Trash2,
  X,
} from 'lucide-react';
import {
  deleteSubmissionOnServer,
  changeTeacherPinOnServer,
  downloadCsvFromServer,
  fetchTeacherRecap,
  gradeUraianOnServer,
  hasPhpBackend,
} from '../lib/api';
import { sfx } from '../lib/sound';

export default function TeacherRecapModal({ open, onClose }) {
  const [pin, setPin] = useState('');
  const [authedPin, setAuthedPin] = useState('');
  const [rows, setRows] = useState([]);
  const [classes, setClasses] = useState([]);
  const [classFilter, setClassFilter] = useState('Semua');
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [usingDefaultPin, setUsingDefaultPin] = useState(false);
  const [pinSource, setPinSource] = useState('default');
  const [pinFormOpen, setPinFormOpen] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [pinStatusMsg, setPinStatusMsg] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [uraianInput, setUraianInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const backendReady = hasPhpBackend();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const loadData = async (usePin, cls = classFilter) => {
    setLoading(true);
    setErrMsg('');
    try {
      const res = await fetchTeacherRecap(usePin, cls === 'Semua' ? '' : cls);
      setRows(res.rows || []);
      setClasses(res.classes || []);
      setUsingDefaultPin(Boolean(res.usingDefaultPin));
      setPinSource(res.pinSource || 'default');
      setAuthedPin(usePin);
    } catch (err) {
      setErrMsg(err.message || 'Gagal memuat data server');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!pin.trim()) return;
    sfx.click();
    loadData(pin.trim(), 'Semua');
  };

  const handleSaveUraian = async (rowId) => {
    setLoading(true);
    setErrMsg('');
    try {
      await gradeUraianOnServer(authedPin, {
        id: rowId,
        uraianScore: Number(uraianInput) || 0,
        teacherNote: noteInput,
      });
      sfx.ok();
      setEditingId(null);
      await loadData(authedPin, classFilter);
    } catch (err) {
      sfx.err();
      setErrMsg(err.message || 'Gagal menyimpan nilai uraian');
      setLoading(false);
    }
  };

  const handleDelete = async (rowId) => {
    if (!window.confirm('Hapus kiriman siswa ini dari rekap server?')) return;
    setLoading(true);
    try {
      await deleteSubmissionOnServer(authedPin, rowId);
      sfx.click();
      await loadData(authedPin, classFilter);
    } catch (err) {
      setErrMsg(err.message || 'Gagal menghapus data');
      setLoading(false);
    }
  };

  const handleChangePin = async (e) => {
    e.preventDefault();
    if (newPin.trim().length < 6) {
      setErrMsg('PIN baru minimal 6 karakter.');
      return;
    }
    setLoading(true);
    setErrMsg('');
    setPinStatusMsg('');
    try {
      const next = newPin.trim();
      await changeTeacherPinOnServer(authedPin, next);
      sfx.ok();
      setAuthedPin(next);
      setUsingDefaultPin(false);
      setPinSource('db');
      setNewPin('');
      setPinFormOpen(false);
      setPinStatusMsg('PIN Guru berhasil diperbarui dan aktif mulai sekarang.');
    } catch (err) {
      sfx.err();
      setErrMsg(err.message || 'Gagal mengganti PIN Guru');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="mpi-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rekap-guru-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfx.click();
          onClose();
        }
      }}
    >
      <div className="mpi-modal-card" style={{ width: 'min(100%, 62rem)' }}>
        <div className="mpi-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div className="tb-logo" style={{ width: '2.2rem', height: '2.2rem' }} aria-hidden="true">
              <Server size={18} />
            </div>
            <div>
              <h3 id="rekap-guru-title" style={{ margin: 0, fontSize: '1.08rem' }}>
                Rekap Nilai Guru (Server PHP + SQLite)
              </h3>
              <small style={{ color: 'var(--muted)' }}>
                Penilaian objektif diverifikasi server · Koreksi Uraian · Ekspor CSV
              </small>
            </div>
          </div>
          <button
            type="button"
            className="btn icon"
            aria-label="Tutup rekap guru"
            onClick={() => {
              sfx.click();
              onClose();
            }}
          >
            <X size={18} />
          </button>
        </div>

        {!backendReady ? (
          <div style={{ padding: '1rem', marginTop: '1rem', borderRadius: '14px', background: 'var(--warn-soft)', border: '1px solid #fde68a' }}>
            <strong>Mode Browser Lokal Aktif</strong>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', lineHeight: 1.55 }}>
              Aplikasi saat ini berjalan dari bundel statis tanpa PHP. Untuk mengaktifkan penyimpanan
              nilai kelas ke SQLite dan rekap guru, buka proyek melalui server PHP XAMPP (mis.{' '}
              <code>http://localhost/mpi-algoritma-bab7/</code> lewat <code>index.php</code>).
            </p>
          </div>
        ) : !authedPin ? (
          <form onSubmit={handleLogin} style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
              Masukkan PIN Guru untuk membuka daftar kiriman evaluasi siswa dan ekspor CSV kelas.
              Jika baru pertama kali memasang proyek ini di server lokal, lihat catatan konfigurasi awal di{' '}
              <code>api/config.php</code>.
            </div>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
              <input
                type="password"
                className="field-input"
                style={{ maxWidth: '260px' }}
                placeholder="PIN Guru..."
                value={pin}
                onChange={(e) => setPin(e.target.value)}
              />
              <button type="submit" className="btn primary" disabled={loading}>
                <Lock size={15} />
                <span>{loading ? 'Memeriksa...' : 'Buka Rekap Kelas'}</span>
              </button>
            </div>
            {errMsg && <span style={{ color: 'var(--err)', fontSize: '0.85rem', fontWeight: 600 }}>{errMsg}</span>}
          </form>
        ) : (
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <select
                  className="field-input"
                  style={{ width: '160px' }}
                  value={classFilter}
                  onChange={(e) => {
                    const nextCls = e.target.value;
                    setClassFilter(nextCls);
                    loadData(authedPin, nextCls);
                  }}
                >
                  <option value="Semua">Semua Kelas</option>
                  {classes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <button type="button" className="btn" onClick={() => loadData(authedPin, classFilter)} disabled={loading}>
                  <RefreshCw size={15} />
                  <span>Muat Ulang</span>
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {pinSource !== 'env' && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      sfx.click();
                      setPinFormOpen((v) => !v);
                    }}
                  >
                    <Lock size={14} />
                    <span>{pinFormOpen ? 'Tutup Ubah PIN' : 'Ubah PIN Guru'}</span>
                  </button>
                )}
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => downloadCsvFromServer(authedPin, classFilter === 'Semua' ? '' : classFilter)}
                >
                  <Download size={15} />
                  <span>Ekspor CSV</span>
                </button>
              </div>
            </div>

            {usingDefaultPin && (
              <div style={{ padding: '0.62rem 0.85rem', borderRadius: '10px', background: 'var(--warn-soft)', border: '1px solid #fde68a', fontSize: '0.82rem', color: '#92400e' }}>
                <strong>Saran Keamanan:</strong> Server masih memakai PIN standar awal. Klik{' '}
                <strong>Ubah PIN Guru</strong> di atas untuk mengganti dengan PIN khusus kelasmu.
              </div>
            )}

            {pinStatusMsg && (
              <div style={{ padding: '0.58rem 0.82rem', borderRadius: '10px', background: 'var(--ok-soft)', border: '1px solid #86efac', fontSize: '0.82rem', color: '#065f46', fontWeight: 600 }}>
                {pinStatusMsg}
              </div>
            )}

            {pinFormOpen && (
              <form
                onSubmit={handleChangePin}
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  padding: '0.72rem 0.85rem',
                  borderRadius: '12px',
                  background: 'var(--surface-muted)',
                  border: '1px solid var(--border)',
                }}
              >
                <input
                  type="password"
                  className="field-input"
                  style={{ maxWidth: '240px' }}
                  placeholder="PIN baru (min. 6 karakter)..."
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                />
                <button type="submit" className="btn primary" disabled={loading}>
                  Simpan PIN Baru
                </button>
              </form>
            )}

            {errMsg && <div style={{ color: 'var(--err)', fontSize: '0.85rem', fontWeight: 600 }}>{errMsg}</div>}

            {rows.length === 0 ? (
              <div style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--muted)', background: 'var(--surface-muted)', borderRadius: '12px' }}>
                Belum ada kiriman evaluasi yang tersimpan di server.
              </div>
            ) : (
              <div className="tbl-wrap">
                <table className="mpi-tbl">
                  <thead>
                    <tr>
                      <th>Nama Siswa</th>
                      <th>Kelas</th>
                      <th>Objektif</th>
                      <th>Uraian</th>
                      <th>Akhir</th>
                      <th>Rincian A–D</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <React.Fragment key={r.id}>
                        <tr>
                          <td><strong>{r.studentName}</strong></td>
                          <td className="mono">{r.studentClass}</td>
                          <td className="mono">{r.objectiveScore}</td>
                          <td className="mono">{r.uraianScore !== null ? r.uraianScore : '—'}</td>
                          <td>
                            <span className={`badge ${r.finalScore >= 75 ? 'ok' : 'warn'}`}>
                              {r.finalScore}
                            </span>
                          </td>
                          <td className="mono" style={{ fontSize: '0.78rem' }}>
                            PG {r.pgOk}/20 · PGK {r.pgkOk}/10 · Jdh {r.matchOk}/10 · Isi {r.isianOk}/10
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn"
                                onClick={() => {
                                  if (editingId === r.id) {
                                    setEditingId(null);
                                  } else {
                                    setEditingId(r.id);
                                    setUraianInput(r.uraianScore !== null ? String(r.uraianScore) : '80');
                                    setNoteInput(r.teacherNote || '');
                                  }
                                }}
                              >
                                <CheckCircle2 size={14} />
                                <span>{editingId === r.id ? 'Tutup' : 'Nilai Uraian'}</span>
                              </button>
                              <button
                                type="button"
                                className="btn icon"
                                aria-label={`Hapus data ${r.studentName}`}
                                onClick={() => handleDelete(r.id)}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                        {editingId === r.id && (
                          <tr>
                            <td colSpan={7} style={{ background: 'var(--surface-muted)' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <strong style={{ fontSize: '0.84rem' }}>Jawaban Uraian (Bagian E):</strong>
                                {[1, 2, 3, 4, 5].map((num) => (
                                  <div key={num} style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                                    <strong>No. {num}:</strong>{' '}
                                    {r.uraianAnswers?.[num] ? r.uraianAnswers[num] : <em>(kosong)</em>}
                                  </div>
                                ))}
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '0.35rem' }}>
                                  <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    className="field-input"
                                    style={{ width: '130px' }}
                                    placeholder="Skor 0–100"
                                    value={uraianInput}
                                    onChange={(e) => setUraianInput(e.target.value)}
                                  />
                                  <input
                                    type="text"
                                    className="field-input"
                                    style={{ flex: '1 1 200px' }}
                                    placeholder="Catatan guru (opsional)..."
                                    value={noteInput}
                                    onChange={(e) => setNoteInput(e.target.value)}
                                  />
                                  <button type="button" className="btn primary" onClick={() => handleSaveUraian(r.id)}>
                                    Simpan Nilai Akhir
                                  </button>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
