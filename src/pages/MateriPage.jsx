import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  Sparkles,
} from 'lucide-react';
import { ConceptKeyBanner, StepBongkar, StepBuktikan, StepRasakan } from '../components/ConceptMasteryFlow';
import ConversionTextbookCard from '../components/ConversionTextbookCard';
import RangkumanPage from './RangkumanPage';
import {
  AKTIVITAS_1,
  AKTIVITAS_2,
  AKTIVITAS_3_FUNCS,
  AKTIVITAS_3_NUMBERS,
  MODULES,
} from '../data/curriculum';
import { DEEP_REFLECTIONS, QUICK_REFLECTION_CHIPS } from '../data/deepLearning';
import { sfx } from '../lib/sound';
import { stopSpeech } from '../lib/tts';

const MODULE_SIM_TARGET = {
  A: { scenario: 'minigame', preset: 'k1-minigame' },
  F: { scenario: 'ifelse', preset: 'k2-blockly-ifelse' },
  B: { scenario: 'numeric', preset: 'k3b-average-blockly' },
  C: { scenario: 'modular', preset: 'k4a-func-rect' },
  D: { scenario: 'gravity', preset: 'k5b-temp-blockly' },
  E: { scenario: 'converter', preset: 'k6a-bin-blockly' },
};

function GuidedEssayBlock({
  badgeClass,
  badgeText,
  title,
  items,
  bucketKey,
  answers,
  revealedKeys,
  onToggleReveal,
  onSaveText,
}) {
  return (
    <div>
      <span className={`badge ${badgeClass}`}>{badgeText}</span>
      <h4 style={{ margin: '0.35rem 0 0.65rem' }}>{title}</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {items.map((item, idx) => (
          <div key={item.id} style={{ padding: '0.78rem', borderRadius: '11px', border: '1px solid var(--border)' }}>
            <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
              {idx + 1}. {item.q}
            </div>
            <textarea
              rows={2}
              className="field-input"
              placeholder="Tuliskan jawabanmu di sini..."
              value={answers?.[item.id] || ''}
              onChange={(e) => onSaveText(bucketKey, item.id, e.target.value)}
            />
            <div style={{ marginTop: '0.4rem' }}>
              <button type="button" className="btn btn-compact" onClick={() => onToggleReveal(item.id)}>
                <Eye size={14} />
                <span>{revealedKeys[item.id] ? 'Sembunyikan Kunci' : 'Cocokkan Pembahasan'}</span>
              </button>
            </div>
            {revealedKeys[item.id] && (
              <div style={{ marginTop: '0.4rem', padding: '0.55rem 0.72rem', borderRadius: '8px', background: 'var(--ok-soft)', fontSize: '0.83rem' }}>
                <strong>Pembahasan:</strong> {item.key}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MateriPage({
  activeModule,
  onSelectModule,
  state,
  onCompleteTask,
  onSaveTextAnswer,
  onSaveReflection,
  onPickPemantik,
  onCompleteDeepLab,
  onSolveBug,
  onSaveDeepReflection,
  onOpenSimulation,
}) {
  const [revealedKeys, setRevealedKeys] = useState({});
  const [funcCheckMsg, setFuncCheckMsg] = useState('');
  const [numCheckMsg, setNumCheckMsg] = useState('');

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
  }, [activeModule]);

  const isSummary = activeModule === 'R';
  const modIndex = MODULES.findIndex((m) => m.id === activeModule);
  const modMeta = MODULES[modIndex >= 0 ? modIndex : 0];
  const nextModule = modIndex >= 0 && modIndex + 1 < MODULES.length ? MODULES[modIndex + 1] : null;
  const simTarget = MODULE_SIM_TARGET[activeModule];

  const toggleReveal = (id) => {
    sfx.click();
    setRevealedKeys((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkAktivitas3Func = () => {
    let ok = 0;
    AKTIVITAS_3_FUNCS.forEach((f) => {
      if (state.aktivitas3Func?.[f.id] === f.expectedKind) ok += 1;
    });
    if (ok === AKTIVITAS_3_FUNCS.length) {
      sfx.ok();
      setFuncCheckMsg('Sempurna! Semua klasifikasi Fungsi dan Prosedur sudah tepat.');
    } else {
      sfx.err();
      setFuncCheckMsg(`Tepat ${ok} dari ${AKTIVITAS_3_FUNCS.length}. Ingat: Fungsi mengembalikan nilai, Prosedur menjalankan aksi tanpa return.`);
    }
  };

  const checkAktivitas3Num = () => {
    let ok = 0;
    const total = AKTIVITAS_3_NUMBERS.length * 3;
    AKTIVITAS_3_NUMBERS.forEach((n) => {
      const row = state.aktivitas3Num?.[n] || {};
      if (String(row.bin || '').trim() === n.toString(2)) ok += 1;
      if (String(row.oct || '').trim() === n.toString(8)) ok += 1;
      if (String(row.hex || '').trim().toUpperCase() === n.toString(16).toUpperCase()) ok += 1;
    });
    if (ok === total) {
      sfx.ok();
      setNumCheckMsg(`Hebat! Seluruh ${total} sel tabel konversi benar.`);
    } else {
      sfx.err();
      setNumCheckMsg(`Benar ${ok} dari ${total} sel. Uji pembagian berulang di Langkah 2 atau Simulasi untuk mencocokkan.`);
    }
  };

  const hasRasakan = state.pemantikPicks?.[activeModule] !== undefined;
  const hasBongkar = Boolean(state.deepLabsDone?.[activeModule]);
  const hasBug = Boolean(state.solvedBugs?.[activeModule]);
  const hasLkpd = Boolean(state.completedTasks?.[`lkpd-${activeModule.toLowerCase()}`]);
  const hasDeepRef = String(state.deepReflections?.[activeModule] || '').trim().length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
      <header className="m1-section-head">
        <span className="badge">
          <BookOpen size={13} />
          <span>Konsep Inti &amp; Bedah Blok</span>
        </span>
        <h2>Materi Terbimbing 1–6 &amp; Rangkuman</h2>
        <p>
          Pahami konsep lewat masalah nyata, bedah blok langkah demi langkah, lalu uji perbaikannya.
        </p>
        <div className="m1-accent-line" />
      </header>

      <div className="m1-materi-shell">
        <aside className="mod-sidebar" aria-label="Pilih topik materi">
          <div className="ms-sidebar-head">
            <span>Pilih Topik</span>
            <small>{MODULES.length} + Rangkuman</small>
          </div>
        {MODULES.map((m) => {
          const done = Boolean(state.completedModules?.[m.id]);
          return (
            <button
              key={m.id}
              type="button"
              className={`ms-item ${activeModule === m.id ? `active tone-${m.tone || 'indigo'}` : ''}`}
              onClick={() => {
                sfx.click();
                onSelectModule(m.id);
              }}
            >
              <span className="ms-num">{m.num}</span>
              <span className="ms-meta">
                <b>{m.title}</b>
                <small>{done ? '✓ Tuntas' : m.short}</small>
              </span>
            </button>
          );
        })}
        <button
          type="button"
          className={`ms-item ${isSummary ? 'active' : ''}`}
          onClick={() => {
            sfx.click();
            onSelectModule('R');
          }}
        >
          <span className="ms-num" aria-hidden="true">
            <BookOpen size={15} />
          </span>
          <span className="ms-meta">
            <b>Rangkuman &amp; Glosarium</b>
            <small>Peta konsep, istilah &amp; refleksi</small>
          </span>
        </button>
      </aside>

      <div className="mod-content">
        {!isSummary && (
          <div className={`card content-head-card tone-${modMeta.tone || 'indigo'}`} style={{ borderTop: `4px solid ${modMeta.color}` }}>
            <div className="content-head-meta">
              <span className={`badge ${modMeta.tone === 'emerald' ? 'ok' : modMeta.tone === 'amber' ? 'warn' : modMeta.tone === 'indigo' ? '' : (modMeta.tone || '')}`.trim()}>
                Materi {modMeta.num}/{MODULES.length} · {modMeta.badge}
              </span>
              {state.completedModules?.[activeModule] && (
                <span className="badge ok">
                  <CheckCircle2 size={14} />
                  <span>Tuntas</span>
                </span>
              )}
            </div>
            <h2 className="content-head-title">{modMeta.title}</h2>
            <p className="content-head-desc">{modMeta.desc}</p>
          </div>
        )}

        {!isSummary && (
          <>
            <StepRasakan
              key={`rasakan-${activeModule}`}
              modId={activeModule}
              discovered={hasRasakan}
              onDiscover={() => onPickPemantik?.(activeModule, 0)}
            />

            {activeModule === 'E' && <ConversionTextbookCard />}

            <StepBongkar
              key={`bongkar-${activeModule}`}
              modId={activeModule}
              onExplored={() => onCompleteDeepLab?.(activeModule)}
              onOpenSimulation={onOpenSimulation}
            />

            <ConceptKeyBanner modId={activeModule} />

            <StepBuktikan
              key={`buktikan-${activeModule}`}
              modId={activeModule}
              solved={hasBug && hasLkpd}
              onSolve={() => {
                onSolveBug?.(activeModule);
                onCompleteTask?.(`lkpd-${activeModule.toLowerCase()}`, activeModule);
              }}
            />

            <section className="card tone-emerald tone-accent-left" style={{ borderLeftColor: 'var(--ok)' }}>
              <span className="badge ok">Contoh Dekat Keseharianmu (Opsional)</span>
              <p style={{ margin: '0.45rem 0 0.55rem', fontSize: '0.86rem', color: 'var(--text)', fontWeight: 600 }}>
                {DEEP_REFLECTIONS[activeModule]}
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                {(QUICK_REFLECTION_CHIPS[activeModule] || []).map((sample) => {
                  const chosen = state.deepReflections?.[activeModule] === sample;
                  return (
                    <button
                      key={sample}
                      type="button"
                      className={`sim-preset-chip ${chosen ? 'active' : ''}`}
                      onClick={() => {
                        sfx.ok();
                        onSaveDeepReflection?.(activeModule, sample);
                      }}
                    >
                      {chosen ? '✓ ' : '+ '}
                      {sample}
                    </button>
                  );
                })}
              </div>
              <textarea
                rows={2}
                className="field-input"
                placeholder="Atau tulis contoh versimu sendiri (tersimpan otomatis)..."
                value={state.deepReflections?.[activeModule] || ''}
                onChange={(e) => onSaveDeepReflection?.(activeModule, e.target.value)}
              />
            </section>

            {(activeModule === 'B' || activeModule === 'C' || activeModule === 'E') && (
              <details className="deep-drawer card-drawer">
                <summary>Buka Latihan Pengayaan LKPD Tambahan (Opsional)</summary>
                <div className="deep-drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {activeModule === 'C' && (
                    <div>
                      <h4 style={{ margin: '0 0 0.5rem' }}>Identifikasi Fungsi atau Prosedur</h4>
                      <div className="tbl-wrap">
                        <table className="mpi-tbl">
                          <thead>
                            <tr>
                              <th>Nama Modul</th>
                              <th>Fungsi atau Prosedur?</th>
                              <th>Output / Tugas yang Dihasilkan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {AKTIVITAS_3_FUNCS.map((f) => (
                              <tr key={f.id}>
                                <td className="mono"><strong>{f.name}</strong></td>
                                <td>
                                  <select
                                    className="field-input"
                                    value={state.aktivitas3Func?.[f.id] || ''}
                                    onChange={(e) => onSaveTextAnswer('aktivitas3Func', f.id, e.target.value)}
                                  >
                                    <option value="">-- Pilih --</option>
                                    <option value="Fungsi">Fungsi (Return Nilai)</option>
                                    <option value="Prosedur">Prosedur (Tanpa Return)</option>
                                  </select>
                                </td>
                                <td style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>{f.expectedOut}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.65rem' }}>
                        <button type="button" className="btn primary" onClick={checkAktivitas3Func}>
                          <Sparkles size={15} />
                          <span>Cek Klasifikasi</span>
                        </button>
                        {funcCheckMsg && <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{funcCheckMsg}</span>}
                      </div>
                    </div>
                  )}

                  {activeModule === 'E' && (
                    <div>
                      <h4 style={{ margin: '0 0 0.5rem' }}>Tabel Konversi Desimal ke Biner, Oktal &amp; Heksadesimal</h4>
                      <div className="tbl-wrap">
                        <table className="mpi-tbl">
                          <thead>
                            <tr>
                              <th>Desimal (10)</th>
                              <th>Biner (2)</th>
                              <th>Oktal (8)</th>
                              <th>Heksadesimal (16)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {AKTIVITAS_3_NUMBERS.map((n) => {
                              const row = state.aktivitas3Num?.[n] || {};
                              return (
                                <tr key={n}>
                                  <td className="mono"><strong>{n}</strong></td>
                                  <td>
                                    <input
                                      type="text"
                                      className="field-input mono"
                                      placeholder="cth: 1000"
                                      value={row.bin || ''}
                                      onChange={(e) => onSaveTextAnswer('aktivitas3Num', n, { ...row, bin: e.target.value })}
                                    />
                                  </td>
                                  <td>
                                    <input
                                      type="text"
                                      className="field-input mono"
                                      placeholder="cth: 10"
                                      value={row.oct || ''}
                                      onChange={(e) => onSaveTextAnswer('aktivitas3Num', n, { ...row, oct: e.target.value })}
                                    />
                                  </td>
                                  <td>
                                    <input
                                      type="text"
                                      className="field-input mono"
                                      placeholder="cth: 8"
                                      value={row.hex || ''}
                                      onChange={(e) => onSaveTextAnswer('aktivitas3Num', n, { ...row, hex: e.target.value })}
                                    />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                      <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.65rem' }}>
                        <button type="button" className="btn primary" onClick={checkAktivitas3Num}>
                          <Sparkles size={15} />
                          <span>Periksa Tabel Konversi</span>
                        </button>
                        {numCheckMsg && <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{numCheckMsg}</span>}
                      </div>
                    </div>
                  )}

                  {activeModule === 'B' && (
                    <GuidedEssayBlock
                      badgeClass="cyan"
                      badgeText="Latihan Uraian 1 (Materi 1–3)"
                      title="Uji Pemahaman Materi Scratch, Blockly, Percabangan & Numerik"
                      items={AKTIVITAS_1}
                      bucketKey="aktivitas1"
                      answers={state.aktivitas1}
                      revealedKeys={revealedKeys}
                      onToggleReveal={toggleReveal}
                      onSaveText={onSaveTextAnswer}
                    />
                  )}

                  {activeModule === 'E' && (
                    <GuidedEssayBlock
                      badgeClass="ok"
                      badgeText="Latihan Uraian 2 (Materi 4–6)"
                      title="Uji Pemahaman Modularisasi, Sains & Bilangan"
                      items={AKTIVITAS_2}
                      bucketKey="aktivitas2"
                      answers={state.aktivitas2}
                      revealedKeys={revealedKeys}
                      onToggleReveal={toggleReveal}
                      onSaveText={onSaveTextAnswer}
                    />
                  )}
                </div>
              </details>
            )}

            <div className="stage-nav-bar">
              {simTarget ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    sfx.click();
                    stopSpeech();
                    onOpenSimulation?.(simTarget.scenario, simTarget.preset);
                  }}
                >
                  <Cpu size={15} />
                  <span>Coba di Simulasi</span>
                </button>
              ) : (
                <span />
              )}
              {nextModule ? (
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    sfx.click();
                    onSelectModule(nextModule.id);
                    window.scrollTo?.({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <span>Lanjut ke Materi {nextModule.num}</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    sfx.click();
                    onSelectModule('R');
                    window.scrollTo?.({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <BookOpen size={15} />
                  <span>Buka Rangkuman Bab</span>
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </>
        )}

        {/* ==================== RANGKUMAN, GLOSARIUM & REFLEKSI ==================== */}
        {isSummary && (
          <>
            <RangkumanPage state={state} onSaveReflection={onSaveReflection} />
            <div className="stage-nav-bar">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  sfx.click();
                  onSelectModule('E');
                  window.scrollTo?.({ top: 0, behavior: 'smooth' });
                }}
              >
                <ArrowLeft size={15} />
                <span>Kembali ke Materi {MODULES.length}</span>
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  sfx.click();
                  onOpenSimulation?.('sandbox', 'k1-basic');
                }}
              >
                <Cpu size={16} />
                <span>Masuk ke Bengkel Simulasi</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
}
