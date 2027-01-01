import React, { useMemo, useState } from 'react';
import { BookOpen, Bug, CheckCircle2, Network, Search, ShieldAlert, Sparkles } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import {
  CONCEPT_MAP_BRANCHES,
  GLOSSARY_TERMS,
  REFLECTION_PROMPTS,
} from '../data/glossary';
import { sfx } from '../lib/sound';

const SUMMARY_POINTS = [
  {
    title: 'Materi 1 · Scratch & Google Blockly',
    items: [
      'Pemrograman visual menyusun blok perintah seperti puzzle sehingga bebas salah ketik sintaks.',
      'Scratch unggul untuk animasi, Sprite, Backdrop, Sound, dan gim edukasi melalui 9 kategori blok.',
      'Google Blockly fokus pada logika terstruktur (7 kategori) dan dapat menerjemahkan blok menjadi kode Python/JavaScript.',
    ],
  },
  {
    title: 'Materi 2 · Logika Percabangan (If–Else)',
    items: [
      'Percabangan menguji kondisi syarat lalu memilih cabang DO jika benar atau ELSE jika salah.',
      'Syarat batas seperti KKM atau saldo minimal memakai ">=" agar nilai tepat di batas ikut diterima.',
      'Uji program dengan kasus batas bawah, tepat batas, dan di atas batas untuk memastikan kedua cabang tepat.',
    ],
  },
  {
    title: 'Materi 3 · Literasi Numerik',
    items: [
      'Variabel numerik menyimpan angka yang dapat berubah seperti skor, waktu, harga, atau suhu.',
      'Operator dasar meliputi +, −, ×, ÷, serta mod untuk memperoleh sisa pembagian (mis. 9 mod 2 = 1).',
      'Rumus rata-rata menjumlahkan seluruh data ke variabel total terlebih dahulu sebelum dibagi banyak data.',
    ],
  },
  {
    title: 'Materi 4 · Modularisasi Program',
    items: [
      'Memecah program kompleks menjadi modul input, proses, output, dan utilitas.',
      'Fungsi mengembalikan nilai hasil (return), sedangkan Prosedur menjalankan perintah tanpa return value.',
      'Memudahkan debugging, kolaborasi tim, dan pemakaian ulang (reusable) melalui Functions/My Blocks.',
    ],
  },
  {
    title: 'Materi 5 · Literasi Sains',
    items: [
      'Pemrograman visual memodelkan fenomena fisika dan biologi seperti gravitasi, suhu, dan ekosistem.',
      'Pengolahan data eksperimen menghitung total, rata-rata, nilai tertinggi, dan terendah.',
      'Visualisasi data menampilkan grafik batang, diagram garis, atau animasi interaktif.',
    ],
  },
  {
    title: 'Materi 6 · Konverter Sistem Bilangan',
    items: [
      'Desimal (basis 10: 0–9), Biner (basis 2: 0–1), Oktal (basis 8: 0–7), Heksadesimal (basis 16: 0–9, A–F).',
      'Konversi desimal ke basis lain memakai pembagian berulang lalu membaca sisa (mod) dari bawah ke atas.',
      'Komputer memakai biner karena transistor bekerja pada dua kondisi listrik (ON = 1 dan OFF = 0).',
    ],
  },
];

export default function RangkumanPage({ state, onSaveReflection }) {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('Semua');

  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(GLOSSARY_TERMS.map((g) => g.category)))],
    []
  );

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const okCat = catFilter === 'Semua' || item.category === catFilter;
      const okQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.def.toLowerCase().includes(q);
      return okCat && okQuery;
    });
  }, [query, catFilter]);

  const filledReflections = Object.values(state.refleksi || {}).filter(
    (v) => String(v || '').trim().length > 0
  ).length;
  const solvedBugsCount = Object.values(state.solvedBugs || {}).filter(Boolean).length;
  const deepLabsCount = Object.values(state.deepLabsDone || {}).filter(Boolean).length;
  const missionsDoneCount = Object.values(state.missionsDone || {}).filter(Boolean).length;
  const deepRefCount = Object.values(state.deepReflections || {}).filter(
    (v) => String(v || '').trim().length > 0
  ).length;
  const trapList = Object.keys(state.encounteredTraps || {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <section className="card content-head-card tone-indigo" style={{ borderTop: '4px solid var(--accent)' }}>
        <div className="content-head-meta">
          <span className="badge">
            <Sparkles size={13} />
            <span>Ringkasan Akhir · Peta Konsep</span>
          </span>
          <span className="badge ok">
            {filledReflections}/{REFLECTION_PROMPTS.length} Refleksi Terisi
          </span>
        </div>
        <h2 className="content-head-title">Rangkuman, Glosarium &amp; Rekap Pembelajaran</h2>
        <p className="content-head-desc" style={{ marginBottom: '0.8rem' }}>
          Pantau capaian eksplorasi blokmu, peta konsep, kamus istilah penting, serta catatan refleksi diri.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(11.5rem, 1fr))', gap: '0.65rem', marginBottom: trapList.length ? '0.85rem' : 0 }}>
          <div className="tone-indigo" style={{ padding: '0.78rem', borderRadius: '13px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Eksplorasi Layar &amp; Blok</div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--t-ink)' }}>{deepLabsCount}/{MODULES.length} Topik</strong>
          </div>
          <div className="tone-amber" style={{ padding: '0.78rem', borderRadius: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--muted)' }}>
              <Bug size={14} color="#d97706" />
              <span>Uji &amp; Perbaikan Blok</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--t-ink)' }}>{solvedBugsCount}/{MODULES.length} Terpecahkan</strong>
          </div>
          <div className="tone-emerald" style={{ padding: '0.78rem', borderRadius: '13px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Misi Uji Editor Blok</div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--t-ink)' }}>{missionsDoneCount} Misi Lulus</strong>
          </div>
          <div className="tone-cyan" style={{ padding: '0.78rem', borderRadius: '13px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Contoh Keseharian</div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--t-ink)' }}>{deepRefCount}/{MODULES.length} Topik</strong>
          </div>
        </div>
        {trapList.length > 0 && (
          <div style={{ padding: '0.7rem 0.85rem', borderRadius: '11px', background: 'var(--warn-soft)', border: '1.5px solid var(--warn-border)', fontSize: '0.83rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: '#92400e', marginBottom: '0.3rem' }}>
              <ShieldAlert size={15} />
              <span>Jebakan Konsep yang Pernah Ditemui (Perhatikan Lagi Sebelum Ujian):</span>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {trapList.map((t) => (
                <span key={t} className="badge warn">{t}</span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="card tone-cyan">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Network size={20} color="var(--cyan)" />
          <h2 style={{ margin: 0 }}>Peta Konsep Algoritma &amp; Pemrograman</h2>
        </div>
        <div className="summary-grid">
          {CONCEPT_MAP_BRANCHES.map((br, bIdx) => {
            const branchTones = ['indigo', 'blue', 'cyan', 'violet', 'emerald', 'amber'];
            const brTone = branchTones[bIdx % branchTones.length];
            return (
              <div
                key={br.id}
                className={`tone-${brTone}`}
                style={{
                  padding: '0.88rem',
                  borderRadius: '14px',
                  borderTop: `4px solid ${br.color}`,
                }}
              >
                <strong style={{ fontSize: '0.9rem', color: br.color }}>{br.title}</strong>
                <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.05rem', fontSize: '0.81rem', color: 'var(--muted)' }}>
                  {br.items.map((it) => (
                    <li key={it} style={{ marginBottom: '0.2rem' }}>{it}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card tone-blue">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <BookOpen size={20} color="var(--blue)" />
          <h2 style={{ margin: 0 }}>Rangkuman Materi Inti</h2>
        </div>
        <div className="summary-grid">
          {SUMMARY_POINTS.map((sec, sIdx) => {
            const secTones = ['indigo', 'cyan', 'violet', 'emerald', 'amber', 'blue'];
            const secTone = secTones[sIdx % secTones.length];
            return (
              <div
                key={sec.title}
                className={`tone-${secTone}`}
                style={{
                  padding: '0.95rem',
                  borderRadius: '14px',
                }}
              >
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '0.98rem', color: 'var(--t-ink)' }}>
                  {sec.title}
                </h3>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                  {sec.items.map((it) => (
                    <li key={it} style={{ marginBottom: '0.28rem' }}>{it}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card tone-violet">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.7rem', marginBottom: '0.85rem' }}>
          <h2 style={{ margin: 0 }}>Glosarium Istilah Pemrograman ({filteredTerms.length})</h2>
          <div style={{ position: 'relative', minWidth: '240px', flex: '1 1 260px', maxWidth: '380px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
            />
            <input
              type="search"
              className="gloss-search"
              style={{ paddingLeft: '2.25rem' }}
              placeholder="Cari istilah (mis. Sprite, mod, Biner)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`btn ${catFilter === c ? 'primary' : ''}`}
              onClick={() => {
                sfx.click();
                setCatFilter(c);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="gloss-grid">
          {filteredTerms.map((g, gIdx) => {
            const gTones = ['indigo', 'cyan', 'emerald', 'amber'];
            const gTone = gTones[gIdx % gTones.length];
            return (
              <div
                key={g.term}
                className={`tone-${gTone}`}
                style={{
                  padding: '0.88rem',
                  borderRadius: '13px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong>{g.term}</strong>
                  <span className={`badge ${gTone === 'emerald' ? 'ok' : gTone === 'amber' ? 'warn' : gTone === 'indigo' ? '' : gTone}`.trim()}>{g.category}</span>
                </div>
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                  {g.def}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card tone-emerald">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div>
            <h2 style={{ margin: 0 }}>Refleksi Pembelajaran Diri</h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
              Catatanmu tersimpan otomatis di perangkat ini ({filledReflections}/{REFLECTION_PROMPTS.length} terisi).
            </p>
          </div>
          {filledReflections === REFLECTION_PROMPTS.length && (
            <span className="badge ok">
              <CheckCircle2 size={14} />
              <span>Refleksi Lengkap</span>
            </span>
          )}
        </div>

        <div className="summary-grid">
          {REFLECTION_PROMPTS.map((prompt, idx) => (
            <div
              key={idx}
              style={{
                padding: '0.82rem',
                borderRadius: '12px',
                background: '#ffffff',
                border: '1.5px solid var(--ok-border)',
              }}
            >
              <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                {idx + 1}. {prompt}
              </label>
              <textarea
                rows={2}
                className="field-input"
                placeholder="Tulis refleksimu..."
                value={state.refleksi?.[idx] || ''}
                onChange={(e) => onSaveReflection(idx, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
