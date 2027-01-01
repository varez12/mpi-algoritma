import React, { useEffect } from 'react';
import { BookOpen, Compass, Cpu, HelpCircle, Layers, Trophy, X } from 'lucide-react';
import { sfx } from '../lib/sound';

const GUIDE_ITEMS = [
  {
    Icon: Compass,
    title: '1. Materi 1–6 & Peta Konsep',
    text: 'Pilih topik di tab Materi: coba skenario masalahnya, bedah blok atau peta layar Scratch/Blockly, lalu uji langsung perbaikan kodenya.',
  },
  {
    Icon: Cpu,
    title: '2. Simulasi & Editor Blok Bebas',
    text: 'Di tab Simulasi, coba langsung simulator (Gim Kejar Bintang, If–Else, Gravitasi, Suhu, Konverter) atau ubah blok sendiri dan lihat terjemahan Python/JS.',
  },
  {
    Icon: Layers,
    title: '3. Kuis Cepat, Tantangan & Evaluasi',
    text: 'Di tab Kuis, uji pemahamanmu lewat Kuis Latihan (10 soal), Tantangan 60 detik / Sprint, atau Evaluasi Akhir 55 soal ber-KKTP.',
  },
  {
    Icon: Trophy,
    title: '4. Progres Otomatis & Reset Siswa',
    text: 'Poin XP, materi tuntas, posisi halaman terakhir, serta catatan tersimpan otomatis di browser perangkat ini. Jika 1 komputer dipakai beberapa siswa bergantian, klik Reset Poin di samping skor XP (pojok kanan atas) sebelum siswa baru mulai.',
  },
];

export default function PetunjukModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="mpi-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="petunjuk-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfx.click();
          onClose();
        }
      }}
    >
      <div className="mpi-modal-card">
        <div className="mpi-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div className="tb-logo" style={{ width: '2.2rem', height: '2.2rem' }} aria-hidden="true">
              <HelpCircle size={18} />
            </div>
            <div>
              <h3 id="petunjuk-title" style={{ margin: 0, fontSize: '1.08rem' }}>
                Petunjuk Penggunaan MPI
              </h3>
              <small style={{ color: 'var(--muted)' }}>
                Siap IFP 4K, Laptop, Tablet, HP &amp; Portal Web Interaktif
              </small>
            </div>
          </div>
          <button
            type="button"
            className="btn icon"
            aria-label="Tutup petunjuk penggunaan"
            onClick={() => {
              sfx.click();
              onClose();
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mpi-modal-grid">
          {GUIDE_ITEMS.map(({ Icon, title, text }) => (
            <div key={title} className="mpi-guide-item">
              <div className="mpi-guide-ico" aria-hidden="true">
                <Icon size={18} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  {title}
                </strong>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mpi-modal-foot">
          <span style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <BookOpen size={14} />
            <span>Tips IFP: gunakan tombol Layar Penuh di pojok kanan atas untuk tampilan papan tulis penuh.</span>
          </span>
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              sfx.click();
              onClose();
            }}
          >
            Mengerti, Mulai Belajar
          </button>
        </div>
      </div>
    </div>
  );
}
