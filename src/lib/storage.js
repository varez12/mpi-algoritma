const STORAGE_KEY = 'mpi_algoritma_k9_v1';

const DEFAULT_QUIZ_PROGRESS = {
  idx: 0,
  picked: null,
  score: 0,
  correctCount: 0,
  done: false,
};

const DEFAULT_STATE = {
  xp: 0,
  streak: 0,
  completedModules: {},
  completedTasks: {},
  blocksRunCount: 0,
  pemantikPicks: {},
  deepLabsDone: {},
  solvedBugs: {},
  missionsDone: {},
  deepReflections: {},
  encounteredTraps: {},
  aktivitas1: {},
  aktivitas2: {},
  aktivitas3Func: {},
  aktivitas3Num: {},
  refleksi: {},
  evalAnswers: { pg: {}, pgk: {}, match: {}, isian: {}, uraian: {} },
  evalSubmitted: false,
  evalScore: null,
  evalUraianScore: null,
  evalServerSync: null,
  bestQuizScore: 0,
  quizProgress: { ...DEFAULT_QUIZ_PROGRESS },
  studentName: '',
  studentClass: 'IX',
  bestQuickScore: 0,
  bestSprintScore: 0,
  soundEnabled: true,
};

function cloneValue(val) {
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(val);
    } catch {
      // Fallback below
    }
  }
  return JSON.parse(JSON.stringify(val));
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneValue(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...cloneValue(DEFAULT_STATE),
      ...parsed,
      evalAnswers: {
        ...cloneValue(DEFAULT_STATE.evalAnswers),
        ...(parsed?.evalAnswers || {}),
      },
      quizProgress: {
        ...cloneValue(DEFAULT_QUIZ_PROGRESS),
        ...(parsed?.quizProgress || {}),
      },
    };
  } catch {
    return cloneValue(DEFAULT_STATE);
  }
}

export function saveState(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private mode issues gracefully
  }
}

export function hasStudentProgress(state) {
  if (!state) return false;
  if ((state.xp || 0) > 0 || (state.streak || 0) > 0 || (state.blocksRunCount || 0) > 0) return true;
  if ((state.bestQuizScore || 0) > 0 || (state.bestQuickScore || 0) > 0 || (state.bestSprintScore || 0) > 0) {
    return true;
  }
  if (state.evalSubmitted || Boolean(state.studentName?.trim())) return true;
  const objKeys = [
    state.completedModules,
    state.completedTasks,
    state.pemantikPicks,
    state.deepLabsDone,
    state.solvedBugs,
    state.missionsDone,
    state.deepReflections,
    state.encounteredTraps,
    state.aktivitas1,
    state.aktivitas2,
    state.aktivitas3Func,
    state.aktivitas3Num,
    state.refleksi,
  ];
  if (objKeys.some((obj) => obj && Object.keys(obj).length > 0)) return true;
  const evalSec = state.evalAnswers || {};
  if (Object.values(evalSec).some((sec) => sec && Object.keys(sec).length > 0)) return true;
  if ((state.quizProgress?.idx || 0) > 0 || (state.quizProgress?.score || 0) > 0 || state.quizProgress?.done) {
    return true;
  }
  return false;
}

export function resetAllProgress(preserveSoundEnabled = true) {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  const fresh = cloneValue(DEFAULT_STATE);
  fresh.soundEnabled = Boolean(preserveSoundEnabled);
  return fresh;
}
