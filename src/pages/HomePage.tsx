import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Music,
  Phone,
  Play,
  QrCode,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMemo } from 'react';
import { PageRoute, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from '../components/NepalFlag';
import { getOfflineBankTotals } from '../data/questionBank';
import { SCHOOL_LEADERSHIP, SPECIAL_THANKS } from '../data/schoolLeadership';

const HERO_CAMPUS_URL = '/src/assets/images/gorkha_lamahi_enhanced_1798346018765.jpg';

interface HomePageProps {
  uiLang: UiLanguage;
  onToggleLang: () => void;
  nepalTime: string;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onOpenAudioSettings: () => void;
  onOpenQr: () => void;
  onNavigate: (page: PageRoute) => void;
  onOpenDemoTour: () => void;
  onStartGkQuiz: () => void;
}

export function HomePage({
  uiLang,
  onToggleLang,
  nepalTime,
  musicPlaying,
  onToggleMusic,
  sfxEnabled,
  onToggleSfx,
  onOpenAudioSettings,
  onOpenQr,
  onNavigate,
  onOpenDemoTour,
  onStartGkQuiz,
}: HomePageProps) {
  const t = TRANSLATIONS[uiLang];
  const totals = useMemo(() => getOfflineBankTotals(), []);

  const features = [
    {
      icon: Cpu,
      title: 'AI-Powered Questions',
      desc: 'Generates curriculum-aligned MCQs, True/False, and Fill-in-the-Blank questions using Gemini AI.',
    },
    {
      icon: BookOpen,
      title: 'Multiple Subjects',
      desc: 'Covers English, Nepali, Math, Science, Social Studies, Computer, Economics, and Accountancy.',
    },
    {
      icon: CheckCircle2,
      title: 'Instant Results & Review',
      desc: 'Animated score readout, Chart.js breakdown, answer explanations, and downloadable PDF report.',
    },
    {
      icon: Layers,
      title: 'Class-Wise Quizzes',
      desc: 'Tailored difficulty and subject options spanning Class 1 through Class 12.',
    },
    {
      icon: Sliders,
      title: 'Difficulty Levels',
      desc: 'Choose Easy, Medium, or Hard sets with an optional countdown timer per question.',
    },
    {
      icon: Globe,
      title: 'Bilingual Support',
      desc: 'Switch both the website interface and quiz questions seamlessly between English and Nepali.',
    },
  ];

  return (
    <div className="space-y-20 animate-fade-up">
      {/* Subtle top atmosphere */}
      <div className="bg-gradient-to-b from-[#eef3fb]/75 via-[#f8fafc]/40 to-transparent dark:from-[#121c42]/75 dark:via-[#090e1f]/30 dark:to-transparent pb-6">
        {/* Exhibition utility bar */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-b border-[#d5dfee] dark:border-[#243360] text-xs text-[#475569] dark:text-[#cbd5e1]">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#172554] dark:text-[#eef3fb]">
                <NepalFlag className="w-3.5 h-4 shrink-0" />
                <span>{t.location}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">NPT {nepalTime}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">School Exhibition Project</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#d5dfee] dark:border-[#2c3b72] bg-white/80 dark:bg-[#111834]/80 text-[#172554] dark:text-[#e5b81c] hover:bg-[#eef3fb] dark:hover:bg-[#172245] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{uiLang === 'en' ? 'नेपाली' : 'English'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleSfx}
                title="Toggle button click & scroll sound effects"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  sfxEnabled
                    ? 'border-[#172554]/30 dark:border-[#e5b81c]/40 bg-white/80 dark:bg-[#111834]/80 text-[#172554] dark:text-[#e5b81c] hover:bg-[#eef3fb] dark:hover:bg-[#172245]'
                    : 'border-[#d5dfee] dark:border-[#2c3b72] bg-white/60 dark:bg-[#111834]/60 text-[#64748b] dark:text-[#94a3b8] hover:bg-[#eef3fb] dark:hover:bg-[#172245]'
                }`}
              >
                {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{sfxEnabled ? 'SFX On' : 'SFX Off'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleMusic}
                title="Play or pause Magic — Medasin background music (Loop)"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  musicPlaying
                    ? 'border-[#172554]/35 dark:border-[#e5b81c]/50 bg-[#eef3fb] dark:bg-[#1a2750] text-[#172554] dark:text-[#e5b81c]'
                    : 'border-[#d5dfee] dark:border-[#2c3b72] bg-white/80 dark:bg-[#111834]/80 text-[#334155] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#172245]'
                }`}
              >
                <Music className={`w-3.5 h-3.5 ${musicPlaying ? 'text-[#172554] dark:text-[#e5b81c]' : ''}`} />
                <span className="hidden sm:inline">{musicPlaying ? 'Music: On' : t.musicOff}</span>
              </button>
              <button
                type="button"
                onClick={onOpenAudioSettings}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#d5dfee] dark:border-[#2c3b72] bg-white/80 dark:bg-[#111834]/80 text-[#172554] dark:text-[#e5b81c] hover:bg-[#eef3fb] dark:hover:bg-[#172245] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Audio</span>
              </button>
              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#d5dfee] dark:border-[#2c3b72] bg-white/80 dark:bg-[#111834]/80 text-[#334155] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#172245] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.qrButton}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172554] dark:text-[#e5b81c]">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.schoolFull} · “{t.motto}”</span>
                </p>
                <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.2vw,3.6rem)] leading-[1.08] tracking-tight text-[#0f172a] dark:text-white">
                  {t.heroTitle}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#475569] dark:text-[#cbd5e1] leading-relaxed max-w-xl">
                {t.heroTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('generator')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#172554]"
                >
                  <span>{t.ctaGenerate}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onStartGkQuiz}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#e5b81c] hover:bg-[#cfa310] text-[#090e1f] font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-4 h-4" />
                  <span>{totals.gkCount.toLocaleString()}+ GK Quiz</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenDemoTour}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#172554] dark:text-[#e5b81c] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  <span>{t.ctaDemoMode}</span>
                </button>
              </div>

              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                {t.heroSub}
              </p>
            </div>

            <div className="lg:col-span-6 group relative rounded-2xl overflow-hidden border border-[#d5dfee] dark:border-[#243360] shadow-lg bg-[#eef3fb] dark:bg-[#111834] min-h-[280px] sm:min-h-[360px]">
              <img
                src={HERO_CAMPUS_URL}
                alt="Enhanced aerial view of Gorkha Model Secondary School campus, Lamahi-6, Dang"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090e1f]/90 via-[#090e1f]/45 to-transparent p-5 sm:p-6">
                <p className="text-base font-display font-bold text-white">
                  Gorkha Model Secondary School
                </p>
                <p className="text-xs text-[#eef3fb] mt-0.5">
                  Lamahi-6, Dang · Classes 1–12 · English & Nepali
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* About This Project */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-t border-b border-[#d5dfee] dark:border-[#243360]">
          <div className="md:col-span-4 space-y-2">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white">
              {t.aboutProjectHeading}
            </h2>
            <p className="text-xs font-medium text-[#172554] dark:text-[#e5b81c]">
              Built for Exhibition Excellence
            </p>
          </div>
          <div className="md:col-span-8 space-y-4 text-base text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
            <p>{t.aboutProjectP1}</p>
            <p>{t.aboutProjectP2}</p>
            <div className="pt-4 grid grid-cols-3 gap-4 sm:gap-6 max-w-xl">
              <div className="rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-4">
                <p className="font-display font-bold text-2xl text-[#172554] dark:text-[#e5b81c] tabular-nums">
                  {totals.totalOfflineQuestions.toLocaleString()}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-1">Offline Questions</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-4">
                <p className="font-display font-bold text-2xl text-[#172554] dark:text-[#e5b81c] tabular-nums">
                  {totals.gkCount.toLocaleString()}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-1">GK Questions</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-4">
                <p className="font-display font-bold text-2xl text-[#172554] dark:text-[#e5b81c] tabular-nums">
                  {totals.perClassSubject}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-1">Per Class / Subject</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="space-y-2 mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white">
            {t.howItWorksHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl">
            From topic selection to downloadable performance review in three quick steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: '01', icon: Sliders, title: t.step1Title, desc: t.step1Desc },
            { num: '02', icon: Cpu, title: t.step2Title, desc: t.step2Desc },
            { num: '03', icon: CheckCircle2, title: t.step3Title, desc: t.step3Desc },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-xl p-6 bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] hover:border-[#172554]/40 dark:hover:border-[#e5b81c]/45 transition-all duration-200 hover:-translate-y-0.5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-lg bg-[#eef3fb] dark:bg-[#1a2750] text-[#172554] dark:text-[#e5b81c] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-bold text-2xl text-[#d5dfee] dark:text-[#243360] tabular-nums">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#0f172a] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-2 mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white">
            {t.featuresHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl">
            Designed for classrooms, exam preparation, and live school exhibition demonstrations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl p-5 bg-white dark:bg-[#111834] border border-[#e6edf8] dark:border-[#243360] hover:border-[#172554]/35 dark:hover:border-[#e5b81c]/40 transition-all duration-200 hover:-translate-y-0.5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#eef3fb] dark:bg-[#1a2750] text-[#172554] dark:text-[#e5b81c] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display font-semibold text-base text-[#0f172a] dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Special Thanks & School Leadership Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#fefbf0] to-[#fdf3cf] dark:from-[#172245] dark:to-[#111834] border border-[#ecd276] dark:border-[#e5b81c]/30 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-[#e5b81c] text-[#090e1f] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#172554] dark:text-[#e5b81c]">
              {SPECIAL_THANKS.title}
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0f172a] dark:text-white">
              {SPECIAL_THANKS.name}
            </h2>
            <p className="text-sm text-[#334155] dark:text-[#cbd5e1] leading-relaxed max-w-3xl">
              {SPECIAL_THANKS.message}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#172554] dark:text-[#e5b81c]">
              {SPECIAL_THANKS.honorees.map((person, idx) => (
                <span key={person} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true" className="text-[#94a3b8]">·</span>}
                  <span>{person}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white">
                School Leadership & Contacts
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
                Gorkha Model Secondary School · Lamahi-6, Dang, Nepal
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-sm font-semibold text-[#172554] dark:text-[#e5b81c] hover:underline underline-offset-4 cursor-pointer"
            >
              View full school profile →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCHOOL_LEADERSHIP.map((member) => (
              <div
                key={`${member.role}-${member.name}`}
                className="rounded-xl p-5 bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] hover:border-[#172554]/40 dark:hover:border-[#e5b81c]/45 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
                    {member.role}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#0f172a] dark:text-white">
                    {member.name}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono tabular-nums text-[#334155] dark:text-[#cbd5e1]">
                  <Phone className="w-3.5 h-3.5 text-[#172554] dark:text-[#e5b81c] shrink-0" />
                  {member.phones.map((phone, idx) => (
                    <span key={phone} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      <a
                        href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                        className="hover:text-[#172554] dark:hover:text-[#e5b81c] hover:underline underline-offset-2"
                      >
                        {phone}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibition CTA strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#172554] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t-4 border-[#e5b81c]">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-bold text-2xl text-white">
              Visiting our exhibition stall?
            </h2>
            <p className="text-sm sm:text-base text-[#eef3fb] leading-relaxed">
              Launch Demo Mode to pick any class (1–12) and subject—or start our {totals.gkCount.toLocaleString()}+ General Knowledge challenge immediately offline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemoTour}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#e5b81c] hover:bg-[#cfa310] text-[#090e1f] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              <span>{t.ctaDemoMode}</span>
            </button>
            <button
              type="button"
              onClick={onStartGkQuiz}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start GK Quiz</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
