import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SUBJECTS_BY_CLASS } from '../types/quiz';

interface GuidedTourModalProps {
  open: boolean;
  onClose: () => void;
  onStartDemo: (classLevel: number, subject: string, numQuestions: number) => void;
}

export function GuidedTourModal({ open, onClose, onStartDemo }: GuidedTourModalProps) {
  const [classLevel, setClassLevel] = useState(8);
  const [subject, setSubject] = useState('Science');
  const [numQuestions, setNumQuestions] = useState(5);

  const availableSubjects = SUBJECTS_BY_CLASS(classLevel);

  useEffect(() => {
    if (!availableSubjects.includes(subject)) {
      setSubject(availableSubjects[0]);
    }
  }, [classLevel, availableSubjects, subject]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#2c3b72] p-6 sm:p-7 space-y-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
              Instant Offline Demo Mode
            </p>
            <h3 id="tour-modal-title" className="font-display font-bold text-xl text-[#0f172a] dark:text-white mt-1">
              Choose Class & Subject
            </h3>
            <p className="text-sm text-[#475569] dark:text-[#cbd5e1] mt-1">
              Pick any class from 1 to 12. Every run serves a fresh, randomized set of unseen offline questions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo launcher"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#475569] dark:text-[#cbd5e1] hover:bg-[#eef3fb] dark:hover:bg-[#1e2a54] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="demo-class" className="block text-xs font-semibold text-[#0f172a] dark:text-white">
                Select Class
              </label>
              <select
                id="demo-class"
                value={classLevel}
                onChange={(e) => setClassLevel(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((cls) => (
                  <option key={cls} value={cls}>
                    Class {cls}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="demo-subject" className="block text-xs font-semibold text-[#0f172a] dark:text-white">
                Select Subject
              </label>
              <select
                id="demo-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] bg-[#f8fafc] dark:bg-[#0c1228] text-[#0f172a] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#172554] dark:focus:ring-[#e5b81c]"
              >
                {availableSubjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[#0f172a] dark:text-white">
              Number of Questions
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[5, 10, 15].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setNumQuestions(cnt)}
                  className={`py-2 text-sm font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                    numQuestions === cnt
                      ? 'bg-[#172554] border-[#172554] text-white dark:bg-[#e5b81c] dark:border-[#e5b81c] dark:text-[#090e1f]'
                      : 'border-[#cbd5e1] dark:border-[#2f417c] text-[#334155] dark:text-[#e2e8f0] hover:bg-[#eef3fb] dark:hover:bg-[#1b2750]'
                  }`}
                >
                  {cnt} Qs
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#64748b] dark:text-[#94a3b8] pt-1">
            {subject === 'General Knowledge (GK)'
              ? 'Pulls randomly from 1,079 unique verified offline Nepal & World GK questions.'
              : `Pulls randomly from 105 unique offline Class ${classLevel} ${subject} questions.`}
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#e8eef7] dark:border-[#243360]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onStartDemo(classLevel, subject, numQuestions)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#172554] hover:bg-[#0f1b3d] dark:bg-[#e5b81c] dark:hover:bg-[#cfa310] text-white dark:text-[#090e1f] transition-colors cursor-pointer"
          >
            <span>Start Demo Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
