import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Database, Loader2, Play, RotateCcw, Sparkles } from 'lucide-react';
import {
  Difficulty,
  QuestionType,
  QuizConfig,
  QuizLanguage,
  SUBJECTS_BY_CLASS,
  UiLanguage,
} from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import {
  getDemoQuizConfig,
  getOfflineBankTotals,
  getSeenCountForCategory,
  resetSeenQuestions,
} from '../data/questionBank';

interface GeneratorPageProps {
  uiLang: UiLanguage;
  isGenerating: boolean;
  onGenerate: (config: QuizConfig, forceOffline?: boolean) => void;
  initialConfig?: QuizConfig | null;
}

const QUESTION_COUNTS = [5, 10, 15, 20];
const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];
const QUESTION_TYPES: QuestionType[] = ['MCQ', 'True/False', 'Fill in the Blanks', 'Mixed'];
const LANGUAGES: QuizLanguage[] = ['English', 'Nepali', 'Both'];

const TOPIC_SUGGESTIONS: Record<string, string[]> = {
  'General Knowledge (GK)': [
    'Nepal Districts',
    'World Capitals',
    'World Currencies',
    'Chemistry GK',
    'Inventions',
    'Mountains',
    'Books & Authors',
    'Tech & Computing GK',
  ],
  Science: ['Photosynthesis', 'Chemistry', 'Physics', 'Electricity', 'Biology'],
  Mathematics: ['Addition', 'Multiplication', 'Algebra', 'Geometry', 'Statistics'],
  'Optional Math': ['Trigonometry', 'Matrices', 'Coordinate Geometry', 'Vectors'],
  English: ['Vocabulary', 'English Grammar', 'Verb Tenses'],
  Nepali: ['Nepali Grammar', 'नेपाली व्याकरण र साहित्य', 'नेपाल परिचय'],
  'Social Studies': ['Geography of Nepal', 'World Geography', 'World Organizations', 'Mountains & Landforms'],
  'Computer Science': ['Computer Basics', 'Number Systems', 'Web Technology', 'Data Structures'],
  'Health & Population': ['Nutrition', 'Balanced Diet', 'Personal Health', 'Human Body'],
  'Moral Science': ['Good Character', 'Ethics & Behavior'],
  Economics: ['Macroeconomics', 'Microeconomics', 'Inflation', 'Production & Cost'],
  Accountancy: ['Classification of Accounts', 'Accounting Equation', 'Depreciation', 'Final Accounts'],
};

export function GeneratorPage({
  uiLang,
  isGenerating,
  onGenerate,
  initialConfig,
}: GeneratorPageProps) {
  const t = TRANSLATIONS[uiLang];
  const totals = useMemo(() => getOfflineBankTotals(), []);

  const [studentName, setStudentName] = useState(initialConfig?.studentName || '');
  const [classLevel, setClassLevel] = useState(initialConfig?.classLevel || 8);
  const [subject, setSubject] = useState(initialConfig?.subject || 'General Knowledge (GK)');
  const [topic, setTopic] = useState(initialConfig?.topic || 'Mixed Topics');
  const [numQuestions, setNumQuestions] = useState(initialConfig?.numQuestions || 10);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialConfig?.difficulty || 'Medium');
  const [questionType, setQuestionType] = useState<QuestionType>(
    initialConfig?.questionType || 'Mixed'
  );
  const [language, setLanguage] = useState<QuizLanguage>(initialConfig?.language || 'English');
  const [preferredSource, setPreferredSource] = useState<'offline' | 'ai'>(
    initialConfig?.preferredSource || 'offline'
  );
  const [enableTimer, setEnableTimer] = useState(initialConfig?.enableTimer ?? true);
  const [timerSeconds, setTimerSeconds] = useState(initialConfig?.timerSeconds || 30);
  const [seenTick, setSeenTick] = useState(0);
  const [formError, setFormError] = useState('');

  const availableSubjects = SUBJECTS_BY_CLASS(classLevel);

  useEffect(() => {
    if (!availableSubjects.includes(subject)) {
      setSubject(availableSubjects[0]);
    }
  }, [classLevel, availableSubjects, subject]);

  const seenCount = useMemo(
    () => getSeenCountForCategory(classLevel, subject),
    [classLevel, subject, seenTick]
  );

  const poolTotal =
    subject === 'General Knowledge (GK)' ? totals.gkCount : totals.perClassSubject;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedTopic = topic.trim() || 'Mixed Topics';
    if (preferredSource === 'ai' && !topic.trim()) {
      setFormError('Please enter a topic for Live AI generation.');
      return;
    }
    setFormError('');
    onGenerate(
      {
        studentName: studentName.trim() || 'Student',
        classLevel,
        subject,
        topic: cleanedTopic,
        numQuestions,
        difficulty,
        questionType,
        language,
        enableTimer,
        timerSeconds,
        preferredSource,
      },
      preferredSource === 'offline'
    );
  };

  const handleQuickDemo = () => {
    const demo = getDemoQuizConfig(classLevel, subject, 5);
    setStudentName(demo.studentName);
    setTopic(demo.topic);
    setNumQuestions(demo.numQuestions);
    setDifficulty(demo.difficulty);
    setQuestionType(demo.questionType);
    setLanguage(demo.language);
    setPreferredSource('offline');
    onGenerate(demo, true);
  };

  const handleResetSeen = () => {
    const categoryKey =
      subject === 'General Knowledge (GK)' ? 'gk' : `c${classLevel}::${subject}`;
    resetSeenQuestions(categoryKey);
    setSeenTick((v) => v + 1);
  };

  if (isGenerating) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6 animate-fade-up">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-[#eef3fb] dark:bg-[#1a2650] flex items-center justify-center animate-pulse-slow">
          <Loader2 className="w-9 h-9 text-[#172554] dark:text-[#e5b81c] animate-spin" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display font-bold text-2xl text-[#0f172a] dark:text-white">
            {preferredSource === 'ai' ? t.generatingMsg : 'Preparing unique quiz set...'}
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">{t.generatingSub}</p>
        </div>
        <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
          Class {classLevel} · {subject} · {topic} · {numQuestions} {difficulty} questions
        </p>
      </div>
    );
  }

  const suggestions = TOPIC_SUGGESTIONS[subject] || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#d5dfee] dark:border-[#243360] pb-6">
        <div>
          <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
            {totals.totalOfflineQuestions.toLocaleString()}+ Unique Offline Questions · {totals.gkCount.toLocaleString()} GK
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white mt-1">
            {t.genHeading}
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] mt-1">
            Choose any class and subject for a fresh, non-repeating quiz immediately offline—or switch to Live AI anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={handleQuickDemo}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#e5b81c] hover:bg-[#cfa310] text-[#090e1f] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-4 h-4" />
          <span>Quick 5Q Demo</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-6 sm:p-8 space-y-7"
      >
        {/* Source mode toggle */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#0f172a] dark:text-white">
              Question Source
            </span>
            {preferredSource === 'offline' && (
              <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94a3b8]">
                <span className="tabular-nums">
                  {seenCount}/{poolTotal} seen in this pool
                </span>
                {seenCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSeen}
                    className="inline-flex items-center gap-1 font-semibold text-[#172554] dark:text-[#e5b81c] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPreferredSource('offline')}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                preferredSource === 'offline'
                  ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                  : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#eef3fb] dark:hover:bg-[#1b2750]'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Offline Bank (Instant · {totals.totalOfflineQuestions.toLocaleString()}+ Qs)</span>
            </button>
            <button
              type="button"
              onClick={() => setPreferredSource('ai')}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                preferredSource === 'ai'
                  ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                  : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#eef3fb] dark:hover:bg-[#1b2750]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Live AI (Custom Topic)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#e8eef7] dark:border-[#243360]">
          {/* Student name */}
          <div className="space-y-2">
            <label htmlFor="student-name" className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.studentNameLabel}
            </label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter your name for the report"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
            />
          </div>

          {/* Class selector */}
          <div className="space-y-2">
            <label htmlFor="class-level" className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.classLabel}
            </label>
            <select
              id="class-level"
              value={classLevel}
              onChange={(e) => setClassLevel(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((cls) => (
                <option key={cls} value={cls}>
                  Class {cls}
                </option>
              ))}
            </select>
          </div>

          {/* Subject selector */}
          <div className="space-y-2">
            <label htmlFor="subject-select" className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.subjectLabel}
            </label>
            <select
              id="subject-select"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setTopic('Mixed Topics');
              }}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
            >
              {availableSubjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj === 'General Knowledge (GK)'
                    ? `General Knowledge (GK) — ${totals.gkCount.toLocaleString()}+ Qs`
                    : `${subj} (${totals.perClassSubject}+ Qs)`}
                </option>
              ))}
            </select>
          </div>

          {/* Topic input */}
          <div className="space-y-2">
            <label htmlFor="topic-input" className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.topicLabel} <span className="font-normal text-xs text-[#64748b] dark:text-[#94a3b8]">(optional for offline)</span>
            </label>
            <input
              id="topic-input"
              type="text"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={t.topicPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
            />
            {suggestions.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569] dark:text-[#94a3b8]">
                <span>Try:</span>
                <button
                  type="button"
                  onClick={() => setTopic('Mixed Topics')}
                  className="font-medium text-[#172554] dark:text-[#90caf9] hover:underline cursor-pointer"
                >
                  All Mixed
                </button>
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className="font-medium text-[#172554] dark:text-[#90caf9] hover:underline cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Question count & Difficulty */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#e8eef7] dark:border-[#243360]">
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.countLabel}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {QUESTION_COUNTS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setNumQuestions(cnt)}
                  className={`py-2.5 text-sm font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                    numQuestions === cnt
                      ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                      : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#eef3fb] dark:hover:bg-[#1b2750]'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.difficultyLabel}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {DIFFICULTIES.map((level) => {
                const active = difficulty === level;
                const activeStyles =
                  level === 'Easy'
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : level === 'Medium'
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-rose-700 border-rose-700 text-white';
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? activeStyles
                        : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#f1f5f9] dark:hover:bg-[#1b2750]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Question Type & Quiz Language */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#e8eef7] dark:border-[#243360]">
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.typeLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {QUESTION_TYPES.map((qType) => (
                <button
                  key={qType}
                  type="button"
                  onClick={() => setQuestionType(qType)}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                    questionType === qType
                      ? 'bg-[#eef3fb] border-[#172554] text-[#172554] dark:bg-[#1a2750] dark:border-[#e5b81c] dark:text-[#e5b81c]'
                      : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#f8fafc] dark:hover:bg-[#1b2750]'
                  }`}
                >
                  {qType}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#0f172a] dark:text-white">
              {t.langLabel}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                      : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#eef3fb] dark:hover:bg-[#1b2750]'
                  }`}
                >
                  {lang === 'Nepali' ? 'नेपाली' : lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Countdown timer toggle */}
        <div className="pt-2 border-t border-[#e8eef7] dark:border-[#243360] flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={enableTimer}
              onChange={(e) => setEnableTimer(e.target.checked)}
              className="w-4 h-4 accent-[#172554] dark:accent-[#e5b81c]"
            />
            <span className="text-sm font-medium text-[#0f172a] dark:text-white">
              {t.timerLabel}
            </span>
          </label>

          {enableTimer && (
            <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <span>Seconds per question:</span>
              <select
                value={timerSeconds}
                onChange={(e) => setTimerSeconds(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-md border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white tabular-nums"
              >
                <option value={20}>20s</option>
                <option value={30}>30s</option>
                <option value={45}>45s</option>
                <option value={60}>60s</option>
              </select>
            </div>
          )}
        </div>

        {formError && (
          <p className="text-sm text-rose-600 dark:text-rose-400 font-medium" role="alert">
            {formError}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] font-display font-bold text-base transition-colors cursor-pointer"
          >
            {preferredSource === 'offline' ? <Database className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>
              {preferredSource === 'offline' ? 'Start Unique Offline Quiz' : t.generateBtn}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
