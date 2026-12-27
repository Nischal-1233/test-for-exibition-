import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Play,
  QrCode,
  Sliders,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMemo } from 'react';
import { PageRoute, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from '../components/NepalFlag';
import { getOfflineBankTotals } from '../data/questionBank';

const HERO_CAMPUS_URL = '/assets/aistudio/image_024a8eb4.png';

interface HomePageProps {
  uiLang: UiLanguage;
  onToggleLang: () => void;
  nepalTime: string;
  musicPlaying: boolean;
  onToggleMusic: () => void;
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
      {/* Exhibition utility bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-b border-[#dce4f2] dark:border-[#23305e] text-xs text-[#475569] dark:text-[#cbd5e1]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1a237e] dark:text-[#e3f2fd]">
              <NepalFlag className="w-3.5 h-4 shrink-0" />
              <span>{t.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">NPT {nepalTime}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">School Exhibition Project</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#dce4f2] dark:border-[#2c3b72] text-[#1a237e] dark:text-[#ffd600] hover:bg-[#e3f2fd] dark:hover:bg-[#192347] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{uiLang === 'en' ? 'नेपाली' : 'English'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleMusic}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#dce4f2] dark:border-[#2c3b72] text-[#334155] dark:text-[#e3f2fd] hover:bg-[#e3f2fd] dark:hover:bg-[#192347] font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {musicPlaying ? <Volume2 className="w-3.5 h-3.5 text-[#1a237e] dark:text-[#ffd600]" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{musicPlaying ? t.musicOn : t.musicOff}</span>
            </button>
            <button
              type="button"
              onClick={onOpenQr}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#dce4f2] dark:border-[#2c3b72] text-[#334155] dark:text-[#e3f2fd] hover:bg-[#e3f2fd] dark:hover:bg-[#192347] font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.qrButton}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hero Split */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#1a237e] dark:text-[#ffd600]">
                {t.schoolFull} · “{t.motto}”
              </p>
              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] tracking-tight text-[#111936] dark:text-white">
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1a237e] hover:bg-[#111859] dark:bg-[#ffd600] dark:hover:bg-[#f0c800] text-white dark:text-[#0b1024] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1a237e]"
              >
                <span>{t.ctaGenerate}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onStartGkQuiz}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#ffd600] hover:bg-[#f0c800] text-[#0b1024] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-4 h-4" />
                <span>{totals.gkCount.toLocaleString()}+ GK Quiz</span>
              </button>

              <button
                type="button"
                onClick={onOpenDemoTour}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#1a237e] dark:text-[#ffd600] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4" />
                <span>{t.ctaDemoMode}</span>
              </button>
            </div>

            <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
              {t.heroSub}
            </p>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#dce4f2] dark:border-[#23305e] bg-[#e3f2fd] dark:bg-[#131b38] min-h-[260px] sm:min-h-[340px]">
            <img
              src={HERO_CAMPUS_URL}
              alt="Gorkha Model Secondary School campus, Lamahi-6, Dang"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1024]/85 via-[#0b1024]/45 to-transparent p-5 sm:p-6">
              <p className="text-sm font-display font-semibold text-white">
                Gorkha Model Secondary School
              </p>
              <p className="text-xs text-[#e3f2fd] mt-0.5">
                Lamahi-6, Dang · Classes 1–12 · English & Nepali
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About This Project */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-t border-b border-[#dce4f2] dark:border-[#23305e]">
          <div className="md:col-span-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111936] dark:text-white">
              {t.aboutProjectHeading}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-base text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
            <p>{t.aboutProjectP1}</p>
            <p>{t.aboutProjectP2}</p>
            <div className="pt-3 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-display font-bold text-2xl text-[#1a237e] dark:text-[#ffd600] tabular-nums">
                  {totals.totalOfflineQuestions.toLocaleString()}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-0.5">Offline Questions</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-[#1a237e] dark:text-[#ffd600] tabular-nums">
                  {totals.gkCount.toLocaleString()}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-0.5">GK Questions</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-[#1a237e] dark:text-[#ffd600] tabular-nums">
                  {totals.perClassSubject}+
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8] mt-0.5">Per Class / Subject</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="space-y-2 mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111936] dark:text-white">
            {t.howItWorksHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl">
            From topic selection to downloadable performance review in three quick steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Sliders, title: t.step1Title, desc: t.step1Desc },
            { icon: Cpu, title: t.step2Title, desc: t.step2Desc },
            { icon: CheckCircle2, title: t.step3Title, desc: t.step3Desc },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-xl p-6 bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#23305e] space-y-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#e3f2fd] dark:bg-[#1d2a55] text-[#1a237e] dark:text-[#ffd600] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-[#111936] dark:text-white">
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
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111936] dark:text-white">
            {t.featuresHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl">
            Designed for classrooms, exam preparation, and live school exhibition demonstrations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="space-y-2.5">
                <Icon className="w-5 h-5 text-[#1a237e] dark:text-[#ffd600]" />
                <h3 className="font-display font-semibold text-base text-[#111936] dark:text-white">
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

      {/* Exhibition CTA strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#1a237e] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-bold text-2xl text-white">
              Visiting our exhibition stall?
            </h2>
            <p className="text-sm sm:text-base text-[#e3f2fd] leading-relaxed">
              Launch Demo Mode to pick any class (1–12) and subject—or start our {totals.gkCount.toLocaleString()}+ General Knowledge challenge immediately offline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemoTour}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#ffd600] hover:bg-[#f0c800] text-[#0b1024] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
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
