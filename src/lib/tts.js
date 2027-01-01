export function isTtsSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopSpeech() {
  try {
    if (isTtsSupported()) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore speechSynthesis cancel errors
  }
}

export function speakId(text, onEnd) {
  try {
    if (!isTtsSupported()) return false;
    window.speechSynthesis.cancel();
    const clean = String(text || '').trim();
    if (!clean) return false;
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'id-ID';
    u.rate = 0.96;
    if (typeof onEnd === 'function') {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}
