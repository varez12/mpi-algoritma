import React from 'react';
import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  RotateCcw,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { sfx } from '../lib/sound';

export default function BerandaPage({
  state,
  hasProgress,
  resetNotice,
  onDismissResetNotice,
  onRequestReset,
  onOpenModule,
  onOpenQuizMode,
  onOpenGuide,
}) {
  const completedCount = Object.values(state.completedModules || {}).filter(Boolean).length;
  const nextModuleObj = MODULES.find((m) => !state.completedModules?.[m.id]) || MODULES[0];

  return (
    <div>
      {/* Showcase Card Terpusat gaya M1 (Pilihan Kurator) — aman di atas lipatan 834x469 */}
      <section className="m1-showcase-card">
        <div className="m1-hero-orb" aria-hidden="true">
          <Blocks size={34} />
        </div>
        <span className="cover-kicker">Multimedia Pembelajaran Interaktif</span>
        <h1>Algoritma &amp; Pemrograman</h1>
        <div className="m1-tag-row">
          <span className="badge">SMP Kelas IX</span>
          <span className="badge cyan">Mode Visual + Python</span>
          <span className="badge ok">Interaktif · Tanpa Instalasi</span>
        </div>
        <p className="cover-tujuan">
          Belajar koding dari dunia game, dompet digital, hingga kode warna tanpa hafalan rumus:
          rasakan masalahnya, bedah blok visualnya, lalu perbaiki langsung di layar.
        </p>

        <div className="m1-cta-row">
          <button
            type="button"
            className="btn primary m1-cta-main"
            onClick={() => {
              sfx.click();
              onOpenModule(nextModuleObj.id);
            }}
          >
            <span>{completedCount > 0 && completedCount < MODULES.length ? `Lanjut Materi ${nextModuleObj.num}` : 'Mulai Belajar'}</span>
            <ArrowRight size={17} />
          </button>
          <button
            type="button"
            className="btn m1-cta-pill"
            onClick={() => {
              sfx.click();
              onOpenQuizMode('tantangan');
            }}
          >
            <Zap size={16} />
            <span>Tantangan Cepat</span>
          </button>
          <button
            type="button"
            className="btn m1-cta-pill"
            onClick={() => {
              sfx.click();
              onOpenGuide();
            }}
          >
            <HelpCircle size={16} />
            <span>Petunjuk</span>
          </button>
        </div>
      </section>

      {/* Toast konfirmasi setelah reset poin atau info ganti siswa bila ada progres */}
      {resetNotice && (
        <div className="reset-toast" role="status">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <CheckCircle2 size={18} color="#059669" aria-hidden="true" />
            <span>
              <strong>Poin &amp; progres berhasil direset (0 XP).</strong> Komputer siap digunakan
              siswa berikutnya.
            </span>
          </div>
          <button
            type="button"
            className="btn icon"
            style={{ width: '2.1rem', minHeight: '2.1rem' }}
            aria-label="Tutup pemberitahuan reset"
            onClick={() => {
              sfx.click();
              onDismissResetNotice?.();
            }}
          >
            <X size={15} />
          </button>
        </div>
      )}

      {!resetNotice && hasProgress && (
        <div className="shared-pc-bar">
          <div className="shared-pc-info">
            <Users size={17} color="#b45309" aria-hidden="true" style={{ flexShrink: 0 }} />
            <span>
              <strong>Dipakai bergantian di 1 komputer?</strong> Sesi sebelumnya masih tersimpan (
              <strong>{state.xp || 0} XP</strong> · {completedCount}/{MODULES.length} materi tuntas).
            </span>
          </div>
          <button
            type="button"
            className="btn btn-compact shared-pc-btn"
            onClick={() => {
              sfx.click();
              onRequestReset?.();
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Ganti Siswa (Reset Poin)</span>
          </button>
        </div>
      )}

      {/* Grid 3x2 genap untuk 6 modul + 1 banner Evaluasi Akhir penuh */}
      <section aria-label="Pilih topik materi">
        <div className="module-grid">
          {MODULES.map((m) => {
            const done = Boolean(state.completedModules?.[m.id]);
            const badgeTone = m.tone === 'emerald' ? 'ok' : m.tone === 'amber' ? 'warn' : m.tone === 'indigo' ? '' : m.tone;
            return (
              <article key={m.id} className={`mod-card tone-${m.tone} tone-hover`}>
                <div>
                  <div className="mod-head">
                    <span className={`badge ${badgeTone}`.trim()}>
                      Materi {m.num} · {m.badge}
                    </span>
                    {done && (
                      <span className="badge ok">
                        <CheckCircle2 size={13} />
                        <span>Selesai</span>
                      </span>
                    )}
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
                <button
                  type="button"
                  className="btn primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    sfx.click();
                    onOpenModule(m.id);
                  }}
                >
                  <span>Buka Materi {m.num}</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            );
          })}

          <article className="mod-card tone-violet tone-hover eval-banner-card">
            <div style={{ flex: '1 1 22rem', minWidth: 0 }}>
              <div className="mod-head">
                <span className="badge violet">Asesmen KKTP · Evaluasi Akhir</span>
                {state.evalSubmitted && (
                  <span className="badge ok">
                    <CheckCircle2 size={13} />
                    <span>Skor {state.evalScore}</span>
                  </span>
                )}
              </div>
              <h3>Evaluasi Akhir (55 Soal) &amp; Laporan PDF</h3>
              <p>
                Uji pemahaman lengkap lewat 20 Pilihan Ganda, 10 PG Kompleks, 10 Menjodohkan, 10
                Isian Singkat, dan 5 Uraian ber-rubrik siap cetak PDF.
              </p>
            </div>
            <button
              type="button"
              className="btn primary eval-banner-cta"
              onClick={() => {
                sfx.click();
                onOpenQuizMode('evaluasi');
              }}
            >
              <span>Buka Evaluasi Akhir</span>
              <ClipboardCheck size={15} />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
