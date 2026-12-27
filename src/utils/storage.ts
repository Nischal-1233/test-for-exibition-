import { LeaderboardEntry, QuizResultRecord, UiLanguage } from '../types/quiz';

const HISTORY_KEY = 'gmss_quiz_history_v1';
const LEADERBOARD_KEY = 'gmss_leaderboard_v1';
const THEME_KEY = 'gmss_theme_v1';
const LANG_KEY = 'gmss_ui_lang_v1';
const SFX_KEY = 'gmss_sfx_enabled_v1';
const MUSIC_VOLUME_KEY = 'gmss_music_volume_v1';

export function loadHistory(): QuizResultRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveResultToHistory(record: QuizResultRecord): QuizResultRecord[] {
  const existing = loadHistory();
  const updated = [record, ...existing].slice(0, 50);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  updateLeaderboard(record);
  return updated;
}

export function deleteHistoryItem(id: string): QuizResultRecord[] {
  const updated = loadHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function updateLeaderboard(record: QuizResultRecord): void {
  const entry: LeaderboardEntry = {
    id: record.id,
    studentName: record.studentName || 'Student',
    classLevel: record.classLevel,
    subject: record.subject,
    topic: record.topic,
    difficulty: record.difficulty,
    score: record.score,
    total: record.total,
    percentage: record.percentage,
    date: record.date,
  };

  const merged = [...loadLeaderboard(), entry]
    .sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      return b.score - a.score;
    })
    .slice(0, 20);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(merged));
  } catch {
    // Ignore
  }
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // Ignore
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function loadUiLanguage(): UiLanguage {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ne' || saved === 'en') return saved;
  } catch {
    // Ignore
  }
  return 'en';
}

export function saveUiLanguage(lang: UiLanguage): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore
  }
}

export function loadSfxEnabled(): boolean {
  try {
    const saved = localStorage.getItem(SFX_KEY);
    if (saved === 'false') return false;
    if (saved === 'true') return true;
  } catch {
    // Ignore
  }
  return true;
}

export function saveSfxEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SFX_KEY, String(enabled));
  } catch {
    // Ignore
  }
}

export function loadMusicVolume(): number {
  try {
    const saved = localStorage.getItem(MUSIC_VOLUME_KEY);
    if (saved !== null) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // Ignore
  }
  return 0.45;
}

export function saveMusicVolume(volume: number): void {
  try {
    const clamped = Math.min(1, Math.max(0, volume));
    localStorage.setItem(MUSIC_VOLUME_KEY, String(clamped));
  } catch {
    // Ignore
  }
}
