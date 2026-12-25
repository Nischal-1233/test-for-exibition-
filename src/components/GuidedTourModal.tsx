import { ArrowRight, X } from 'lucide-react';

interface GuidedTourModalProps {
  open: boolean;
  onClose: () => void;
  onStartDemo: () => void;
}

const STEPS = [
  {
    step: '01',
    title: 'Pre-filled Class 8 Science Quiz',
    body: 'Demo Mode loads Photosynthesis (5 Easy Multiple-Choice Questions) from our curated offline question bank so it responds instantly.',
  },
  {
    step: '02',
    title: 'Interactive Tools Inside the Quiz',
    body: 'Try the countdown timer, question navigator sidebar, Read Aloud button (Web Speech API), and printable worksheet view.',
  },
  {
    step: '03',
    title: 'Instant Analytics & PDF Export',
    body: 'Submit to view your animated score, Chart.js performance breakdown, answer explanations, confetti celebration, and downloadable PDF report.',
  },
];

export function GuidedTourModal({ open, onClose, onStartDemo }: GuidedTourModalProps) {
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
        className="w-full max-w-lg rounded-xl bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#2c3b72] p-6 sm:p-7 space-y-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#1a237e] dark:text-[#ffd600]">
              Exhibition Walkthrough
            </p>
            <h3 id="tour-modal-title" className="font-display font-bold text-xl text-[#111936] dark:text-white mt-1">
              Welcome to Demo Mode
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#475569] dark:text-[#cbd5e1] hover:bg-[#e3f2fd] dark:hover:bg-[#1e2a54] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {STEPS.map((item) => (
            <div key={item.step} className="flex items-start gap-4 pb-4 border-b border-[#e8eef7] dark:border-[#23305e] last:border-b-0 last:pb-0">
              <span className="font-mono text-sm font-semibold text-[#1a237e] dark:text-[#ffd600] tabular-nums shrink-0 mt-0.5">
                {item.step}
              </span>
              <div>
                <h4 className="font-display font-semibold text-sm text-[#111936] dark:text-white">
                  {item.title}
                </h4>
                <p className="text-sm text-[#475569] dark:text-[#cbd5e1] mt-1 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#475569] dark:text-[#cbd5e1] hover:text-[#111936] dark:hover:text-white cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onStartDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#1a237e] hover:bg-[#111859] dark:bg-[#ffd600] dark:hover:bg-[#f0c800] text-white dark:text-[#0b1024] transition-colors cursor-pointer"
          >
            <span>Start Demo Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
