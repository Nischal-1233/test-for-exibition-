import { Music, Phone, QrCode } from 'lucide-react';
import { PageRoute, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from './NepalFlag';
import { SCHOOL_LEADERSHIP, SPECIAL_THANKS } from '../data/schoolLeadership';

interface FooterProps {
  uiLang: UiLanguage;
  nepalTime: string;
  onNavigate: (page: PageRoute) => void;
  onOpenQr: () => void;
  onOpenAudioSettings: () => void;
}

export function Footer({
  uiLang,
  nepalTime,
  onNavigate,
  onOpenQr,
  onOpenAudioSettings,
}: FooterProps) {
  const t = TRANSLATIONS[uiLang];
  const principal = SCHOOL_LEADERSHIP[0];

  return (
    <footer className="no-print mt-16 border-t border-[#d5dfee] dark:border-[#243360] bg-white dark:bg-[#0c1228] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* School identity */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <NepalFlag className="w-5 h-6 shrink-0" />
            <h3 className="font-display font-bold text-base text-[#172554] dark:text-white">
              {t.schoolFull}
            </h3>
          </div>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            {t.location} · “{t.motto}”
          </p>
          <p className="text-sm font-medium text-[#172554] dark:text-[#e5b81c]">
            {t.footerBuiltBy}
          </p>
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
            Special Thanks: <strong className="font-semibold text-[#0f172a] dark:text-white">{SPECIAL_THANKS.name}</strong>
          </p>
        </div>

        {/* Navigation links */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-[#0f172a] dark:text-white">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm text-[#475569] dark:text-[#cbd5e1]">
            <li>
              <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#172554] dark:hover:text-[#e5b81c] cursor-pointer">
                {t.navHome}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('generator')} className="hover:text-[#172554] dark:hover:text-[#e5b81c] cursor-pointer">
                {t.navGenerator}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('history')} className="hover:text-[#172554] dark:hover:text-[#e5b81c] cursor-pointer">
                {t.navHistory}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#172554] dark:hover:text-[#e5b81c] cursor-pointer">
                {t.navAbout}
              </button>
            </li>
          </ul>
        </div>

        {/* Exhibition info & quick actions */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-[#0f172a] dark:text-white">
            School Exhibition
          </h4>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
            {t.footerMadeWith}
          </p>
          {principal && (
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] inline-flex items-center gap-1.5 flex-wrap">
              <Phone className="w-3.5 h-3.5 text-[#172554] dark:text-[#e5b81c] shrink-0" />
              <span>{principal.role}:</span>
              <span className="font-mono tabular-nums">
                {principal.phones.map((phone, idx) => (
                  <span key={phone}>
                    {idx > 0 && ' / '}
                    <a
                      href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                      className="hover:text-[#172554] dark:hover:text-[#e5b81c] hover:underline underline-offset-2"
                    >
                      {phone}
                    </a>
                  </span>
                ))}
              </span>
            </p>
          )}
          <p className="text-xs font-mono tabular-nums text-[#64748b] dark:text-[#94a3b8]">
            Nepal Time (NPT +5:45): {nepalTime}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenQr}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#d5dfee] dark:border-[#2c3b72] text-[#172554] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#172245] transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>{t.qrButton}</span>
            </button>
            <button
              type="button"
              onClick={onOpenAudioSettings}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#d5dfee] dark:border-[#2c3b72] text-[#172554] dark:text-[#e5b81c] hover:bg-[#eef3fb] dark:hover:bg-[#172245] transition-colors cursor-pointer"
            >
              <Music className="w-3.5 h-3.5" />
              <span>Sound & Music</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e8eef7] dark:border-[#1c284f] py-4 px-4 text-center text-xs text-[#64748b] dark:text-[#94a3b8]">
        © {new Date().getFullYear()} {t.schoolFull} · {t.location} · Student Exhibition Project
      </div>
    </footer>
  );
}
