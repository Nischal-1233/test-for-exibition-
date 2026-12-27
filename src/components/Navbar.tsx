import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PageRoute, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';

const SCHOOL_LOGO_URL = '/assets/aistudio/image_627f4193.png';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  uiLang: UiLanguage;
  onToggleLang: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  uiLang,
  onToggleLang,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[uiLang];

  const links: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'generator', label: t.navGenerator },
    { id: 'history', label: t.navHistory },
    { id: 'leaderboard', label: t.navLeaderboard },
    { id: 'about', label: t.navAbout },
  ];

  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#d5dfee] dark:border-[#243360] bg-white/95 dark:bg-[#090e1f]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line wordmark) */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] dark:focus-visible:ring-[#e5b81c] rounded-md"
        >
          <img
            src={SCHOOL_LOGO_URL}
            alt="Gorkha Model Secondary School Emblem"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-contain p-0.5 border border-[#d5dfee] dark:border-[#e5b81c]/60 bg-white shrink-0"
          />
          <span className="font-display font-bold text-lg tracking-tight text-[#172554] dark:text-white whitespace-nowrap shrink-0">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {links.map((link) => {
            const active =
              currentPage === link.id ||
              (link.id === 'generator' && (currentPage === 'quiz' || currentPage === 'results'));
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] dark:focus-visible:ring-[#e5b81c] rounded-sm ${
                  active
                    ? 'text-[#172554] dark:text-[#e5b81c] border-[#172554] dark:border-[#e5b81c] font-semibold'
                    : 'text-[#475569] dark:text-[#cbd5e1] border-transparent hover:text-[#172554] dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#d5dfee] dark:border-[#243360] text-[#172554] dark:text-[#e5b81c] hover:bg-[#eef3fb] dark:hover:bg-[#172245] transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] dark:focus-visible:ring-[#e5b81c]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('generator')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#172554] dark:focus-visible:ring-[#e5b81c]"
          >
            {t.ctaGenerate}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#d5dfee] dark:border-[#243360] text-[#172554] dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#d5dfee] dark:border-[#243360] bg-white dark:bg-[#0f1630] px-4 py-4 space-y-2">
          {links.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#eef3fb] dark:bg-[#1a2750] text-[#172554] dark:text-[#e5b81c] font-semibold'
                    : 'text-[#334155] dark:text-[#cbd5e1] hover:bg-[#f1f5f9] dark:hover:bg-[#162044]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 flex items-center gap-2 border-t border-[#d5dfee] dark:border-[#243360]">
            <button
              type="button"
              onClick={onToggleLang}
              className="flex-1 py-2.5 text-sm font-semibold rounded-lg border border-[#d5dfee] dark:border-[#243360] text-[#172554] dark:text-[#eef3fb] cursor-pointer"
            >
              {uiLang === 'en' ? 'भाषा: नेपाली' : 'Language: English'}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('generator')}
              className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-[#172554] dark:bg-[#e5b81c] text-white dark:text-[#090e1f] cursor-pointer"
            >
              {t.ctaGenerate}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
