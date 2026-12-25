import { QrCode } from 'lucide-react';
import { PageRoute, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from './NepalFlag';

interface FooterProps {
  uiLang: UiLanguage;
  nepalTime: string;
  onNavigate: (page: PageRoute) => void;
  onOpenQr: () => void;
}

export function Footer({ uiLang, nepalTime, onNavigate, onOpenQr }: FooterProps) {
  const t = TRANSLATIONS[uiLang];

  return (
    <footer className="no-print mt-16 border-t border-[#dce4f2] dark:border-[#23305e] bg-white dark:bg-[#0d132b] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* School identity */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <NepalFlag className="w-5 h-6 shrink-0" />
            <h3 className="font-display font-bold text-base text-[#1a237e] dark:text-white">
              {t.schoolFull}
            </h3>
          </div>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            {t.location} · “{t.motto}”
          </p>
          <p className="text-sm font-medium text-[#1a237e] dark:text-[#ffd600]">
            {t.footerBuiltBy}
          </p>
        </div>

        {/* Navigation links */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-[#111936] dark:text-white">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm text-[#475569] dark:text-[#cbd5e1]">
            <li>
              <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#1a237e] dark:hover:text-[#ffd600] cursor-pointer">
                {t.navHome}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('generator')} className="hover:text-[#1a237e] dark:hover:text-[#ffd600] cursor-pointer">
                {t.navGenerator}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('history')} className="hover:text-[#1a237e] dark:hover:text-[#ffd600] cursor-pointer">
                {t.navHistory}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#1a237e] dark:hover:text-[#ffd600] cursor-pointer">
                {t.navAbout}
              </button>
            </li>
          </ul>
        </div>

        {/* Exhibition info */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-[#111936] dark:text-white">
            School Exhibition
          </h4>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
            {t.footerMadeWith}
          </p>
          <p className="text-xs font-mono tabular-nums text-[#64748b] dark:text-[#94a3b8]">
            Nepal Time (NPT +5:45): {nepalTime}
          </p>
          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#dce4f2] dark:border-[#2c3b72] text-[#1a237e] dark:text-[#e3f2fd] hover:bg-[#e3f2fd] dark:hover:bg-[#192347] transition-colors cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{t.qrButton}</span>
          </button>
        </div>
      </div>

      <div className="border-t border-[#e8eef7] dark:border-[#1c284f] py-4 px-4 text-center text-xs text-[#64748b] dark:text-[#94a3b8]">
        © {new Date().getFullYear()} {t.schoolFull} · {t.location} · Student Exhibition Project
      </div>
    </footer>
  );
}
