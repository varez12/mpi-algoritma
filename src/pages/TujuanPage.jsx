import React, { useState } from 'react';
import {
  ArrowRight,
  Blocks,
  Calculator,
  Cpu,
  FlaskConical,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react';
import { PEMANTIK_ITEMS } from '../data/curriculum';
import { sfx } from '../lib/sound';
import { stopSpeech } from '../lib/tts';

const TUJUAN_CARDS = [
  {
    Icon: Blocks,
    color: '#4f46e5',
    bg: '#e8ecff',
    border: '#a5b4fc',
    tone: 'indigo',
    title: '1. Bikin Game Visual vs Logika Kode',
    desc: 'Kenali cara kerja blok puzzle anti-error, beda panggung animasi Scratch (Stage, Sprite, 9 blok) dengan Google Blockly yang menghasilkan kode Python.',
  },
  {
    Icon: Calculator,
    color: '#0891b2',
    bg: '#dff9fd',
    border: '#67e8f9',
    tone: 'cyan',
    title: '2. Keputusan App & Hitungan Cerdas',
    desc: 'Atur syarat otomatis If–Else (saldo QRIS, KKM) dan hindari jebakan urutan hitung saat menghitung rata-rata skor maupun sisa bagi tim (mod).',
  },
  {
    Icon: Layers,
    color: '#7c3aed',
    bg: '#efe9ff',
    border: '#c4b5fd',
    tone: 'violet',
    title: '3. Jurus Praktis Fungsi & Prosedur',
    desc: 'Bungkus perintah berulang menjadi Fungsi (menghasilkan angka seperti hitungDiskon) dan Prosedur (aksi seperti bunyikanNotif) agar kode rapi.',
  },
  {
    Icon: FlaskConical,
    color: '#059669',
    bg: '#dffaf0',
    border: '#6ee7b7',
    tone: 'emerald',
    title: '4. Fisika Game, Suhu & Kode Warna CPU',
    desc: 'Simulasikan pantulan gravitasi dan konversi sensor suhu °C→°F, lalu bongkar rahasia biner 0/1 & kode Heksadesimal pada komputer.',
  },
];

export default function TujuanPage({ onGoToMateri }) {
  const [revealedPemantik, setRevealedPemantik] = useState({});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <header className="m1-section-head">
        <span className="badge">
          <Target size={13} />
          <span>Peta Skill Bab Ini</span>
        </span>
        <h2>Skill Apa yang Bakal Kamu Kuasai?</h2>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem' }}>
          Empat kemampuan inti dari bikin animasi &amp; game blok sampai paham cara komputer berpikir dengan angka biner.
        </p>
        <div className="m1-accent-line" />
      </header>

      <section className="m1-tujuan-grid" aria-label="Empat tujuan pembelajaran utama">
        {TUJUAN_CARDS.map(({ Icon, color, bg, border, tone, title, desc }) => (
          <article key={title} className={`m1-tujuan-card tone-${tone} tone-hover`}>
            <div
              className="m1-tujuan-ico"
              style={{ background: bg, color, border: `1.5px solid ${border}` }}
              aria-hidden="true"
            >
              <Icon size={24} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.02rem' }}>{title}</h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                {desc}
              </p>
            </div>
          </article>
        ))}
      </section>

      <section className="card tone-amber">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
          <Lightbulb size={18} color="var(--warn)" />
          <h3 style={{ margin: 0, fontSize: '1rem' }}>Tebak Dulu Sebelum Mulai (Tap untuk Cek)</h3>
        </div>
        <div className="two-col">
          {PEMANTIK_ITEMS.map((item, idx) => {
            const isOpen = Boolean(revealedPemantik[idx]);
            return (
              <div
                key={idx}
                style={{
                  padding: '0.82rem',
                  borderRadius: '13px',
                  background: '#ffffff',
                  border: '1.5px solid #fcd34d',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.45rem' }}>
                  {idx + 1}. {item.q}
                </div>
                <button
                  type="button"
                  className="btn btn-compact"
                  onClick={() => {
                    sfx.click();
                    setRevealedPemantik((prev) => ({ ...prev, [idx]: !prev[idx] }));
                  }}
                >
                  <Cpu size={13} />
                  <span>{isOpen ? 'Tutup Jawaban' : 'Buka Ide Jitu'}</span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      marginTop: '0.48rem',
                      padding: '0.55rem 0.72rem',
                      borderRadius: '9px',
                      background: 'var(--ok-soft)',
                      border: '1.5px solid var(--ok-border)',
                      fontSize: '0.83rem',
                      color: '#065f46',
                      lineHeight: 1.48,
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          type="button"
          className="btn primary m1-cta-main"
          onClick={() => {
            sfx.click();
            stopSpeech();
            onGoToMateri();
          }}
        >
          <span>Lanjut ke Materi</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
