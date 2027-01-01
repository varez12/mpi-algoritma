let audioCtx = null;
let masterComp = null;
let unlocked = false;
let soundEnabled = true;

export function setSoundEnabled(val) {
  soundEnabled = Boolean(val);
}

export function isSoundEnabled() {
  return soundEnabled;
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
    masterComp = audioCtx.createDynamicsCompressor();
    masterComp.threshold.setValueAtTime(-16, audioCtx.currentTime);
    masterComp.ratio.setValueAtTime(6, audioCtx.currentTime);
    masterComp.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function installGlobalAudioUnlock() {
  if (unlocked || typeof window === 'undefined') return;
  unlocked = true;
  const unlock = () => {
    getContext();
  };
  ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => {
    window.addEventListener(ev, unlock, { capture: true, passive: true, once: true });
  });
}

function playTone(freq, dur = 0.08, type = 'sine', vol = 0.14, delay = 0) {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx || !masterComp) return;
  try {
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(masterComp);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch {
    // Ignore audio context edge errors
  }
}

export const sfx = {
  click() {
    playTone(540, 0.045, 'triangle', 0.09);
  },
  run() {
    playTone(440, 0.07, 'sine', 0.11, 0);
    playTone(660, 0.09, 'sine', 0.12, 0.055);
  },
  ok() {
    playTone(523.25, 0.08, 'triangle', 0.14, 0);
    playTone(659.25, 0.08, 'triangle', 0.14, 0.07);
    playTone(783.99, 0.14, 'triangle', 0.16, 0.14);
  },
  err() {
    playTone(230, 0.11, 'sawtooth', 0.09, 0);
    playTone(185, 0.14, 'sawtooth', 0.08, 0.09);
  },
  bounce() {
    playTone(320, 0.05, 'sine', 0.1);
  },
};
