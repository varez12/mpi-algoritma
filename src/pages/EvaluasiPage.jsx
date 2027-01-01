import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Printer,
  RotateCcw,
  Send,
  Server,
} from 'lucide-react';
import BlocklySnap from '../components/BlocklySnap';
import {
  ISIAN_QUESTIONS,
  KKTP_THRESHOLD,
  MATCHING_ITEMS,
  MATCHING_OPTIONS,
  PGK_QUESTIONS,
  PG_QUESTIONS,
  URAIAN_QUESTIONS,
} from '../data/assessment';
import { hasPhpBackend, submitEvaluasiToServer } from '../lib/api';
import { computeEvaluationScore, isIsianCorrect } from '../lib/evalScoring';
import { sfx } from '../lib/sound';

const SECTIONS = [
  { id: 'pg', label: 'A. Pilihan Ganda (20)' },
  { id: 'pgk', label: 'B. PG Kompleks (10)' },
  { id: 'match', label: 'C. Menjodohkan (10)' },
  { id: 'isian', label: 'D. Isian Singkat (10)' },
  { id: 'uraian', label: 'E. Uraian (5)' },
];

export default function EvaluasiPage({
  state,
  onUpdateEvalAnswers,
  onUpdateStudentInfo,
  onUpdateUraianScore,
  onSubmitEval,
  onResetEval,
  onOpenRecap,
}) {
  const [section, setSection] = useState('pg');
  const [confirmPending, setConfirmPending] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const studentName = state.studentName || '';
  const studentClass = state.studentClass ?? 'IX';
  const answers = state.evalAnswers || { pg: {}, pgk: {}, match: {}, isian: {}, uraian: {} };
  const submitted = Boolean(state.evalSubmitted);
  const uraianScore = state.evalUraianScore;
  const serverSync = state.evalServerSync;

  const summary = useMemo(() => computeEvaluationScore(answers), [answers]);

  const combinedScore = useMemo(() => {
    if (uraianScore === null || uraianScore === undefined || uraianScore === '') return null;
    const u = Math.max(0, Math.min(100, Number(uraianScore) || 0));
    return Math.round(summary.score * 0.75 + u * 0.25);
  }, [summary.score, uraianScore]);

  const answeredCount = useMemo(() => {
    const a = Object.keys(answers.pg || {}).length;
    const b = Object.values(answers.pgk || {}).filter((v) => Array.isArray(v) && v.length === 2).length;
    const c = Object.values(answers.match || {}).filter(Boolean).length;
    const d = Object.values(answers.isian || {}).filter((v) => String(v || '').trim().length > 0).length;
    const e = Object.values(answers.uraian || {}).filter((v) => String(v || '').trim().length > 0).length;
    return a + b + c + d + e;
  }, [answers]);

  const handleTogglePgk = (qId, optIdx) => {
    if (submitted) return;
    sfx.click();
    const cur = Array.isArray(answers.pgk?.[qId]) ? [...answers.pgk[qId]] : [];
    const exists = cur.includes(optIdx);
    let next;
    if (exists) {
      next = cur.filter((x) => x !== optIdx);
    } else if (cur.length >= 2) {
      next = [cur[1], optIdx];
    } else {
      next = [...cur, optIdx];
    }
    onUpdateEvalAnswers('pgk', qId, next);
  };

  const executeSubmit = async () => {
    setConfirmPending(false);
    setSubmitting(true);
    let finalObjScore = summary.score;
    let syncMeta = { status: 'local', message: 'Tersimpan di browser perangkat' };

    if (hasPhpBackend()) {
      if (!studentName.trim()) {
        syncMeta = {
          status: 'local',
          message: 'Tersimpan lokal. Isi Nama Siswa sebelum mengirim bila ingin masuk Rekap Server.',
        };
      } else {
        const completedModulesCount = Object.values(state.completedModules || {}).filter(Boolean).length;
        const res = await submitEvaluasiToServer({
          studentName: studentName.trim(),
          studentClass: studentClass.trim() || 'IX',
          evalAnswers: answers,
          bestQuizScore: state.bestQuizScore || 0,
          completedModulesCount,
          blocksRunCount: state.blocksRunCount || 0,
        });
        if (res.ok) {
          finalObjScore = typeof res.score === 'number' ? res.score : summary.score;
          syncMeta = {
            status: 'server',
            id: res.id,
            message: `Tersimpan & dinilai server SQLite (#${res.id})`,
          };
        } else {
          syncMeta = {
            status: 'local',
            message: `Tersimpan di browser (server belum terhubung: ${res.error || 'mode statis'})`,
          };
        }
      }
    }

    if (finalObjScore >= KKTP_THRESHOLD) sfx.ok();
    else sfx.run();
    setSubmitting(false);
    onSubmitEval(finalObjScore, syncMeta);
  };

  const handleRequestSubmit = () => {
    if (answeredCount < 50) {
      sfx.click();
      setConfirmPending(true);
      return;
    }
    executeSubmit();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <section className="card content-head-card tone-violet" style={{ borderTop: '4px solid #7c3aed' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem' }}>
          <div style={{ flex: '1 1 20rem', minWidth: 0 }}>
            <div className="content-head-meta" style={{ justifyContent: 'flex-start' }}>
              <span className="badge violet">Asesmen Akhir · KKTP {KKTP_THRESHOLD}</span>
              <span className="badge">55 Soal (A–E)</span>
            </div>
            <h2 className="content-head-title">Uji Kompetensi Algoritma &amp; Pemrograman</h2>
            <p className="content-head-desc">
              Kerjakan seluruh bagian A–E. Bagian A–D dinilai otomatis (dan diverifikasi server jika
              dibuka via PHP XAMPP), sedangkan Bagian E dilengkapi rubrik serta koreksi guru sebelum cetak PDF.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }} className="no-print">
            <input
              type="text"
              className="field-input"
              style={{ width: '185px' }}
              placeholder="Nama Siswa..."
              value={studentName}
              onChange={(e) => onUpdateStudentInfo?.('studentName', e.target.value)}
            />
            <input
              type="text"
              className="field-input"
              style={{ width: '85px' }}
              placeholder="Kelas"
              value={studentClass}
              onChange={(e) => onUpdateStudentInfo?.('studentClass', e.target.value)}
            />
            {onOpenRecap && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  sfx.click();
                  onOpenRecap();
                }}
              >
                <Server size={15} />
                <span>Rekap Guru</span>
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem 1.15rem',
              borderRadius: '14px',
              background: (combinedScore ?? summary.score) >= KKTP_THRESHOLD ? 'var(--ok-soft)' : 'var(--warn-soft)',
              border: `1.5px solid ${(combinedScore ?? summary.score) >= KKTP_THRESHOLD ? 'var(--ok)' : 'var(--warn)'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '1.05rem', flexWrap: 'wrap' }}>
                <Award size={20} />
                <span>
                  {studentName ? `${studentName} (${studentClass}) — ` : ''}
                  Skor Objektif: {summary.score}/100
                  {combinedScore !== null && ` · Nilai Akhir: ${combinedScore}/100`} (
                  {(combinedScore ?? summary.score) >= KKTP_THRESHOLD ? 'Tuntas KKTP' : 'Perlu Penguatan'})
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                PG: {summary.pgOk}/20 · PG Kompleks: {summary.pgkOk}/10 · Menjodohkan: {summary.matchOk}/10 · Isian: {summary.isianOk}/10
                {serverSync?.message && ` · ${serverSync.message}`}
              </div>
              <div className="no-print" style={{ marginTop: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                  Simulasi Skor Uraian (0–100, bobot 25% untuk Cetak PDF lokal):
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  className="field-input"
                  style={{ width: '105px', minHeight: '2.2rem', padding: '0.25rem 0.55rem' }}
                  placeholder="cth: 85"
                  value={uraianScore ?? ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    onUpdateUraianScore?.(v === '' ? null : Math.max(0, Math.min(100, Number(v) || 0)));
                  }}
                />
                {hasPhpBackend() && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                    (Nilai resmi server diisi guru lewat menu <strong>Rekap Guru</strong>)
                  </span>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} className="no-print">
              <button type="button" className="btn primary" onClick={() => window.print()}>
                <Printer size={16} />
                <span>Cetak Laporan PDF</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setConfirmPending(false);
                  onResetEval();
                }}
              >
                <RotateCcw size={16} />
                <span>Ulangi Evaluasi</span>
              </button>
            </div>
          </div>
        )}

        <div className="sim-mode-bar no-print" role="tablist" aria-label="Pilih bagian soal evaluasi">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={section === s.id}
              className={`btn sim-mode-btn ${section === s.id ? 'primary' : ''}`}
              onClick={() => {
                sfx.click();
                setSection(s.id);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* ==================== BAGIAN A: PILIHAN GANDA ==================== */}
      {section === 'pg' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {PG_QUESTIONS.map((q) => {
            const picked = answers.pg?.[q.id];
            return (
              <div key={q.id} className="card tone-indigo">
                <div style={{ fontWeight: 600, marginBottom: '0.65rem' }}>
                  {q.id}. {q.q}
                </div>
                {q.blockSnapId && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <BlocklySnap presetId={q.blockSnapId} scale={0.95} />
                  </div>
                )}
                <div className="qcheck-opts">
                  {q.opts.map((opt, idx) => {
                    let cls = 'lkpd-chip';
                    if (submitted) {
                      if (idx === q.ans) cls += ' selected';
                    } else if (picked === idx) {
                      cls += ' selected';
                    }
                    const isWrongPicked = submitted && picked === idx && idx !== q.ans;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        style={
                          isWrongPicked
                            ? { borderColor: 'var(--err)', background: 'var(--err-soft)', color: '#991b1b' }
                            : submitted && idx === q.ans
                            ? { borderColor: 'var(--ok)', background: 'var(--ok-soft)', color: '#065f46' }
                            : undefined
                        }
                        disabled={submitted}
                        onClick={() => {
                          sfx.click();
                          onUpdateEvalAnswers('pg', q.id, idx);
                        }}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div style={{ marginTop: '0.6rem', padding: '0.55rem 0.75rem', borderRadius: '8px', background: 'var(--surface-muted)', fontSize: '0.84rem' }}>
                    <strong>Pembahasan:</strong> {q.explain}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== BAGIAN B: PG KOMPLEKS ==================== */}
      {section === 'pgk' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {PGK_QUESTIONS.map((q) => {
            const picked = Array.isArray(answers.pgk?.[q.id]) ? answers.pgk[q.id] : [];
            return (
              <div key={q.id} className="card tone-cyan">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.45rem' }}>
                  <span className="badge cyan">Pilih 2 Jawaban Tepat</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Terpilih: {picked.length}/2</span>
                </div>
                <div style={{ fontWeight: 600, marginBottom: '0.65rem' }}>
                  {q.id}. {q.q}
                </div>
                {q.blockSnapId && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <BlocklySnap presetId={q.blockSnapId} scale={0.95} />
                  </div>
                )}
                <div className="qcheck-opts">
                  {q.opts.map((opt, idx) => {
                    const active = picked.includes(idx);
                    const isTrueAns = q.ans.includes(idx);
                    let styleOverride;
                    if (submitted) {
                      if (isTrueAns) styleOverride = { borderColor: 'var(--ok)', background: 'var(--ok-soft)', color: '#065f46' };
                      else if (active) styleOverride = { borderColor: 'var(--err)', background: 'var(--err-soft)', color: '#991b1b' };
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`lkpd-chip ${active ? 'selected' : ''}`}
                        style={styleOverride}
                        disabled={submitted}
                        onClick={() => handleTogglePgk(q.id, idx)}
                      >
                        <strong>{String.fromCharCode(97 + idx)}.</strong>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div style={{ marginTop: '0.6rem', padding: '0.55rem 0.75rem', borderRadius: '8px', background: 'var(--surface-muted)', fontSize: '0.84rem' }}>
                    <strong>Kunci ({q.ans.map((i) => String.fromCharCode(97 + i)).join(' & ')}):</strong> {q.explain}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== BAGIAN C: MENJODOHKAN ==================== */}
      {section === 'match' && (
        <div className="card tone-cyan">
          <h3 style={{ marginTop: 0 }}>Pasangkan Pernyataan dengan Istilah yang Tepat</h3>
          <div className="tbl-wrap">
            <table className="mpi-tbl">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Pernyataan / Deskripsi</th>
                  <th>Pilih Jawaban</th>
                  {submitted && <th>Kunci</th>}
                </tr>
              </thead>
              <tbody>
                {MATCHING_ITEMS.map((m) => {
                  const val = answers.match?.[m.id] || '';
                  const isOk = val === m.ansKey;
                  return (
                    <tr key={m.id}>
                      <td className="mono">{m.id}</td>
                      <td className="match-prompt">{m.prompt}</td>
                      <td>
                        <select
                          className="field-input"
                          disabled={submitted}
                          value={val}
                          onChange={(e) => {
                            sfx.click();
                            onUpdateEvalAnswers('match', m.id, e.target.value);
                          }}
                        >
                          <option value="">-- Pilih --</option>
                          {MATCHING_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.key}. {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      {submitted && (
                        <td>
                          <span className={`badge ${isOk ? 'ok' : 'warn'}`}>
                            {m.ansKey}. {MATCHING_OPTIONS.find((o) => o.key === m.ansKey)?.label}
                          </span>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== BAGIAN D: ISIAN SINGKAT ==================== */}
      {section === 'isian' && (
        <div className="summary-grid">
          {ISIAN_QUESTIONS.map((q) => {
            const val = answers.isian?.[q.id] || '';
            const ok = submitted && isIsianCorrect(q, val);
            return (
              <div key={q.id} className="card tone-blue">
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {q.id}. {q.q}
                </div>
                <input
                  type="text"
                  className="field-input"
                  disabled={submitted}
                  placeholder="Ketik jawaban singkat..."
                  value={val}
                  onChange={(e) => onUpdateEvalAnswers('isian', q.id, e.target.value)}
                />
                {submitted && (
                  <div style={{ marginTop: '0.45rem' }}>
                    <span className={`badge ${ok ? 'ok' : 'warn'}`}>
                      Kunci: {q.displayAns}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== BAGIAN E: URAIAN ==================== */}
      {section === 'uraian' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {URAIAN_QUESTIONS.map((q) => (
            <div key={q.id} className="card tone-emerald">
              <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                {q.id}. {q.q}
              </div>
              <textarea
                rows={3}
                className="field-input"
                disabled={submitted}
                placeholder="Tuliskan penjelasan atau langkah algoritmamu..."
                value={answers.uraian?.[q.id] || ''}
                onChange={(e) => onUpdateEvalAnswers('uraian', q.id, e.target.value)}
              />
              {submitted && (
                <div style={{ marginTop: '0.55rem', padding: '0.65rem 0.85rem', borderRadius: '10px', background: 'var(--ok-soft)', fontSize: '0.84rem', whiteSpace: 'pre-line' }}>
                  <strong>Rubrik Pembahasan:</strong>
                  <br />
                  {q.rubric}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {confirmPending && !submitted && (
        <div
          className="card no-print"
          style={{
            background: 'var(--warn-soft)',
            borderColor: '#f59e0b',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
            <AlertCircle size={18} color="var(--warn)" />
            <span>
              Baru terisi <strong>{answeredCount}/55</strong> butir soal. Yakin ingin mengirim dan
              menghitung nilai sekarang?
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" disabled={submitting} onClick={executeSubmit}>
              Ya, Kirim Sekarang
            </button>
            <button type="button" className="btn" onClick={() => setConfirmPending(false)}>
              Lanjutkan Mengerjakan
            </button>
          </div>
        </div>
      )}

      <div className="exam-sticky-bar no-print">
        <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
          <strong>Progres Terisi:</strong> {answeredCount}/55 butir soal
        </div>
        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          {!submitted ? (
            <button type="button" className="btn primary" disabled={submitting} onClick={handleRequestSubmit}>
              <Send size={15} />
              <span>{submitting ? 'Menghitung...' : 'Kirim & Hitung Nilai'}</span>
            </button>
          ) : (
            <span className="badge ok">
              <CheckCircle2 size={15} />
              <span>Evaluasi Selesai</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
