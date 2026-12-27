import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Printer,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ActiveQuizSession, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { speakText, stopSpeaking } from '../utils/audio';

interface QuizPageProps {
  session: ActiveQuizSession;
  uiLang: UiLanguage;
  onSubmitQuiz: (answers: Record<string, string>, elapsedSeconds: number) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizPage({ session, uiLang, onSubmitQuiz, onExit }: QuizPageProps) {
  const t = TRANSLATIONS[uiLang];
  const { questions, config } = session;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timerEnabled, setTimerEnabled] = useState(config.enableTimer);
  const [timeLeft, setTimeLeft] = useState(config.timerSeconds);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const startedAtRef = useRef<number>(Date.now());
  const currentQ = questions[currentIndex];
  const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;

  // Reset per-question timer when switching questions
  useEffect(() => {
    setTimeLeft(config.timerSeconds);
    stopSpeaking();
    setSpeaking(false);
  }, [currentIndex, config.timerSeconds]);

  // Stop speech when leaving page
  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // Countdown tick
  useEffect(() => {
    if (!timerEnabled || confirmOpen) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (currentIndex < questions.length - 1) {
            setCurrentIndex((idx) => idx + 1);
          }
          return config.timerSeconds;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerEnabled, confirmOpen, currentIndex, questions.length, config.timerSeconds]);

  const handleSelectAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
  };

  const handleReadAloud = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const opts = currentQ.options?.length
      ? `. Options: ${currentQ.options.map((o, i) => `${OPTION_LETTERS[i]}: ${o}`).join(', ')}`
      : '';
    speakText(`${currentQ.question}${opts}`, config.language);
    setSpeaking(true);
  };

  const handleFinalSubmit = () => {
    stopSpeaking();
    const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    onSubmitQuiz(answers, elapsed);
  };

  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-up">
      {/* Screen-only quiz header */}
      <div className="no-print space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
              Class {config.classLevel} · {config.subject} · {config.topic} · {config.difficulty} ·{' '}
              {session.source === 'ai' ? 'AI Generated' : 'Offline Bank'}
            </p>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-[#0f172a] dark:text-white mt-0.5 tabular-nums">
              Question {currentIndex + 1} of {questions.length}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                timerEnabled && timeLeft <= 7
                  ? 'border-rose-500 text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40'
                  : 'border-[#d5dfee] dark:border-[#2c3b72] text-[#172554] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#1a254d]'
              }`}
              title="Toggle timer on/off"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{timerEnabled ? `${timeLeft}s` : 'Timer Off'}</span>
            </button>

            <button
              type="button"
              onClick={handleReadAloud}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#d5dfee] dark:border-[#2c3b72] text-[#172554] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#1a254d] cursor-pointer"
            >
              {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{speaking ? 'Stop' : t.readAloud}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#d5dfee] dark:border-[#2c3b72] text-[#334155] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#1a254d] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.printButton}</span>
            </button>
          </div>
        </div>

        {/* Fallback or offline notice */}
        {session.notice && (
          <div className="rounded-lg bg-[#eef3fb] dark:bg-[#18244a] border border-[#bbdefb] dark:border-[#2b3f7d] px-4 py-2.5 text-xs sm:text-sm text-[#172554] dark:text-[#eef3fb]">
            {session.notice}
          </div>
        )}

        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-[#e2e8f0] dark:bg-[#1e2a54] overflow-hidden">
          <div
            className="h-full bg-[#172554] dark:bg-[#e5b81c] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      {/* Main Two-Column Quiz Layout */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
              {currentQ.type}
            </p>
            <h2 className="font-display font-semibold text-lg sm:text-xl text-[#0f172a] dark:text-white leading-snug">
              {currentQ.question}
            </h2>
          </div>

          {/* Options or Fill in the Blanks input */}
          {currentQ.type === 'Fill in the Blanks' ? (
            <div className="space-y-2">
              <label htmlFor="blank-answer" className="block text-xs font-medium text-[#475569] dark:text-[#cbd5e1]">
                Type your answer below:
              </label>
              <input
                id="blank-answer"
                type="text"
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleSelectAnswer(e.target.value)}
                placeholder="Write the missing word or phrase…"
                className="w-full px-4 py-3 text-base rounded-xl border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
              />
            </div>
          ) : (
            <div className="space-y-3">
              {(currentQ.options || []).map((option, idx) => {
                const selected = answers[currentQ.id] === option;
                return (
                  <button
                    key={`${currentQ.id}-opt-${idx}`}
                    type="button"
                    onClick={() => handleSelectAnswer(option)}
                    className={`w-full text-left flex items-center gap-4 px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                        : 'bg-[#f8fafc] dark:bg-[#0e152e] border-[#d5dfee] dark:border-[#273668] text-[#0f172a] dark:text-[#eef2ff] hover:border-[#172554] dark:hover:border-[#90caf9] hover:bg-[#eef3fb]/50 dark:hover:bg-[#19254d]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-display font-bold text-sm ${
                        selected
                          ? 'bg-white/20 text-white dark:bg-[#090e1f]/15 dark:text-[#090e1f]'
                          : 'bg-white dark:bg-[#172144] border border-[#d5dfee] dark:border-[#2c3b72] text-[#172554] dark:text-[#e5b81c]'
                      }`}
                    >
                      {currentQ.type === 'True/False' ? (idx === 0 ? 'T' : 'F') : OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-base font-medium flex-1">{option}</span>
                    {selected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="pt-4 border-t border-[#e8eef7] dark:border-[#243360] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#f1f5f9] dark:hover:bg-[#1a254d] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.previous}</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] transition-colors cursor-pointer"
              >
                <span>{t.next}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitQuiz}</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Status Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-sm text-[#0f172a] dark:text-white">
              Questions Navigator
            </h3>
            <span className="text-xs font-mono tabular-nums text-[#475569] dark:text-[#94a3b8]">
              {answeredCount}/{questions.length} done
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]?.trim());
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to question ${idx + 1}${isAnswered ? ', answered' : ', unanswered'}`}
                  className={`h-10 rounded-lg font-mono text-sm font-semibold transition-colors cursor-pointer tabular-nums border ${
                    isCurrent
                      ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                      : isAnswered
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-[#f1f5f9] dark:bg-[#0e152e] border-[#d5dfee] dark:border-[#273668] text-[#475569] dark:text-[#cbd5e1] hover:border-[#172554]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569] dark:text-[#cbd5e1] pt-1 border-t border-[#e8eef7] dark:border-[#243360]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#172554] dark:bg-[#e5b81c]" />
              Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-700" />
              Answered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#cbd5e1] dark:bg-[#273668]" />
              Unanswered
            </span>
          </div>

          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="w-full py-2.5 text-sm font-semibold rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] transition-colors cursor-pointer"
            >
              {t.submitQuiz}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="w-full py-2 text-xs font-medium text-[#64748b] dark:text-[#94a3b8] hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
            >
              Cancel Quiz
            </button>
          </div>
        </aside>
      </div>

      {/* Print-only clean exam worksheet */}
      <div className="print-only space-y-6 p-4">
        <div className="border-b-2 border-[#172554] pb-4 text-center">
          <h1 className="font-display font-bold text-2xl text-[#172554]">
            Gorkha Model Secondary School
          </h1>
          <p className="text-sm">Lamahi-6, Dang, Nepal · Practice Worksheet</p>
          <p className="text-xs mt-2">
            Class: {config.classLevel} | Subject: {config.subject} | Topic: {config.topic} | Difficulty: {config.difficulty}
          </p>
          <p className="text-xs mt-1">Name: __________________________ &nbsp;&nbsp; Roll No.: ________ &nbsp;&nbsp; Date: _____________</p>
        </div>

        <ol className="space-y-5 list-decimal pl-6">
          {questions.map((q) => (
            <li key={`print-${q.id}`} className="print-card pb-3">
              <p className="font-semibold text-sm">{q.question}</p>
              {q.options && q.options.length > 0 ? (
                <div className="grid grid-cols-2 gap-1.5 mt-2 text-xs">
                  {q.options.map((opt, idx) => (
                    <p key={idx}>
                      {OPTION_LETTERS[idx]}) {opt}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-xs mt-3">Answer: ______________________________________</p>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Submit confirmation dialog */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#2c3b72] p-6 space-y-5 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-lg text-[#0f172a] dark:text-white">
                Are you sure you want to submit?
              </h3>
              <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
                You have answered <strong className="tabular-nums">{answeredCount}</strong> out of{' '}
                <strong className="tabular-nums">{questions.length}</strong> questions.
                {answeredCount < questions.length
                  ? ' Unanswered questions will be marked incorrect.'
                  : ' All questions are answered!'}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#475569] dark:text-[#cbd5e1] cursor-pointer"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] cursor-pointer"
              >
                Submit & View Score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
