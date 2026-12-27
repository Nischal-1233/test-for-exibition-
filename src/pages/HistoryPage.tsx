import { RotateCcw, Trash2 } from 'lucide-react';
import { QuizResultRecord, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';

interface HistoryPageProps {
  uiLang: UiLanguage;
  history: QuizResultRecord[];
  onRetake: (record: QuizResultRecord) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onStartNew: () => void;
}

export function HistoryPage({
  uiLang,
  history,
  onRetake,
  onDeleteItem,
  onClearAll,
  onStartNew,
}: HistoryPageProps) {
  const t = TRANSLATIONS[uiLang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d5dfee] dark:border-[#243360] pb-6">
        <div>
          <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
            Saved locally on this device
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-white mt-1">
            {t.historyHeading}
          </h1>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearHistory}</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-12 text-center space-y-4">
          <p className="text-base text-[#475569] dark:text-[#cbd5e1]">{t.historyEmpty}</p>
          <button
            type="button"
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-lg bg-[#172554] dark:bg-[#e5b81c] text-white dark:text-[#090e1f] font-semibold text-sm cursor-pointer"
          >
            {t.ctaGenerate}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <h2 className="font-display font-semibold text-base text-[#0f172a] dark:text-white truncate">
                  {item.subject}: {item.topic}
                </h2>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                  {item.studentName} · Class {item.classLevel} · {item.difficulty} ·{' '}
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <p className="font-display font-bold text-lg text-[#172554] dark:text-[#e5b81c] tabular-nums">
                    {item.score}/{item.total}
                  </p>
                  <p className="text-xs text-[#64748b] dark:text-[#94a3b8] tabular-nums">
                    {item.percentage}%
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onRetake(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] text-[#172554] dark:text-[#eef3fb] hover:bg-[#eef3fb] dark:hover:bg-[#1a254d] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.retake}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    aria-label={`Delete ${item.topic} quiz history`}
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#64748b] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
