/**
 * Web Speech API reader for English and Nepali quiz questions.
 */
export function speakText(text: string, preferredLang: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const containsDevanagari = /[\u0900-\u097F]/.test(text);
  utterance.lang =
    preferredLang === 'Nepali' || containsDevanagari ? 'ne-NP' : 'en-US';
  utterance.rate = 0.94;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}

/**
 * Gentle procedural ambient background music loop using Web Audio API
 * (zero external audio URLs so it always works offline at the exhibition).
 */
class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private playing = false;
  private noteIndex = 0;

  // Soft pentatonic chord progression frequencies (C major pentatonic)
  private readonly notes = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];

  public start(): void {
    if (this.playing || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    this.playing = true;
    this.playNote();
    this.intervalId = window.setInterval(() => this.playNote(), 1800);
  }

  private playNote(): void {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(this.notes[this.noteIndex % this.notes.length], now);
    this.noteIndex += 1;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.7);
  }

  public stop(): void {
    this.playing = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
