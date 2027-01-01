import React, { useEffect } from 'react';
import { CheckCircle2, RotateCcw, ShieldCheck, Users, X, Zap } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { sfx } from '../lib/sound';
import { hasStudentProgress } from '../lib/storage';

export default function ResetProgressModal({
  open,
  onClose,
  onConfirmReset,
  state,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const xp = state?.xp || 0;
  const streak = state?.streak || 0;
  const completedCount = Object.values(state?.completedModules || {}).filter(Boolean).length;
  const bestQuiz = state?.bestQuizScore || 0;
  const hasAny = hasStudentProgress(state);

  return (
    <div
      className="mpi-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfx.click();
          onClose();
        }
      }}
    >
      <div className="mpi-modal-card reset-modal-card">
        <div className="mpi-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div
              className="tb-logo"
              style={{
                width: '2.25rem',
                height: '2.25rem',
                background: 'linear-gradient(135deg, #e11d48 0%, #f97316 100%)',
              }}
              aria-hidden="true"
            >
              <Users size={18} />
            </div>
            <div>
              <h3 id="reset-modal-title" style={{ margin: 0, fontSize: '1.08rem' }}>
                Reset Poin &amp; Mulai Siswa Baru
              </h3>
              <small style={{ color: 'var(--muted)' }}>
                Cocok saat 1 komputer dipakai beberapa anak secara bergantian
              </small>
            </div>
          </div>
          <button
            type="button"
            className="btn icon"
            aria-label="Tutup dialog reset poin"
            onClick={() => {
              sfx.click();
              onClose();
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="reset-summary-box">
          <div className="reset-stat-chip">
            <Zap size={15} color="#4f46e5" aria-hidden="true" />
            <span>
              <strong>{xp} XP</strong>
              {streak > 0 ? ` · 🔥${streak}` : ''}
            </span>
          </div>
          <div className="reset-stat-chip">
            <CheckCircle2 size={15} color="#059669" aria-hidden="true" />
            <span>
              <strong>{completedCount} / {MODULES.length}</strong> Materi Selesai
            </span>
          </div>
          {(bestQuiz > 0 || state?.evalSubmitted) && (
            <div className="reset-stat-chip">
              <span>
                {state?.evalSubmitted
                  ? `Evaluasi: ${state.evalScore ?? 0}`
                  : `Skor Kuis Terbaik: ${bestQuiz}`}
              </span>
            </div>
          )}
        </div>

        <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text)' }}>
          {hasAny
            ? 'Menekan tombol reset akan mengembalikan XP menjadi 0, menghapus tanda materi tuntas, jawaban latihan/kuis, serta merapikan layar kembali ke Beranda untuk siswa berikutnya.'
            : 'Saat ini poin masih 0 XP (belum ada progres tersimpan). Menekan tombol reset akan membersihkan layar dan kembali ke Beranda awal.'}
        </p>

        <div className="reset-safe-note">
          <ShieldCheck size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
          <span>
            Aman untuk guru: nilai yang sudah dikirim ke <strong>Rekap Server Guru</strong> tidak
            terhapus oleh reset perangkat ini.
          </span>
        </div>

        <div className="mpi-modal-foot">
          <button
            type="button"
            className="btn"
            onClick={() => {
              sfx.click();
              onClose();
            }}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn reset-confirm-btn"
            onClick={() => {
              onConfirmReset?.();
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Ya, Reset Poin (Jadi 0 XP)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
