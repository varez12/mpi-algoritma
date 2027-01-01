import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import PetunjukModal from './components/PetunjukModal';
import ResetProgressModal from './components/ResetProgressModal';
import TeacherRecapModal from './components/TeacherRecapModal';
import TopBar from './components/TopBar';
import BerandaPage from './pages/BerandaPage';
import TujuanPage from './pages/TujuanPage';
import { KKTP_THRESHOLD } from './data/assessment';
import { installGlobalAudioUnlock, setSoundEnabled, sfx } from './lib/sound';
import { hasStudentProgress, loadState, resetAllProgress, saveState } from './lib/storage';
import { stopSpeech } from './lib/tts';

function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      const mod = await importer();
      try {
        window.sessionStorage.removeItem('mpi_chunk_reload_once');
      } catch {
        // Ignore
      }
      return mod;
    } catch (err) {
      try {
        const key = 'mpi_chunk_reload_once';
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, '1');
          window.location.reload();
          return new Promise(() => {});
        }
      } catch {
        // Ignore
      }
      throw err;
    }
  });
}

const MateriPage = lazyWithRetry(() => import('./pages/MateriPage'));
const SimulasiPage = lazyWithRetry(() => import('./pages/SimulasiPage'));
const KuisPage = lazyWithRetry(() => import('./pages/KuisPage'));

class MpiErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kendala saat menampilkan halaman.',
    };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="card tone-rose" style={{ maxWidth: '38rem', margin: '1.5rem auto', textAlign: 'center' }}>
        <span className="badge rose">Pemulihan Tampilan</span>
        <h2 style={{ margin: '0.5rem 0 0.3rem' }}>Halaman Perlu Dimuat Ulang</h2>
        <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
          {this.state.message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn primary"
            onClick={() => window.location.reload()}
          >
            Muat Ulang Halaman
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              this.props.onRecoverHome?.();
            }}
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }
}

function celebrate() {
  try {
    confetti({ particleCount: 55, spread: 68, origin: { y: 0.72 } });
  } catch {
    // Ignore confetti error in headless environments
  }
}

const VALID_TABS = new Set(['beranda', 'tujuan', 'materi', 'simulasi', 'kuis']);
const VALID_MODULES = new Set(['A', 'F', 'B', 'C', 'D', 'E', 'R']);
const VALID_SIM_SCENARIOS = new Set(['sandbox', 'minigame', 'ifelse', 'numeric', 'modular', 'gravity', 'temp', 'converter']);
const VALID_QUIZ_MODES = new Set(['instant', 'tantangan', 'evaluasi']);
function parseHashRoute(hashStr = typeof window !== 'undefined' ? window.location.hash : '') {
  const clean = String(hashStr || '').replace(/^#\/?/, '').trim();
  const [rawTab = '', arg1 = '', arg2 = ''] = clean.split('/');
  const tab = VALID_TABS.has(rawTab) ? rawTab : 'beranda';
  const module = VALID_MODULES.has(arg1) ? arg1 : 'A';
  let decodedArg2 = arg2;
  try {
    decodedArg2 = decodeURIComponent(arg2);
  } catch {
    decodedArg2 = arg2;
  }
  const simScenario = tab === 'simulasi' && VALID_SIM_SCENARIOS.has(arg1) ? arg1 : 'minigame';
  const simPreset = tab === 'simulasi' && decodedArg2 ? decodedArg2 : 'k1-minigame';
  const quizMode = tab === 'kuis' && VALID_QUIZ_MODES.has(arg1) ? arg1 : 'instant';
  return { tab, module, simScenario, simPreset, quizMode };
}

function buildHashRoute({ tab, module, simScenario, simPreset, quizMode }) {
  if (tab === 'materi') {
    return `#materi/${module}`;
  }
  if (tab === 'simulasi') {
    return `#simulasi/${simScenario}/${encodeURIComponent(simPreset || 'k1-minigame')}`;
  }
  if (tab === 'kuis') {
    return `#kuis/${quizMode}`;
  }
  return `#${tab}`;
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [initialRoute] = useState(() => parseHashRoute());
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [activeModule, setActiveModule] = useState(initialRoute.module);
  const [activeSimScenario, setActiveSimScenario] = useState(initialRoute.simScenario);
  const [activeSimPreset, setActiveSimPreset] = useState(initialRoute.simPreset);
  const [activeQuizMode, setActiveQuizMode] = useState(initialRoute.quizMode);
  const [guideOpen, setGuideOpen] = useState(false);
  const [recapOpen, setRecapOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);
  const [sessionNonce, setSessionNonce] = useState(0);

  const hasProgress = useMemo(() => hasStudentProgress(state), [state]);

  useEffect(() => {
    installGlobalAudioUnlock();
    setSoundEnabled(state.soundEnabled !== false);
    const onHashChange = () => {
      const next = parseHashRoute();
      stopSpeech();
      setActiveTab(next.tab);
      setActiveModule(next.module);
      setActiveSimScenario(next.simScenario);
      setActiveSimPreset(next.simPreset);
      setActiveQuizMode(next.quizMode);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    const nextHash = buildHashRoute({
      tab: activeTab,
      module: activeModule,
      simScenario: activeSimScenario,
      simPreset: activeSimPreset,
      quizMode: activeQuizMode,
    });
    if (window.location.hash !== nextHash) {
      try {
        window.history.replaceState(null, '', nextHash);
      } catch {
        window.location.hash = nextHash;
      }
    }
  }, [activeTab, activeModule, activeSimScenario, activeSimPreset, activeQuizMode]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (hasProgress && resetNotice) {
      setResetNotice(false);
    }
  }, [hasProgress, resetNotice]);

  useEffect(() => {
    if (!resetNotice) return undefined;
    const t = window.setTimeout(() => setResetNotice(false), 6000);
    return () => window.clearTimeout(t);
  }, [resetNotice]);

  const handleSelectTab = (tabId) => {
    stopSpeech();
    setActiveTab(tabId);
    try {
      window.scrollTo?.({ top: 0, behavior: 'auto' });
    } catch {
      // Ignore
    }
  };

  const handleToggleSound = () => {
    const next = !(state.soundEnabled !== false);
    setSoundEnabled(next);
    if (next) sfx.click();
    setState((prev) => ({ ...prev, soundEnabled: next }));
  };

  const handleOpenModule = (modId) => {
    stopSpeech();
    setActiveModule(modId);
    setActiveTab('materi');
  };

  const handleOpenSimulation = (scenario = 'sandbox', preset = 'k2-blockly-ifelse') => {
    stopSpeech();
    setActiveSimScenario(scenario);
    if (preset) setActiveSimPreset(preset);
    setActiveTab('simulasi');
  };

  const handleOpenQuizMode = (mode = 'instant') => {
    stopSpeech();
    setActiveQuizMode(mode);
    setActiveTab('kuis');
  };

  const handleCompleteTask = useCallback((taskId, modId) => {
    setState((prev) => {
      const alreadyTask = Boolean(prev.completedTasks?.[taskId]);
      const alreadyMod = Boolean(prev.completedModules?.[modId]);
      if (!alreadyMod) celebrate();
      return {
        ...prev,
        xp: prev.xp + (alreadyTask ? 0 : 25),
        streak: alreadyTask ? prev.streak : prev.streak + 1,
        completedTasks: { ...prev.completedTasks, [taskId]: true },
        completedModules: { ...prev.completedModules, [modId]: true },
      };
    });
  }, []);

  const handleBlockRun = useCallback((_presetId, res) => {
    setState((prev) => {
      const missionId = res?.missionPassed && res?.missionId ? res.missionId : null;
      const newMission = missionId && !prev.missionsDone?.[missionId];
      if (newMission) celebrate();
      return {
        ...prev,
        blocksRunCount: (prev.blocksRunCount || 0) + 1,
        xp: prev.xp + (newMission ? 25 : 5),
        missionsDone: missionId
          ? { ...(prev.missionsDone || {}), [missionId]: true }
          : prev.missionsDone,
      };
    });
  }, []);

  const handlePickPemantik = useCallback((modId, idx) => {
    setState((prev) => {
      const firstPick = prev.pemantikPicks?.[modId] === undefined;
      return {
        ...prev,
        xp: prev.xp + (firstPick ? 10 : 0),
        pemantikPicks: { ...(prev.pemantikPicks || {}), [modId]: idx },
      };
    });
  }, []);

  const handleCompleteDeepLab = useCallback((modId) => {
    setState((prev) => {
      const already = Boolean(prev.deepLabsDone?.[modId]);
      return {
        ...prev,
        xp: prev.xp + (already ? 0 : 15),
        deepLabsDone: { ...(prev.deepLabsDone || {}), [modId]: true },
      };
    });
  }, []);

  const handleSolveBug = useCallback((modId) => {
    setState((prev) => {
      const already = Boolean(prev.solvedBugs?.[modId]);
      if (!already) celebrate();
      return {
        ...prev,
        xp: prev.xp + (already ? 0 : 15),
        solvedBugs: { ...(prev.solvedBugs || {}), [modId]: true },
      };
    });
  }, []);

  const handleSaveDeepReflection = useCallback((modId, val) => {
    setState((prev) => ({
      ...prev,
      deepReflections: { ...(prev.deepReflections || {}), [modId]: val },
    }));
  }, []);

  const handleTrapEncounter = useCallback((trapLabel) => {
    if (!trapLabel) return;
    setState((prev) => ({
      ...prev,
      encounteredTraps: { ...(prev.encounteredTraps || {}), [trapLabel]: true },
    }));
  }, []);

  const handleSaveTextAnswer = useCallback((bucket, key, val) => {
    setState((prev) => ({
      ...prev,
      [bucket]: { ...(prev[bucket] || {}), [key]: val },
    }));
  }, []);

  const handleSaveReflection = useCallback((idx, val) => {
    setState((prev) => ({
      ...prev,
      refleksi: { ...(prev.refleksi || {}), [idx]: val },
    }));
  }, []);

  const handleUpdateEvalAnswers = useCallback((section, qId, val) => {
    setState((prev) => ({
      ...prev,
      evalAnswers: {
        ...(prev.evalAnswers || {}),
        [section]: { ...(prev.evalAnswers?.[section] || {}), [qId]: val },
      },
    }));
  }, []);

  const handleUpdateStudentInfo = useCallback((field, val) => {
    setState((prev) => ({
      ...prev,
      [field]: val,
    }));
  }, []);

  const handleUpdateUraianScore = useCallback((val) => {
    setState((prev) => ({
      ...prev,
      evalUraianScore: val,
    }));
  }, []);

  const handleSubmitEval = useCallback((score, syncMeta = null) => {
    if (score >= KKTP_THRESHOLD) celebrate();
    setState((prev) => ({
      ...prev,
      evalSubmitted: true,
      evalScore: score,
      evalServerSync: syncMeta,
      xp: prev.xp + (prev.evalSubmitted ? 0 : Math.max(20, Math.round(score / 2))),
    }));
  }, []);

  const handleResetEval = useCallback(() => {
    sfx.click();
    setState((prev) => ({
      ...prev,
      evalSubmitted: false,
      evalScore: null,
      evalUraianScore: null,
      evalServerSync: null,
      evalAnswers: { pg: {}, pgk: {}, match: {}, isian: {}, uraian: {} },
    }));
  }, []);

  const handleUpdateQuizProgress = useCallback((nextProgress) => {
    setState((prev) => ({
      ...prev,
      quizProgress: nextProgress,
    }));
  }, []);

  const handleResetQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      quizProgress: { idx: 0, picked: null, score: 0, correctCount: 0, done: false },
    }));
  }, []);

  const handleFinishQuiz = useCallback((score) => {
    if (score >= KKTP_THRESHOLD) celebrate();
    setState((prev) => ({
      ...prev,
      xp: prev.xp + Math.max(10, Math.round(score / 3)),
      bestQuizScore: Math.max(prev.bestQuizScore || 0, score),
    }));
  }, []);

  const handleFinishChallenge = useCallback((mode, score) => {
    setState((prev) => ({
      ...prev,
      xp: prev.xp + Math.round(score / 4),
      bestQuickScore: mode === 'quick60' ? Math.max(prev.bestQuickScore || 0, score) : prev.bestQuickScore,
      bestSprintScore: mode === 'sprint10' ? Math.max(prev.bestSprintScore || 0, score) : prev.bestSprintScore,
    }));
  }, []);

  const handleConfirmReset = useCallback(() => {
    stopSpeech();
    sfx.ok();
    setState((prev) => resetAllProgress(prev.soundEnabled !== false));
    setResetModalOpen(false);
    setGuideOpen(false);
    setRecapOpen(false);
    setActiveTab('beranda');
    setActiveModule('A');
    setActiveSimScenario('minigame');
    setActiveSimPreset('k1-minigame');
    setActiveQuizMode('instant');
    setSessionNonce((n) => n + 1);
    setResetNotice(true);
    try {
      window.scrollTo?.({ top: 0, behavior: 'auto' });
    } catch {
      // Ignore
    }
  }, []);

  return (
    <div className="mpi-root">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        xp={state.xp || 0}
        streak={state.streak || 0}
        hasProgress={hasProgress}
        onRequestReset={() => setResetModalOpen(true)}
        soundOn={state.soundEnabled !== false}
        onToggleSound={handleToggleSound}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main className="mpi-main" key={sessionNonce}>
        <MpiErrorBoundary onRecoverHome={() => setActiveTab('beranda')}>
        <Suspense fallback={<div className="card">Memuat modul interaktif...</div>}>
          {activeTab === 'beranda' && (
            <BerandaPage
              state={state}
              hasProgress={hasProgress}
              resetNotice={resetNotice}
              onDismissResetNotice={() => setResetNotice(false)}
              onRequestReset={() => setResetModalOpen(true)}
              onOpenModule={handleOpenModule}
              onOpenQuizMode={handleOpenQuizMode}
              onOpenGuide={() => setGuideOpen(true)}
            />
          )}
          {activeTab === 'tujuan' && (
            <TujuanPage onGoToMateri={() => handleOpenModule('A')} />
          )}
          {activeTab === 'materi' && (
            <MateriPage
              activeModule={activeModule}
              onSelectModule={handleOpenModule}
              state={state}
              onCompleteTask={handleCompleteTask}
              onSaveTextAnswer={handleSaveTextAnswer}
              onSaveReflection={handleSaveReflection}
              onPickPemantik={handlePickPemantik}
              onCompleteDeepLab={handleCompleteDeepLab}
              onSolveBug={handleSolveBug}
              onSaveDeepReflection={handleSaveDeepReflection}
              onTrapEncounter={handleTrapEncounter}
              onOpenSimulation={handleOpenSimulation}
            />
          )}
          {activeTab === 'simulasi' && (
            <SimulasiPage
              activeScenario={activeSimScenario}
              onSelectScenario={setActiveSimScenario}
              activePreset={activeSimPreset}
              onSelectPreset={setActiveSimPreset}
              onBlockRun={handleBlockRun}
              onOpenModule={handleOpenModule}
              onGoToKuis={() => handleOpenQuizMode('instant')}
            />
          )}
          {activeTab === 'kuis' && (
            <KuisPage
              activeMode={activeQuizMode}
              onSelectMode={setActiveQuizMode}
              state={state}
              onUpdateQuizProgress={handleUpdateQuizProgress}
              onResetQuiz={handleResetQuiz}
              onFinishQuiz={handleFinishQuiz}
              onFinishChallenge={handleFinishChallenge}
              onUpdateEvalAnswers={handleUpdateEvalAnswers}
              onUpdateStudentInfo={handleUpdateStudentInfo}
              onUpdateUraianScore={handleUpdateUraianScore}
              onSubmitEval={handleSubmitEval}
              onResetEval={handleResetEval}
              onTrapEncounter={handleTrapEncounter}
              onOpenRecap={() => setRecapOpen(true)}
            />
          )}
        </Suspense>
        </MpiErrorBoundary>
      </main>

      <PetunjukModal open={guideOpen} onClose={() => setGuideOpen(false)} />
      <TeacherRecapModal open={recapOpen} onClose={() => setRecapOpen(false)} />
      <ResetProgressModal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirmReset={handleConfirmReset}
        state={state}
      />

      <footer className="no-print" style={{ padding: '0.85rem 1.4rem', textAlign: 'center', fontSize: '0.78rem', color: 'var(--muted)' }}>
        Media Pembelajaran Interaktif · Informatika Kelas IX (Algoritma &amp; Pemrograman) ·{' '}
        <button
          type="button"
          style={{ border: 'none', background: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
          onClick={() => {
            sfx.click();
            setGuideOpen(true);
          }}
        >
          Petunjuk
        </button>
        {' · '}
        <button
          type="button"
          style={{ border: 'none', background: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
          onClick={() => {
            sfx.click();
            setRecapOpen(true);
          }}
        >
          Rekap Guru
        </button>
        {' · '}
        <button
          type="button"
          style={{ border: 'none', background: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
          onClick={() => {
            sfx.click();
            setResetModalOpen(true);
          }}
        >
          Reset Poin &amp; Siswa Baru
        </button>
      </footer>
    </div>
  );
}
