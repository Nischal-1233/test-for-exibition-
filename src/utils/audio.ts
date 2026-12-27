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
 * Lightweight UI Sound Effects (button clicks & gentle throttled scroll ticks)
 * using Web Audio API — zero external dependencies, instant offline playback.
 */
let sfxEnabled = true;
let sfxCtx: AudioContext | null = null;
let lastScrollSfxAt = 0;

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext ||
    null
  );
}

function getSfxContext(): AudioContext | null {
  const Ctor = getAudioContextCtor();
  if (!Ctor) return null;
  if (!sfxCtx || sfxCtx.state === 'closed') {
    sfxCtx = new Ctor();
  }
  if (sfxCtx.state === 'suspended') {
    sfxCtx.resume().catch(() => undefined);
  }
  return sfxCtx;
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

export function setSfxEnabled(enabled: boolean): void {
  sfxEnabled = enabled;
}

export function playClickSfx(): void {
  if (!sfxEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.065, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.06);
}

export function playScrollSfx(): void {
  if (!sfxEnabled) return;
  const nowMs = Date.now();
  if (nowMs - lastScrollSfxAt < 180) return;
  lastScrollSfxAt = nowMs;

  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(480, now + 0.032);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.018, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.042);
}

const DEFAULT_MUSIC_URL =
  '/assets/aistudio/_Magic_by_Medasin_magic_medasi_1798346991239__1__a81b43e9.mp4';
const DEFAULT_TRACK_NAME = 'Magic — Medasin (Loop)';

/**
 * Background music controller playing the user's provided MP4 audio track
 * ("Magic — Medasin") in a seamless loop with zero visible video element.
 * Also supports replacing the track at runtime with any custom audio/video file.
 */
class AmbientMusicPlayer {
  private mediaEl: HTMLVideoElement | null = null;
  private customObjectUrl: string | null = null;
  private customTrackName: string | null = null;
  private playing = false;
  private volume = 0.45;

  private ensureMediaElement(): HTMLVideoElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.mediaEl) {
      // Using a detached <video> element ensures reliable AAC/MP4 audio playback
      // across desktop and mobile browsers (including iOS Safari) with no visual video.
      const el = document.createElement('video');
      el.loop = true;
      el.preload = 'auto';
      el.playsInline = true;
      el.muted = false;
      el.volume = this.volume;
      el.src = this.customObjectUrl || DEFAULT_MUSIC_URL;
      this.mediaEl = el;
    }
    return this.mediaEl;
  }

  public setVolume(value: number): void {
    this.volume = Math.min(1, Math.max(0, value));
    if (this.mediaEl) {
      this.mediaEl.volume = this.volume;
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getTrackName(): string {
    return this.customTrackName || DEFAULT_TRACK_NAME;
  }

  public hasCustomTrack(): boolean {
    return Boolean(this.customObjectUrl);
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public setCustomTrack(file: File | null): string {
    const wasPlaying = this.playing;
    this.stop();

    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }

    const el = this.ensureMediaElement();

    if (!file) {
      this.customTrackName = null;
      if (el) {
        el.src = DEFAULT_MUSIC_URL;
        el.currentTime = 0;
        el.load();
      }
      if (wasPlaying) {
        this.start();
      }
      return this.getTrackName();
    }

    this.customObjectUrl = URL.createObjectURL(file);
    this.customTrackName = file.name.replace(/\.[^/.]+$/, '');

    if (el) {
      el.src = this.customObjectUrl;
      el.volume = this.volume;
      el.currentTime = 0;
      el.load();
    }

    this.start();
    return this.getTrackName();
  }

  public start(): void {
    if (this.playing || typeof window === 'undefined') return;
    const el = this.ensureMediaElement();
    if (!el) return;

    el.loop = true;
    el.volume = this.volume;
    this.playing = true;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.playing = false;
      });
    }
  }

  public stop(): void {
    this.playing = false;
    if (this.mediaEl) {
      this.mediaEl.pause();
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
