let audioCtx: AudioContext | null = null;
let cachedSpanishVoice: SpeechSynthesisVoice | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function pickSpanishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  // Prefer warm Latin American / Mexican / US Spanish voices first, then Spain
  const priorities = [
    (v: SpeechSynthesisVoice) =>
      v.lang.toLowerCase().startsWith('es-mx') && /female|paulina|sabina|angelica|dalia|google/i.test(v.name),
    (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith('es-mx'),
    (v: SpeechSynthesisVoice) =>
      v.lang.toLowerCase().startsWith('es-us') && /female|google|sofia|paloma/i.test(v.name),
    (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith('es-us'),
    (v: SpeechSynthesisVoice) =>
      v.lang.toLowerCase().startsWith('es-') && /google|monica|helena|paulina|sabina|laura/i.test(v.name),
    (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith('es'),
  ];

  for (const match of priorities) {
    const found = voices.find(match);
    if (found) {
      cachedSpanishVoice = found;
      return found;
    }
  }
  return null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickSpanishVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedSpanishVoice = null;
    pickSpanishVoice();
  };
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakSpanish(
  text: string,
  enabled = true,
  options?: { rate?: number; pitch?: number }
): void {
  if (!enabled) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = cachedSpanishVoice ?? pickSpanishVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-MX';
    }
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = options?.pitch ?? 1.08;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on restricted devices
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  startTime = 0,
  volume = 0.14
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPop(enabled = true): void {
  if (!enabled) return;
  playTone(540, 0.08, 'sine', 0, 0.09);
  playTone(720, 0.09, 'sine', 0.04, 0.06);
}

export function playSuccess(enabled = true): void {
  if (!enabled) return;
  playTone(523.25, 0.16, 'triangle', 0, 0.14); // C5
  playTone(659.25, 0.16, 'triangle', 0.09, 0.14); // E5
  playTone(783.99, 0.24, 'triangle', 0.18, 0.16); // G5
  playTone(1046.5, 0.32, 'sine', 0.28, 0.13); // C6
}

export function playRetry(enabled = true): void {
  if (!enabled) return;
  playTone(330, 0.14, 'sine', 0, 0.11);
  playTone(262, 0.22, 'sine', 0.12, 0.1);
}

export function playLevelComplete(enabled = true): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
  const times = [0, 0.12, 0.24, 0.36, 0.48];
  notes.forEach((n, i) => {
    playTone(n, i === notes.length - 1 ? 0.5 : 0.18, 'triangle', times[i], 0.15);
  });
}

export function playBagOpen(enabled = true): void {
  if (!enabled) return;
  const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1318.5];
  notes.forEach((n, i) => {
    playTone(n, 0.28, i % 2 === 0 ? 'triangle' : 'sine', i * 0.08, 0.14);
  });
}
