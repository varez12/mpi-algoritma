import React, { useEffect, useState } from 'react';
import { Award, Clock, Flame, Play, RotateCcw, Zap } from 'lucide-react';
import { generateChallengeQuestion } from '../data/assessment';
import { sfx } from '../lib/sound';

export default function TantanganPage({ state, onFinishChallenge }) {
  const [mode, setMode] = useState(null); // 'quick60' | 'sprint10' | null
  const [question, setQuestion] = useState(null);
  const [picked, setPicked] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [mistakes, setMistakes] = useState([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (mode !== 'quick60' || finished) return undefined;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mode, finished]);

  useEffect(() => {
    if (finished && mode) {
      sfx.ok();
      onFinishChallenge?.(mode, score);
    }
  }, [finished, mode, score, onFinishChallenge]);

  const startMode = (nextMode) => {
    sfx.run();
    setMode(nextMode);
    setTimeLeft(60);
    setQIndex(1);
    setScore(0);
    setCombo(0);
    setCorrectCount(0);
    setTotalAnswered(0);
    setMistakes([]);
    setPicked(null);
    setFinished(false);
    setQuestion(generateChallengeQuestion());
  };

  const handleAnswer = (idx) => {
    if (picked !== null || finished || !question) return;
    setPicked(idx);
    const isOk = idx === question.ansIdx;
    setTotalAnswered((n) => n + 1);

    if (isOk) {
      sfx.ok();
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 10 + Math.min(20, (nextCombo - 1) * 3));
    } else {
      sfx.err();
      setCombo(0);
      setMistakes((prev) => [
        ...prev,
        {
          q: question.q,
          yours: question.opts[idx],
          right: question.opts[question.ansIdx],
          explain: question.explain,
        },
      ]);
    }
  };

  const nextQuestion = () => {
    sfx.click();
    if (mode === 'sprint10' && qIndex >= 10) {
      setFinished(true);
      return;
    }
    setQIndex((i) => i + 1);
    setPicked(null);
    setQuestion(generateChallengeQuestion());
  };

  if (!mode) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <section className="card content-head-card tone-amber" style={{ borderTop: '4px solid var(--warn)' }}>
          <div className="content-head-meta">
            <span className="badge warn">Latihan Refleks Tanpa Batas</span>
            <span className="badge">6 Topik Acak Dinamis</span>
          </div>
          <h2 className="content-head-title">Tantangan Cepat Algoritma &amp; Sistem Bilangan</h2>
          <p className="content-head-desc">
            Soal dibangkitkan secara acak setiap sesi: konversi Desimal–Biner–Heksadesimal, operator
            modulus, konversi suhu, kategori blok Scratch, hingga prediksi output blok logika.
          </p>
        </section>

        <section className="qc-record-strip">
          <div className="kpi-card tone-indigo">
            <div className="kpi-ico" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', border: '1.5px solid var(--accent-border)' }}>
              <Clock size={20} />
            </div>
            <div>
              <div className="kpi-val">{state.bestQuickScore || 0} pts</div>
              <div className="kpi-lbl">Rekor Kilat 60 Detik</div>
            </div>
          </div>
          <div className="kpi-card tone-emerald">
            <div className="kpi-ico" style={{ background: 'var(--ok-soft)', color: 'var(--ok)', border: '1.5px solid var(--ok-border)' }}>
              <Award size={20} />
            </div>
            <div>
              <div className="kpi-val">{state.bestSprintScore || 0} pts</div>
              <div className="kpi-lbl">Rekor Sprint 10 Soal</div>
            </div>
          </div>
          <div className="kpi-card tone-cyan">
            <div className="kpi-ico" style={{ background: 'var(--cyan-soft)', color: 'var(--cyan)', border: '1.5px solid var(--cyan-border)' }}>
              <Zap size={20} />
            </div>
            <div>
              <div className="kpi-val">{state.xp || 0} XP</div>
              <div className="kpi-lbl">Total Poin Pengalaman</div>
            </div>
          </div>
          <div className="kpi-card tone-amber">
            <div className="kpi-ico" style={{ background: 'var(--warn-soft)', color: 'var(--warn)', border: '1.5px solid var(--warn-border)' }}>
              <Flame size={20} />
            </div>
            <div>
              <div className="kpi-val">6 Topik</div>
              <div className="kpi-lbl">Generator Acak Dinamis</div>
            </div>
          </div>
        </section>

        <section className="two-col">
          <div className="card tone-indigo tone-hover">
            <span className="badge">Mode Kecepatan</span>
            <h3 style={{ margin: '0.45rem 0 0.25rem' }}>Kilat 60 Detik</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--muted)', marginBottom: '0.9rem' }}>
              Jawab soal sebanyak mungkin dalam waktu 60 detik. Kombo beruntun memberi bonus poin!
            </p>
            <button type="button" className="btn primary qc-start-btn" onClick={() => startMode('quick60')}>
              <Play size={16} />
              <span>Mulai Kilat 60 Detik</span>
            </button>
          </div>

          <div className="card tone-emerald tone-hover">
            <span className="badge ok">Mode Akurasi</span>
            <h3 style={{ margin: '0.45rem 0 0.25rem' }}>Sprint 10 Soal</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--muted)', marginBottom: '0.9rem' }}>
              Selesaikan 10 tantangan berturut-turut tanpa batas waktu dengan ulasan jawaban salah.
            </p>
            <button
              type="button"
              className="btn primary qc-start-btn"
              onClick={() => startMode('sprint10')}
            >
              <Play size={16} />
              <span>Mulai Sprint 10 Soal</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (finished) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <section className="card tone-emerald" style={{ textAlign: 'center' }}>
          <span className="badge ok">Sesi Tantangan Selesai</span>
          <h2 style={{ margin: '0.5rem 0 0.25rem' }}>Skor Akhir: {score} Poin</h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--muted)' }}>
            Benar {correctCount} dari {totalAnswered} soal terjawab.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="btn primary qc-start-btn" onClick={() => startMode(mode)}>
              <RotateCcw size={16} />
              <span>Main Lagi</span>
            </button>
            <button type="button" className="btn qc-exit-btn" onClick={() => setMode(null)}>
              Kembali ke Menu Tantangan
            </button>
          </div>
        </section>

        {mistakes.length > 0 && (
          <section className="card tone-rose">
            <h3 style={{ marginTop: 0 }}>Ulasan Jawaban yang Perlu Diperbaiki ({mistakes.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {mistakes.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.8rem',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '1.5px solid var(--rose-border)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{m.q}</div>
                  <div style={{ fontSize: '0.84rem', marginTop: '0.3rem' }}>
                    <span style={{ color: 'var(--err)' }}>Jawabanmu: {m.yours}</span> ·{' '}
                    <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Benar: {m.right}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.2rem' }}>{m.explain}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section className="card tone-indigo">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="badge" style={{ whiteSpace: 'nowrap' }}>{question?.tag}</span>
            <span className="badge cyan" style={{ whiteSpace: 'nowrap' }}>
              {mode === 'quick60' ? `Sisa Waktu: ${timeLeft}s` : `Soal ${qIndex}/10`}
            </span>
            {combo > 1 && <span className="badge warn" style={{ whiteSpace: 'nowrap' }}>🔥 Kombo ×{combo}</span>}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span className="badge ok" style={{ whiteSpace: 'nowrap' }}>Skor: {score}</span>
            <button type="button" className="btn qc-exit-btn" onClick={() => setMode(null)}>
              Keluar
            </button>
          </div>
        </div>

        <h3 style={{ margin: '0 0 1rem', fontSize: '1.12rem' }}>{question?.q}</h3>

        <div className="qc-answers">
          {question?.opts.map((opt, idx) => {
            let cls = 'qc-ans-btn';
            if (picked !== null) {
              if (idx === question.ansIdx) cls += ' correct';
              else if (idx === picked) cls += ' wrong';
            }
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                disabled={picked !== null}
                onClick={() => handleAnswer(idx)}
              >
                <strong style={{ minWidth: '1.4rem' }}>{String.fromCharCode(65 + idx)}.</strong>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div
            style={{
              marginTop: '0.9rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              padding: '0.85rem',
              borderRadius: '12px',
              background: '#ffffff',
              border: '1.5px solid var(--blue-border)',
            }}
          >
            <div style={{ fontSize: '0.86rem', color: 'var(--muted)', flex: '1 1 260px' }}>
              <strong>Pembahasan:</strong> {question.explain}
            </div>
            <button type="button" className="btn primary" onClick={nextQuestion}>
              {mode === 'sprint10' && qIndex >= 10 ? 'Lihat Hasil Akhir' : 'Soal Berikutnya →'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
