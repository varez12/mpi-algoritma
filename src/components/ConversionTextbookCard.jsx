import React, { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, BookOpen, Calculator, Grid3x3 } from 'lucide-react';
import { NUMBER_SYSTEMS } from '../data/curriculum';
import { sfx } from '../lib/sound';

const HEX_DIGITS = [
  { dec: 10, hex: 'A' },
  { dec: 11, hex: 'B' },
  { dec: 12, hex: 'C' },
  { dec: 13, hex: 'D' },
  { dec: 14, hex: 'E' },
  { dec: 15, hex: 'F' },
];

const TO_BASE_EXAMPLES = [
  {
    id: '13-bin',
    chip: '13₁₀ → Biner (÷2)',
    title: 'Contoh Dasar: Mengubah Desimal 13 menjadi Biner (Dipakai di Kode Blok di Bawah)',
    targetBase: 2,
    result: '1101₂',
    note: 'Perhatikan urutan hasil bagi bulat (6 → 3 → 1 → 0) dan sisa (1, 0, 1, 1): keempat baris inilah yang persis dijalankan blok perulangan while di bawah!',
    rows: [
      { op: '13 ÷ 2', q: '6', rem: '1', remNote: 'putaran 1 → bit satuan paling kanan' },
      { op: '6 ÷ 2', q: '3', rem: '0', remNote: 'putaran 2 → tempel di depan ("01")' },
      { op: '3 ÷ 2', q: '1', rem: '1', remNote: 'putaran 3 → tempel di depan ("101")' },
      { op: '1 ÷ 2', q: '0', rem: '1', remNote: 'putaran 4 → tempel di depan ("1101"), loop berhenti!' },
    ],
  },
  {
    id: '45-bin',
    chip: '45₁₀ → Biner (÷2)',
    title: 'Contoh 2: Mengubah Desimal 45 menjadi Biner (Basis 2)',
    targetBase: 2,
    result: '101101₂',
    note: 'Setiap langkah dibagi 2 lalu diambil sisa 0 atau 1. Urutan digit terakhir (1 paling bawah) menempati posisi bobot terbesar di kiri.',
    rows: [
      { op: '45 ÷ 2', q: '22', rem: '1', remNote: 'digit ke-6 (paling kanan)' },
      { op: '22 ÷ 2', q: '11', rem: '0', remNote: '' },
      { op: '11 ÷ 2', q: '5', rem: '1', remNote: '' },
      { op: '5 ÷ 2', q: '2', rem: '1', remNote: '' },
      { op: '2 ÷ 2', q: '1', rem: '0', remNote: '' },
      { op: '1 ÷ 2', q: '0', rem: '1', remNote: 'digit ke-1 (paling kiri)' },
    ],
  },
  {
    id: '83-oct',
    chip: '83₁₀ → Oktal (÷8)',
    title: 'Contoh 3: Mengubah Desimal 83 menjadi Oktal (Basis 8)',
    targetBase: 8,
    result: '123₈',
    note: 'Oktal menggunakan pembagi 8 dan hanya mengenal digit 0–7. Berhenti begitu hasil bagi bulat mencapai 0.',
    rows: [
      { op: '83 ÷ 8', q: '10', rem: '3', remNote: 'satuan (8⁰)' },
      { op: '10 ÷ 8', q: '1', rem: '2', remNote: 'puluhan basis 8 (8¹)' },
      { op: '1 ÷ 8', q: '0', rem: '1', remNote: 'ratusan basis 8 (8²)' },
    ],
  },
  {
    id: '45-hex',
    chip: '45₁₀ → Heksa (÷16)',
    title: 'Contoh 4: Mengubah Desimal 45 menjadi Heksadesimal (Basis 16)',
    targetBase: 16,
    result: '2D₁₆',
    note: 'Jika sisa pembagian 10–15, ubah memakai huruf heksadesimal (10=A, 11=B, 12=C, 13=D, 14=E, 15=F). Pada 45 ÷ 16 sisanya 13 → ditulis D.',
    rows: [
      { op: '45 ÷ 16', q: '2', rem: '13 → D', remNote: '13 diubah ke huruf D' },
      { op: '2 ÷ 16', q: '0', rem: '2', remNote: 'digit paling kiri' },
    ],
  },
  {
    id: '25-hex',
    chip: '25₁₀ → Biner & Heksa',
    title: 'Contoh 5: Desimal 25 ke Heksadesimal (Basis 16)',
    targetBase: 16,
    result: '19₁₆ (dan 11001₂)',
    note: 'Untuk 25 ke biner: 25÷2=12 s1, 12÷2=6 s0, 6÷2=3 s0, 3÷2=1 s1, 1÷2=0 s1 → 11001₂. Ke heksa cukup bagi 16 seperti tabel di bawah.',
    rows: [
      { op: '25 ÷ 16', q: '1', rem: '9', remNote: 'sisa 9 tetap angka 9' },
      { op: '1 ÷ 16', q: '0', rem: '1', remNote: 'digit paling kiri' },
    ],
  },
];

const TO_DEC_EXAMPLES = [
  {
    id: '11011-bin',
    chip: '11011₂ → Desimal',
    title: 'Contoh 1: Biner 11011₂ menjadi Desimal',
    base: 2,
    source: '11011₂',
    result: '27₁₀',
    terms: [
      { digit: '1', exp: 4, pow: '2⁴', powExpand: '2×2×2×2 = 16', weight: '16', calc: '1 × 16 = 16' },
      { digit: '1', exp: 3, pow: '2³', powExpand: '2×2×2 = 8', weight: '8', calc: '1 × 8 = 8' },
      { digit: '0', exp: 2, pow: '2²', powExpand: '2×2 = 4', weight: '4', calc: '0 × 4 = 0' },
      { digit: '1', exp: 1, pow: '2¹', powExpand: '2¹ = 2', weight: '2', calc: '1 × 2 = 2' },
      { digit: '1', exp: 0, pow: '2⁰', powExpand: 'selalu 1', weight: '1', calc: '1 × 1 = 1' },
    ],
    sumLine: '16 + 8 + 0 + 2 + 1 = 27₁₀',
    note: 'Karena 11011₂ terdiri dari 5 digit, penomoran dari kanan ke kiri (mulai 0) menghasilkan urutan 0, 1, 2, 3, 4 — itulah asalnya pangkat 2⁰ s.d. 2⁴.',
  },
  {
    id: '123-oct',
    chip: '123₈ → Desimal',
    title: 'Contoh 2: Oktal 123₈ menjadi Desimal',
    base: 8,
    source: '123₈',
    result: '83₁₀',
    terms: [
      { digit: '1', exp: 2, pow: '8²', powExpand: '8×8 = 64', weight: '64', calc: '1 × 64 = 64' },
      { digit: '2', exp: 1, pow: '8¹', powExpand: '8¹ = 8', weight: '8', calc: '2 × 8 = 16' },
      { digit: '3', exp: 0, pow: '8⁰', powExpand: 'selalu 1', weight: '1', calc: '3 × 1 = 3' },
    ],
    sumLine: '64 + 16 + 3 = 83₁₀',
    note: '123₈ punya 3 digit, sehingga urutannya dari kanan (0) adalah 0, 1, 2 → bobotnya 8⁰ (=1), 8¹ (=8), dan 8² (=64).',
  },
  {
    id: '1F-hex',
    chip: '1F₁₆ → Desimal',
    title: 'Contoh 3: Heksadesimal 1F₁₆ menjadi Desimal',
    base: 16,
    source: '1F₁₆',
    result: '31₁₀',
    terms: [
      { digit: '1', exp: 1, pow: '16¹', powExpand: '16¹ = 16', weight: '16', calc: '1 × 16 = 16' },
      { digit: 'F (15)', exp: 0, pow: '16⁰', powExpand: 'selalu 1', weight: '1', calc: '15 × 1 = 15' },
    ],
    sumLine: '16 + 15 = 31₁₀',
    note: '2 digit saja berarti hanya ada urutan ke-0 di kanan (16⁰ = 1) dan urutan ke-1 di kiri (16¹ = 16). Ubah F ke 15 dulu lalu kalikan bobotnya.',
  },
  {
    id: '2D-hex',
    chip: '2D₁₆ → Desimal',
    title: 'Contoh 4: Heksadesimal 2D₁₆ menjadi Desimal',
    base: 16,
    source: '2D₁₆',
    result: '45₁₀',
    terms: [
      { digit: '2', exp: 1, pow: '16¹', powExpand: '16¹ = 16', weight: '16', calc: '2 × 16 = 32' },
      { digit: 'D (13)', exp: 0, pow: '16⁰', powExpand: 'selalu 1', weight: '1', calc: '13 × 1 = 13' },
    ],
    sumLine: '32 + 13 = 45₁₀',
    note: 'Sama seperti contoh 3: 2 digit memakai urutan ke-1 (16¹ = 16) dan ke-0 (16⁰ = 1). Huruf D = 13, sehingga (2 × 16) + (13 × 1) = 45.',
  },
];

export default function ConversionTextbookCard() {
  const [tab, setTab] = useState('toBase'); // 'toBase' | 'toDec' | 'ref'
  const [toBaseId, setToBaseId] = useState('13-bin');
  const [toDecId, setToDecId] = useState('11011-bin');

  const curToBase = TO_BASE_EXAMPLES.find((e) => e.id === toBaseId) || TO_BASE_EXAMPLES[0];
  const curToDec = TO_DEC_EXAMPLES.find((e) => e.id === toDecId) || TO_DEC_EXAMPLES[0];

  return (
    <section className="card tone-amber tone-accent-left" style={{ borderLeftColor: '#d97706' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span className="badge warn">
            <BookOpen size={13} />
            <span>Materi Cara Hitung Manual (Dasar Konversi)</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }} role="tablist" aria-label="Pilih metode konversi manual">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'toBase'}
            className={`btn btn-compact ${tab === 'toBase' ? 'primary' : ''}`}
            onClick={() => {
              sfx.click();
              setTab('toBase');
            }}
          >
            <Calculator size={14} />
            <span>1. Desimal → Basis 2/8/16</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'toDec'}
            className={`btn btn-compact ${tab === 'toDec' ? 'primary' : ''}`}
            onClick={() => {
              sfx.click();
              setTab('toDec');
            }}
          >
            <Calculator size={14} />
            <span>2. Biner/Oktal/Heksa → Desimal</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ref'}
            className={`btn btn-compact ${tab === 'ref' ? 'primary' : ''}`}
            onClick={() => {
              sfx.click();
              setTab('ref');
            }}
          >
            <Grid3x3 size={14} />
            <span>3. Tabel Basis &amp; Huruf A–F</span>
          </button>
        </div>
      </div>

      {tab === 'toBase' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div>
            <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.02rem' }}>
              Metode Pembagian Berulang &amp; Baca Sisa dari Bawah ke Atas (↑)
            </h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              Untuk mengubah bilangan <strong>Desimal</strong> ke Biner (÷ 2), Oktal (÷ 8), atau
              Heksadesimal (÷ 16): bagi berulang hingga hasil bagi bulat bernilai <strong>0</strong>,
              lalu susun semua <strong>Sisa</strong> dari <strong>bawah ke atas</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {TO_BASE_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className={`sim-preset-chip ${curToBase.id === ex.id ? 'active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setToBaseId(ex.id);
                }}
              >
                {ex.chip}
              </button>
            ))}
          </div>

          <div style={{ padding: '0.85rem', borderRadius: '13px', background: '#ffffff', border: '1.5px solid #fcd34d' }}>
            <strong style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              {curToBase.title}
            </strong>
            <div className="tbl-wrap">
              <table className="mpi-tbl">
                <thead>
                  <tr>
                    <th>Langkah Bagi (÷ {curToBase.targetBase})</th>
                    <th>Hasil Bagi Bulat</th>
                    <th>Sisa (Mod {curToBase.targetBase})</th>
                    <th>Keterangan Posisi</th>
                  </tr>
                </thead>
                <tbody>
                  {curToBase.rows.map((r, i) => (
                    <tr key={i}>
                      <td className="mono"><strong>{r.op}</strong></td>
                      <td className="mono">{r.q}</td>
                      <td className="mono" style={{ fontWeight: 800, color: '#b45309' }}>{r.rem}</td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{r.remNote || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              style={{
                marginTop: '0.6rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                flexWrap: 'wrap',
                padding: '0.52rem 0.75rem',
                borderRadius: '10px',
                background: '#ecfdf5',
                border: '1px solid #86efac',
                color: '#065f46',
                fontSize: '0.85rem',
                fontWeight: 700,
              }}
            >
              <ArrowUp size={16} aria-hidden="true" />
              <span>Baca Sisa dari Bawah ke Atas → Hasil = <span className="mono">{curToBase.result}</span></span>
            </div>
            <p style={{ margin: '0.45rem 0 0', fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.45 }}>
              {curToBase.note}
            </p>
            <div className="conv-code-bridge">
              <strong style={{ display: 'block', fontSize: '0.82rem', color: '#1e1b4b', marginBottom: '0.35rem' }}>
                Dasar Membuat Kode Program (Cara Hitung Manual → Blok Loop di Bawah):
              </strong>
              <div className="conv-bridge-grid">
                <div className="conv-bridge-item">
                  <span>Bagi berulang s.d. 0</span>
                  <code className="mono">repeat while [angka &gt; 0]</code>
                </div>
                <div className="conv-bridge-item">
                  <span>Ambil Sisa (Mod {curToBase.targetBase})</span>
                  <code className="mono">remainder of [angka ÷ {curToBase.targetBase}]</code>
                </div>
                <div className="conv-bridge-item">
                  <span>
                    {curToBase.targetBase === 16
                      ? 'Ubah 10–15 ke A–F & tempel di depan'
                      : 'Baca Bawah → Atas (↑)'}
                  </span>
                  <code className="mono">
                    {curToBase.targetBase === 16
                      ? 'hex_map[sisa] + hasil'
                      : 'create text with [sisa, biner]'}
                  </code>
                </div>
                <div className="conv-bridge-item">
                  <span>Hasil Bagi Bulat</span>
                  <code className="mono">round down [angka ÷ {curToBase.targetBase}]</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'toDec' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.02rem' }}>
            Pola Bobot Pangkat (<span className="mono">digit × basisⁿ</span>)
          </h3>

          {/* Perbandingan Visual Murni: Desimal (Basis 10) vs Basis 2/8/16 */}
          <div className="conv-visual-compare">
            <div className="conv-compare-card tone-indigo">
              <div className="conv-compare-title">
                <span className="badge">Pola SD · Desimal (Basis 10)</span>
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#3730a3' }}>254₁₀</span>
              </div>
              <div className="conv-mini-chain">
                <div className="conv-mini-node">
                  <small className="mono">urutan 2</small>
                  <strong>10² = 100</strong>
                </div>
                <span className="conv-arrow-op mono">← ×10</span>
                <div className="conv-mini-node">
                  <small className="mono">urutan 1</small>
                  <strong>10¹ = 10</strong>
                </div>
                <span className="conv-arrow-op mono">← ×10</span>
                <div className="conv-mini-node is-zero">
                  <small className="mono">urutan 0 ★</small>
                  <strong>10⁰ = 1</strong>
                </div>
              </div>
            </div>

            <div className="conv-compare-card tone-amber">
              <div className="conv-compare-title">
                <span className="badge warn">Basis {curToDec.base} (Aturan Sama!)</span>
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#92400e' }}>
                  kanan = {curToDec.base}⁰ = 1
                </span>
              </div>
              <div className="conv-mini-chain">
                <div className="conv-mini-node">
                  <small className="mono">urutan n</small>
                  <strong>{curToDec.base}ⁿ</strong>
                </div>
                <span className="conv-arrow-op mono">← ×{curToDec.base}</span>
                <div className="conv-mini-node">
                  <small className="mono">urutan 1</small>
                  <strong>{curToDec.base}¹ = {curToDec.base}</strong>
                </div>
                <span className="conv-arrow-op mono">← ×{curToDec.base}</span>
                <div className="conv-mini-node is-zero">
                  <small className="mono">urutan 0 ★</small>
                  <strong>{curToDec.base}⁰ = 1</strong>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {TO_DEC_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className={`sim-preset-chip ${curToDec.id === ex.id ? 'active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setToDecId(ex.id);
                }}
              >
                {ex.chip}
              </button>
            ))}
          </div>

          {/* Diagram Visual Alur Posisi -> Urutan -> Pangkat -> Bobot -> Perkalian */}
          <div style={{ padding: '0.85rem', borderRadius: '13px', background: '#ffffff', border: '1.5px solid #fcd34d' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.6rem' }}>
              <strong style={{ fontSize: '0.9rem' }}>{curToDec.title}</strong>
              <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.72rem', fontWeight: 700, color: '#92400e', background: '#fef3c7', padding: '0.2rem 0.55rem', borderRadius: '999px', border: '1px solid #fcd34d' }}>
                <ArrowLeft size={13} aria-hidden="true" />
                <span>urutan +1 &amp; ×{curToDec.base} | 0★ kanan</span>
              </span>
            </div>

            <div className="conv-diagram-wrap">
              <div className="conv-diagram-flow">
                <div className="conv-diagram-legend" aria-hidden="true">
                  <span>Digit</span>
                  <span>Urutan ←</span>
                  <span>Pangkat</span>
                  <span>Bobot (×{curToDec.base})</span>
                  <span>Hasil</span>
                </div>

                {curToDec.terms.map((t, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && (
                      <div className="conv-flow-sep" aria-hidden="true">
                        <span className="conv-sep-dot">←</span>
                        <span className="conv-sep-blank" />
                        <span className="conv-sep-blank" />
                        <span className="conv-sep-mult mono">←×{curToDec.base}</span>
                        <span className="conv-sep-plus">+</span>
                      </div>
                    )}
                    <div className={`conv-flow-col ${t.exp === 0 ? 'is-start' : ''}`}>
                      <div className="conv-node-digit mono">{t.digit}</div>
                      <ArrowDown size={12} className="conv-drop-ico" aria-hidden="true" />
                      <div className={`conv-node-exp mono ${t.exp === 0 ? 'is-zero' : ''}`}>
                        {t.exp === 0 ? '0 ★' : t.exp}
                      </div>
                      <ArrowDown size={12} className="conv-drop-ico" aria-hidden="true" />
                      <div className="conv-node-pow mono">{t.pow}</div>
                      <ArrowDown size={12} className="conv-drop-ico" aria-hidden="true" />
                      <div className="conv-node-weight mono">= {t.weight}</div>
                      <ArrowDown size={12} className="conv-drop-ico" aria-hidden="true" />
                      <div className="conv-node-calc mono">{t.calc}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: '0.65rem',
                padding: '0.52rem 0.78rem',
                borderRadius: '10px',
                background: '#eef2ff',
                border: '1.5px solid #a5b4fc',
                color: '#1e1b4b',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.4rem',
              }}
            >
              <span>Total:</span>
              <span className="mono">{curToDec.sumLine}</span>
            </div>
            <div className="conv-code-bridge">
              <strong style={{ display: 'block', fontSize: '0.82rem', color: '#1e1b4b', marginBottom: '0.35rem' }}>
                Dasar Membuat Kode Program (Hitung Bobot → Loop Akumulator):
              </strong>
              <div className="conv-bridge-grid">
                <div className="conv-bridge-item">
                  <span>Siapkan penampung &amp; pangkat awal 1</span>
                  <code className="mono">total = 0 ; bobot = 1</code>
                </div>
                <div className="conv-bridge-item">
                  <span>Kalikan tiap digit dari kanan ke kiri</span>
                  <code className="mono">total += digit * bobot</code>
                </div>
                <div className="conv-bridge-item">
                  <span>Naikkan bobot tiap geser kiri</span>
                  <code className="mono">bobot = bobot * basis</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'ref' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.02rem' }}>
            Empat Sistem Bilangan &amp; Kamus Huruf Heksadesimal (A–F)
          </h3>
          <div className="tbl-wrap">
            <table className="mpi-tbl">
              <thead>
                <tr>
                  <th>Sistem Bilangan</th>
                  <th>Basis</th>
                  <th>Simbol Digit</th>
                  <th>Contoh</th>
                  <th>Kegunaan / Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {NUMBER_SYSTEMS.map((ns) => (
                  <tr key={ns.name}>
                    <td><strong>{ns.name}</strong></td>
                    <td className="mono">Basis {ns.base}</td>
                    <td className="mono">{ns.digits}</td>
                    <td className="mono">{ns.sample}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{ns.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '0.78rem 0.9rem', borderRadius: '13px', background: '#ffffff', border: '1.5px solid #fbbf24' }}>
            <strong style={{ display: 'block', fontSize: '0.84rem', color: '#92400e', marginBottom: '0.4rem' }}>
              Konversi Angka 10–15 ke Huruf Heksadesimal (Wajib Hafal untuk Hitung Heksa):
            </strong>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {HEX_DIGITS.map((item) => (
                <div
                  key={item.hex}
                  className="mono"
                  style={{
                    padding: '0.32rem 0.65rem',
                    borderRadius: '9px',
                    background: '#ffffff',
                    border: '1px solid #fcd34d',
                    fontSize: '0.83rem',
                    fontWeight: 700,
                    color: '#78350f',
                  }}
                >
                  {item.dec} = {item.hex}
                </div>
              ))}
            </div>
            <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: '#78350f', lineHeight: 1.45 }}>
              <strong>Trik Cepat Konversi &amp; Daftar Kode:</strong> Di dalam program, deretan karakter{' '}
              <code className="mono" style={{ fontWeight: 700 }}>&quot;0123456789ABCDEF&quot;</code>{' '}
              langsung memetakan sisa bagi (mis. indeks 13 → <span className="mono">D</span>). Selain
              itu, 1 digit <strong>Oktal</strong> setara tepat <strong>3 bit biner</strong> (mis.{' '}
              <span className="mono">101₂ = 5₈</span>), dan 1 digit <strong>Heksadesimal</strong>{' '}
              setara <strong>4 bit biner</strong> (mis. <span className="mono">1111₂ = F₁₆</span>).
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
