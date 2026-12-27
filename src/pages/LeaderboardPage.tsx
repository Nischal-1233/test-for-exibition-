import { Trophy, Trash2 } from 'lucide-react';
import { LeaderboardEntry, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';

interface LeaderboardPageProps {
  uiLang: UiLanguage;
  entries: LeaderboardEntry[];
  onClear: () => void;
  onStartNew: () => void;
}

export function LeaderboardPage({ uiLang, entries, onClear, onStartNew }: LeaderboardPageProps) {
  const t = TRANSLATIONS[uiLang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d5dfee] dark:border-[#243360] pb-6">
        <div>
          <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
            Gorkha Model Secondary School
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white mt-1">
            {t.leaderboardHeading}
          </h1>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Board</span>
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-12 text-center space-y-4">
          <Trophy className="w-10 h-10 mx-auto text-[#172554] dark:text-[#e5b81c]" />
          <p className="text-base text-[#475569] dark:text-[#cbd5e1]">{t.leaderboardEmpty}</p>
          <button
            type="button"
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-lg bg-[#172554] dark:bg-[#e5b81c] text-white dark:text-[#090e1f] font-semibold text-sm cursor-pointer"
          >
            {t.ctaGenerate}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#d5dfee] dark:border-[#243360] bg-[#f8fafc] dark:bg-[#0f1630] text-xs font-semibold text-[#475569] dark:text-[#94a3b8]">
              <tr>
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">Student</th>
                <th className="py-3.5 px-5">Subject / Topic</th>
                <th className="py-3.5 px-5">Class</th>
                <th className="py-3.5 px-5">Difficulty</th>
                <th className="py-3.5 px-5 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef2f7] dark:divide-[#1f2c56]">
              {entries.map((entry, idx) => (
                <tr key={entry.id} className="hover:bg-[#f8fafc] dark:hover:bg-[#162044] transition-colors">
                  <td className="py-3.5 px-5 font-mono font-semibold tabular-nums text-[#172554] dark:text-[#e5b81c]">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-[#0f172a] dark:text-white">
                    {entry.studentName}
                  </td>
                  <td className="py-3.5 px-5 text-[#475569] dark:text-[#cbd5e1]">
                    {entry.subject} — {entry.topic}
                  </td>
                  <td className="py-3.5 px-5 text-[#475569] dark:text-[#cbd5e1] tabular-nums">
                    Class {entry.classLevel}
                  </td>
                  <td className="py-3.5 px-5 text-[#475569] dark:text-[#cbd5e1]">
                    {entry.difficulty}
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono font-bold tabular-nums text-[#172554] dark:text-[#e5b81c]">
                    {entry.score}/{entry.total} ({entry.percentage}%)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
