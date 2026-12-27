/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ActiveQuizSession,
  LeaderboardEntry,
  PageRoute,
  QuizConfig,
  QuizResultRecord,
  UiLanguage,
} from './types/quiz';
import { getDemoQuizConfig } from './data/questionBank';
import { generateQuiz } from './services/quizService';
import {
  clearAllHistory,
  clearLeaderboard,
  deleteHistoryItem,
  loadHistory,
  loadLeaderboard,
  loadMusicVolume,
  loadSfxEnabled,
  loadTheme,
  loadUiLanguage,
  saveMusicVolume,
  saveResultToHistory,
  saveSfxEnabled,
  saveTheme,
  saveUiLanguage,
} from './utils/storage';
import {
  ambientMusic,
  playClickSfx,
  playScrollSfx,
  setSfxEnabled as applySfxEnabled,
} from './utils/audio';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QrModal } from './components/QrModal';
import { GuidedTourModal } from './components/GuidedTourModal';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { HomePage } from './pages/HomePage';
import { GeneratorPage } from './pages/GeneratorPage';
import { QuizPage } from './pages/QuizPage';
import { ResultsPage } from './pages/ResultsPage';
import { HistoryPage } from './pages/HistoryPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { AboutPage } from './pages/AboutPage';

function formatNepalTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [uiLang, setUiLang] = useState<UiLanguage>(() => loadUiLanguage());
  const [nepalTime, setNepalTime] = useState<string>(() => formatNepalTime());
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => loadSfxEnabled());
  const [musicVolume, setMusicVolume] = useState<number>(() => loadMusicVolume());
  const [trackName, setTrackName] = useState<string>(() => ambientMusic.getTrackName());
  const [hasCustomTrack, setHasCustomTrack] = useState(false);

  const [qrOpen, setQrOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [audioModalOpen, setAudioModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const [activeSession, setActiveSession] = useState<ActiveQuizSession | null>(null);
  const [latestResult, setLatestResult] = useState<QuizResultRecord | null>(null);
  const [history, setHistory] = useState<QuizResultRecord[]>(() => loadHistory());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist language choice
  useEffect(() => {
    saveUiLanguage(uiLang);
  }, [uiLang]);

  // Sync SFX setting with audio engine and localStorage
  useEffect(() => {
    applySfxEnabled(sfxEnabled);
    saveSfxEnabled(sfxEnabled);
  }, [sfxEnabled]);

  // Sync music volume with audio engine and localStorage
  useEffect(() => {
    ambientMusic.setVolume(musicVolume);
    saveMusicVolume(musicVolume);
  }, [musicVolume]);

  // Global tactile click SFX & gentle throttled scroll tick SFX
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button, a, [role="button"], select, input[type="radio"], input[type="checkbox"]'
      );
      if (interactive) {
        playClickSfx();
      }
    };

    const handleGlobalScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollY) >= 260) {
        lastScrollY = currentY;
        playScrollSfx();
      }
    };

    document.addEventListener('click', handleGlobalClick, true);
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
      window.removeEventListener('scroll', handleGlobalScroll);
    };
  }, []);

  // Live Nepal Standard Time (NPT +5:45) clock
  useEffect(() => {
    const interval = window.setInterval(() => setNepalTime(formatNepalTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Stop ambient music on unmount
  useEffect(() => {
    return () => ambientMusic.stop();
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    if (musicPlaying) {
      ambientMusic.stop();
      setMusicPlaying(false);
    } else {
      ambientMusic.start();
      setMusicPlaying(true);
    }
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      applySfxEnabled(next);
      if (next) {
        playClickSfx();
      }
      return next;
    });
  };

  const handleSelectCustomMusicFile = (file: File) => {
    const nextName = ambientMusic.setCustomTrack(file);
    setTrackName(nextName);
    setHasCustomTrack(true);
    setMusicPlaying(true);
  };

  const handleResetMusicTrack = () => {
    const nextName = ambientMusic.setCustomTrack(null);
    setTrackName(nextName);
    setHasCustomTrack(false);
  };

  const handleGenerateQuiz = async (config: QuizConfig, forceOffline = false) => {
    setCurrentPage('generator');
    setIsGenerating(true);
    const session = await generateQuiz(config, forceOffline);
    setActiveSession(session);
    setIsGenerating(false);
    navigate('quiz');
  };

  const handleStartDemoFromTour = (
    classLevel: number,
    subject: string,
    numQuestions: number
  ) => {
    setTourOpen(false);
    handleGenerateQuiz(getDemoQuizConfig(classLevel, subject, numQuestions), true);
  };

  const handleStartGkQuiz = () => {
    handleGenerateQuiz(getDemoQuizConfig(8, 'General Knowledge (GK)', 10), true);
  };

  const handleSubmitQuiz = (answers: Record<string, string>, elapsedSeconds: number) => {
    if (!activeSession) return;
    let score = 0;
    for (const q of activeSession.questions) {
      const userAns = (answers[q.id] || '').trim().toLowerCase();
      const correctAns = q.correctAnswer.trim().toLowerCase();
      if (userAns && userAns === correctAns) score += 1;
    }

    const total = activeSession.questions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    const record: QuizResultRecord = {
      id: `res-${Date.now()}`,
      studentName: activeSession.config.studentName || 'Student',
      classLevel: activeSession.config.classLevel,
      subject: activeSession.config.subject,
      topic: activeSession.config.topic,
      difficulty: activeSession.config.difficulty,
      questionType: activeSession.config.questionType,
      language: activeSession.config.language,
      score,
      total,
      percentage,
      timeTakenSeconds: elapsedSeconds,
      source: activeSession.source,
      date: new Date().toISOString(),
      questions: activeSession.questions,
      userAnswers: answers,
    };

    const nextHistory = saveResultToHistory(record);
    setHistory(nextHistory);
    setLeaderboard(loadLeaderboard());
    setLatestResult(record);
    navigate('results');
  };

  const handleRetakeFromRecord = (record: QuizResultRecord) => {
    setActiveSession({
      id: `retake-${Date.now()}`,
      config: {
        studentName: record.studentName,
        classLevel: record.classLevel,
        subject: record.subject,
        topic: record.topic,
        numQuestions: record.questions.length,
        difficulty: record.difficulty,
        questionType: record.questionType,
        language: record.language,
        enableTimer: true,
        timerSeconds: 30,
      },
      questions: record.questions,
      source: record.source,
      createdAt: new Date().toISOString(),
    });
    navigate('quiz');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090e1f] dark:text-[#f1f5f9] transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        uiLang={uiLang}
        onToggleLang={() => setUiLang((prev) => (prev === 'en' ? 'ne' : 'en'))}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            uiLang={uiLang}
            onToggleLang={() => setUiLang((prev) => (prev === 'en' ? 'ne' : 'en'))}
            nepalTime={nepalTime}
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
            onOpenAudioSettings={() => setAudioModalOpen(true)}
            onOpenQr={() => setQrOpen(true)}
            onNavigate={navigate}
            onOpenDemoTour={() => setTourOpen(true)}
            onStartGkQuiz={handleStartGkQuiz}
          />
        )}

        {currentPage === 'generator' && (
          <GeneratorPage
            uiLang={uiLang}
            isGenerating={isGenerating}
            onGenerate={handleGenerateQuiz}
            initialConfig={activeSession?.config || null}
          />
        )}

        {currentPage === 'quiz' && activeSession && (
          <QuizPage
            session={activeSession}
            uiLang={uiLang}
            onSubmitQuiz={handleSubmitQuiz}
            onExit={() => navigate('generator')}
          />
        )}

        {currentPage === 'results' && latestResult && (
          <ResultsPage
            result={latestResult}
            uiLang={uiLang}
            theme={theme}
            onTryAgain={() => handleRetakeFromRecord(latestResult)}
            onNewQuiz={() => navigate('generator')}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            uiLang={uiLang}
            history={history}
            onRetake={handleRetakeFromRecord}
            onDeleteItem={(id) => setHistory(deleteHistoryItem(id))}
            onClearAll={() => {
              clearAllHistory();
              setHistory([]);
            }}
            onStartNew={() => navigate('generator')}
          />
        )}

        {currentPage === 'leaderboard' && (
          <LeaderboardPage
            uiLang={uiLang}
            entries={leaderboard}
            onClear={() => {
              clearLeaderboard();
              setLeaderboard([]);
            }}
            onStartNew={() => navigate('generator')}
          />
        )}

        {currentPage === 'about' && <AboutPage uiLang={uiLang} />}
      </main>

      <Footer
        uiLang={uiLang}
        nepalTime={nepalTime}
        onNavigate={navigate}
        onOpenQr={() => setQrOpen(true)}
        onOpenAudioSettings={() => setAudioModalOpen(true)}
      />

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
      <GuidedTourModal
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        onStartDemo={handleStartDemoFromTour}
      />
      <AudioSettingsModal
        open={audioModalOpen}
        onClose={() => setAudioModalOpen(false)}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        onTestSfx={playClickSfx}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        musicVolume={musicVolume}
        onChangeVolume={setMusicVolume}
        trackName={trackName}
        hasCustomTrack={hasCustomTrack}
        onSelectCustomFile={handleSelectCustomMusicFile}
        onResetTrack={handleResetMusicTrack}
      />
    </div>
  );
}
