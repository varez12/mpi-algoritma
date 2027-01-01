import React, { useState } from 'react';
import { Award, ChevronDown, ChevronUp, ClipboardCheck, RotateCcw, ShieldAlert, Trophy, Zap } from 'lucide-react';
import BlocklySnap from '../components/BlocklySnap';
import EvaluasiPage from './EvaluasiPage';
import TantanganPage from './TantanganPage';
import { KKTP_THRESHOLD, QUIZ_10_QUESTIONS } from '../data/assessment';
import { sfx } from '../lib/sound';

const QUIZ_MODES = [
  {
    id: 'instant',
    tone: 'indigo',
    label: '1. Kuis Latihan (10 Soal)',
    sub: '10 soal · Pembahasan seketika',
    Icon: Award,
  },
  {
    id: 'tantangan',
    tone: 'amber',
    label: '2. Tantangan Cepat',
    sub: 'Kilat 60 detik & Sprint 10',
    Icon: Zap,
  },
  {
    id: 'evaluasi',
    tone: 'violet',
    label: '3. Evaluasi Akhir (55 Soal)',
    sub: `KKTP ${KKTP_THRESHOLD} · Laporan PDF`,
    Icon: ClipboardCheck,
  },
];

export default function KuisPage({
  activeMode,
  onSelectMode,
  state,
  onUpdateQuizProgress,
  onResetQuiz,
  onFinishQuiz,
  onFinishChallenge,
  onUpdateEvalAnswers,
  onUpdateStudentInfo,
  onUpdateUraianScore,
  onSubmitEval,
  onResetEval,
  onOpenRecap,
  onTrapEncounter,
}) {
  const qp = state.quizProgress || { idx: 0, picked: null, score: 0, correctCount: 0, done: false };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeModeObj = QUIZ_MODES.find((m) => m.id === activeMode) || QUIZ_MODES[0];
  const ActiveModeIcon = activeModeObj.Icon;
  const idx = Math.min(QUIZ_10_QUESTIONS.length - 1, Math.max(0, qp.idx || 0));
  const picked = qp.picked ?? null;
  const score = qp.score || 0;
  const correctCount = qp.correctCount || 0;
  const done = Boolean(qp.done);

  const q = QUIZ_10_QUESTIONS[idx];

  const handlePick = (optIdx) => {
    if (picked !== null || done) return;
    const isOk = optIdx === q.ans;
    if (isOk) {
      sfx.ok();
    } else {
      sfx.err();
      if (q.trapAlert) onTrapEncounter?.(q.trapAlert);
    }
    onUpdateQuizProgress?.({
      ...qp,
      picked: optIdx,
      score: isOk ? score + 10 : score,
      correctCount: isOk ? correctCount + 1 : correctCount,
    });
  };

  const handleNext = () => {
    sfx.click();
    if (idx + 1 >= QUIZ_10_QUESTIONS.length) {
      onUpdateQuizProgress?.({
        ...qp,
        done: true,
      });
      onFinishQuiz?.(score);
      return;
    }
    onUpdateQuizProgress?.({
      ...qp,
      idx: idx + 1,
      picked: null,
    });
  };

  const handleRestart = () => {
    sfx.run();
    onResetQuiz?.();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <header className="m1-section-head no-print">
        <div className="m1-head-main">
          <span className="badge">
            <Award size={13} />
            <span>Asesmen &amp; Evaluasi</span>
          </span>
          <h2>Kuis Latihan, Tantangan &amp; Evaluasi</h2>
        </div>
        <p>Latihan instan, tantangan cepat &amp; asesmen PDF.</p>
      </header>

      <div className="m1-materi-shell">
        <div className="no-print" style={{ minWidth: 0 }}>
          <button
            type="button"
            className={`ms-mobile-trigger tone-${activeModeObj.tone || 'indigo'}`}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              sfx.click();
              setMobileMenuOpen((v) => !v);
            }}
          >
            <span className="ms-mobile-trigger-left">
              <span className="ms-num" aria-hidden="true">
                <ActiveModeIcon size={14} />
              </span>
              <span className="ms-mobile-trigger-title">{activeModeObj.label}</span>
            </span>
            <span className="ms-mobile-trigger-action">
              <span>{mobileMenuOpen ? 'Tutup' : 'Ganti Mode'}</span>
              {mobileMenuOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </span>
          </button>

          <aside className={`mod-sidebar ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Pilih mode asesmen">
            <div className="ms-sidebar-head">
              <span>Mode Asesmen</span>
              <small>{QUIZ_MODES.length} Mode</small>
            </div>
            {QUIZ_MODES.map(({ id, tone, label, sub, Icon }) => {
              let statusSub = sub;
              if (id === 'instant' && state.bestQuizScore > 0) {
                statusSub = `Rekor: ${state.bestQuizScore}/100`;
              } else if (id === 'tantangan') {
                const bestChallenge = Math.max(state.bestQuickScore || 0, state.bestSprintScore || 0);
                if (bestChallenge > 0) statusSub = `Rekor: ${bestChallenge} pts`;
              } else if (id === 'evaluasi' && state.evalSubmitted && state.evalScore !== null) {
                statusSub = `Skor: ${state.evalScore}/100`;
              }
              return (
                <button
                  key={id}
                  type="button"
                  className={`ms-item ${activeMode === id ? `active tone-${tone}` : ''}`}
                  onClick={() => {
                    sfx.click();
                    setMobileMenuOpen(false);
                    onSelectMode(id);
                  }}
                >
                  <span className="ms-num" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <span className="ms-meta">
                    <b>{label}</b>
                    <small>{statusSub}</small>
                  </span>
                </button>
              );
            })}
          </aside>
        </div>

        <div className="mod-content">
          {/* ==================== MODE 1: KUIS LATIHAN 10 SOAL (PERSISTEN) ==================== */}
          {activeMode === 'instant' && (
            <section className="card content-head-card tone-indigo" style={{ borderTop: '4px solid var(--accent)' }}>
              <div className="content-head-meta">
                <span className="badge">Kuis Latihan · Pembahasan Seketika</span>
                <span className="badge ok">Rekor Terbaik: {state.bestQuizScore || 0}/100</span>
              </div>
              <h2 className="content-head-title">Kuis Latihan 10 Soal</h2>
              <p className="content-head-desc">
                Jawab soal satu per satu, cek alasan jika terjebak miskonsepsi, dan raih skor minimal KKTP {KKTP_THRESHOLD}.
              </p>

              <div className="content-head-body">
          {!done ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="badge" style={{ whiteSpace: 'nowrap' }}>
                    Soal {idx + 1}/{QUIZ_10_QUESTIONS.length}
                  </span>
                  <span className="badge cyan">{q.topic}</span>
                </div>
                <span className="badge ok" style={{ whiteSpace: 'nowrap' }}>
                  Skor: {score}
                </span>
              </div>

              <h3 style={{ margin: '0 0 0.85rem', fontSize: '1.1rem', lineHeight: 1.45 }}>
                {q.q}
              </h3>

              {q.blockSnapId && (
                <div style={{ marginBottom: '0.9rem' }}>
                  <BlocklySnap presetId={q.blockSnapId} scale={0.95} />
                </div>
              )}

              <div className="qc-answers">
                {q.opts.map((opt, optIdx) => {
                  let cls = 'qc-ans-btn';
                  if (picked !== null) {
                    if (optIdx === q.ans) cls += ' correct';
                    else if (optIdx === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      className={cls}
                      disabled={picked !== null}
                      onClick={() => handlePick(optIdx)}
                    >
                      <strong style={{ minWidth: '1.35rem' }}>{String.fromCharCode(65 + optIdx)}.</strong>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div
                  style={{
                    marginTop: '0.95rem',
                    padding: '0.85rem 0.95rem',
                    borderRadius: '12px',
                    background: picked === q.ans ? 'var(--ok-soft)' : 'var(--warn-soft)',
                    border: `1px solid ${picked === q.ans ? '#a7f3d0' : '#fde68a'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ fontSize: '0.86rem', color: 'var(--text)', flex: '1 1 260px' }}>
                    {picked !== q.ans && q.trapReasons?.[picked] && (
                      <div style={{ marginBottom: '0.45rem', color: '#991b1b' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, marginBottom: '0.15rem' }}>
                          <ShieldAlert size={15} />
                          <span>{q.trapAlert || 'Awas Jebakan!'}</span>
                        </div>
                        <div>{q.trapReasons[picked]}</div>
                      </div>
                    )}
                    <strong>Pembahasan:</strong> {q.explain}
                  </div>
                  <button type="button" className="btn primary" onClick={handleNext}>
                    {idx + 1 >= QUIZ_10_QUESTIONS.length
                      ? 'Lihat Hasil Akhir'
                      : 'Lanjut ke Soal Berikutnya →'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
              <div className="m1-hero-orb" style={{ width: '4.6rem', height: '4.6rem', marginBottom: '0.75rem' }} aria-hidden="true">
                <Trophy size={26} />
              </div>
              <span className={`badge ${score >= KKTP_THRESHOLD ? 'ok' : 'warn'}`}>
                {score >= KKTP_THRESHOLD ? `Tuntas KKTP (≥ ${KKTP_THRESHOLD})` : `Perlu Penguatan (< ${KKTP_THRESHOLD})`}
              </span>
              <h2 style={{ margin: '0.5rem 0 0.25rem' }}>Skor Akhir Kuis: {score}/100</h2>
              <p style={{ margin: '0 0 1.1rem', color: 'var(--muted)' }}>
                Benar {correctCount} dari {QUIZ_10_QUESTIONS.length} soal · Rekor terbaik:{' '}
                <strong>{Math.max(state.bestQuizScore || 0, score)}/100</strong>
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn primary" onClick={handleRestart}>
                  <RotateCcw size={16} />
                  <span>Ulangi Kuis</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    sfx.click();
                    onSelectMode('tantangan');
                  }}
                >
                  <Zap size={16} />
                  <span>Coba Tantangan Cepat</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    sfx.click();
                    onSelectMode('evaluasi');
                  }}
                >
                  <ClipboardCheck size={16} />
                  <span>Buka Evaluasi Akhir PDF</span>
                </button>
              </div>
            </div>
          )}
              </div>
        </section>
      )}

      {/* ==================== MODE 2: TANTANGAN CEPAT ==================== */}
      {activeMode === 'tantangan' && (
        <TantanganPage state={state} onFinishChallenge={onFinishChallenge} />
      )}

      {/* ==================== MODE 3: EVALUASI AKHIR 55 SOAL & PDF ==================== */}
      {activeMode === 'evaluasi' && (
        <EvaluasiPage
          state={state}
          onUpdateEvalAnswers={onUpdateEvalAnswers}
          onUpdateStudentInfo={onUpdateStudentInfo}
          onUpdateUraianScore={onUpdateUraianScore}
          onSubmitEval={onSubmitEval}
          onResetEval={onResetEval}
          onOpenRecap={onOpenRecap}
        />
      )}
        </div>
      </div>
    </div>
  );
}
