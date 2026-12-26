import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { CheckCircle2, Download, Plus, RotateCcw, XCircle } from 'lucide-react';
import { QuizResultRecord, UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';

interface ResultsPageProps {
  result: QuizResultRecord;
  uiLang: UiLanguage;
  theme: 'light' | 'dark';
  onTryAgain: () => void;
  onNewQuiz: () => void;
}

function getPerformanceMessage(pct: number): string {
  if (pct >= 90) return 'Outstanding! Excellent work!';
  if (pct >= 70) return 'Great job! Well done!';
  if (pct >= 50) return 'Good effort! Keep practicing!';
  return "Keep trying! You'll improve!";
}

function isCorrectAnswer(userAns: string | undefined, correctAns: string): boolean {
  if (!userAns) return false;
  return userAns.trim().toLowerCase() === correctAns.trim().toLowerCase();
}

export function ResultsPage({ result, uiLang, theme, onTryAgain, onNewQuiz }: ResultsPageProps) {
  const t = TRANSLATIONS[uiLang];
  const chartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  const unansweredCount = result.questions.filter((q) => !result.userAnswers[q.id]?.trim()).length;
  const wrongCount = result.total - result.score - unansweredCount;

  // Confetti celebration for scores above 80%
  useEffect(() => {
    if (result.percentage > 80) {
      confetti({
        particleCount: 110,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1a237e', '#ffd600', '#2196f3', '#059669'],
      });
    }
  }, [result.id, result.percentage]);

  // Render Chart.js Doughnut chart
  useEffect(() => {
    if (!chartCanvasRef.current) return;
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const textColor = theme === 'dark' ? '#e2e8f0' : '#1e293b';

    chartInstanceRef.current = new Chart(chartCanvasRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Correct', 'Incorrect', 'Unanswered'],
        datasets: [
          {
            data: [result.score, Math.max(0, wrongCount), unansweredCount],
            backgroundColor: ['#047857', '#be123c', '#94a3b8'],
            borderWidth: 2,
            borderColor: theme === 'dark' ? '#131b38' : '#ffffff',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: textColor,
              padding: 16,
              font: { size: 12, family: 'Plus Jakarta Sans, sans-serif' },
            },
          },
        },
      },
    });

    return () => {
      chartInstanceRef.current?.destroy();
    };
  }, [result, wrongCount, unansweredCount, theme]);

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.setFillColor(26, 35, 126);
    doc.rect(0, 0, 210, 32, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(17);
    doc.text('Gorkha Model Secondary School', 14, 15);
    doc.setFontSize(10);
    doc.text('AI Quiz Generator — Exhibition Result Report · Lamahi-6, Dang, Nepal', 14, 24);

    doc.setTextColor(17, 25, 54);
    doc.setFontSize(12);
    doc.text(`Student: ${result.studentName}`, 14, 44);
    doc.text(`Class: ${result.classLevel}   |   Subject: ${result.subject}   |   Topic: ${result.topic}`, 14, 52);
    doc.text(`Difficulty: ${result.difficulty}   |   Date: ${new Date(result.date).toLocaleDateString()}`, 14, 60);

    doc.setFontSize(14);
    doc.setTextColor(26, 35, 126);
    doc.text(`Final Score: ${result.score} / ${result.total} (${result.percentage}%)`, 14, 72);
    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    doc.text(`Remark: ${getPerformanceMessage(result.percentage)}`, 14, 80);

    let y = 94;
    doc.setFontSize(10);
    result.questions.forEach((q, idx) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }
      const userAns = result.userAnswers[q.id] || '(Unanswered)';
      const ok = isCorrectAnswer(result.userAnswers[q.id], q.correctAnswer);

      doc.setTextColor(17, 25, 54);
      const qLines = doc.splitTextToSize(`${idx + 1}. ${q.question}`, 182);
      doc.text(qLines, 14, y);
      y += qLines.length * 5.2;

      doc.setTextColor(ok ? 4 : 190, ok ? 120 : 18, ok ? 87 : 60);
      doc.text(`Your Answer: ${userAns} (${ok ? 'Correct' : 'Incorrect'})`, 18, y);
      y += 5;

      if (!ok) {
        doc.setTextColor(4, 120, 87);
        doc.text(`Correct Answer: ${q.correctAnswer}`, 18, y);
        y += 5;
      }
      y += 4;
    });

    doc.save(`Gorkha-Model-Quiz-${result.subject.replace(/\s+/g, '-')}.pdf`);
  };

  const formattedTime = `${Math.floor(result.timeTakenSeconds / 60)}m ${result.timeTakenSeconds % 60}s`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10 animate-fade-up">
      {/* Top Score Summary & Chart */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-7 rounded-2xl bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#23305e] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#1a237e] dark:text-[#ffd600]">
              {result.studentName} · Class {result.classLevel} · {result.subject} · {result.topic}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#111936] dark:text-white tabular-nums">
              You scored {result.score}/{result.total} ({result.percentage}%)
            </h1>
            <p className="text-base font-medium text-[#1a237e] dark:text-[#ffd600]">
              {getPerformanceMessage(result.percentage)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#e8eef7] dark:border-[#23305e]">
            <div>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Correct</p>
              <p className="font-display font-bold text-xl text-emerald-700 dark:text-emerald-400 tabular-nums">
                {result.score}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Wrong / Blank</p>
              <p className="font-display font-bold text-xl text-rose-700 dark:text-rose-400 tabular-nums">
                {result.total - result.score}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">Time Taken</p>
              <p className="font-display font-bold text-xl text-[#111936] dark:text-white tabular-nums">
                {formattedTime}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1a237e] hover:bg-[#111859] dark:bg-[#ffd600] dark:hover:bg-[#f0c800] text-white dark:text-[#0b1024] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{t.downloadPdf}</span>
            </button>
            <button
              type="button"
              onClick={onTryAgain}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#cbd5e1] dark:border-[#2f417c] text-[#1a237e] dark:text-[#e3f2fd] hover:bg-[#e3f2fd] dark:hover:bg-[#1a254d] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.tryAgain}</span>
            </button>
            <button
              type="button"
              onClick={onNewQuiz}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[#334155] dark:text-[#cbd5e1] hover:text-[#1a237e] dark:hover:text-[#ffd600] font-semibold text-sm cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{t.newQuiz}</span>
            </button>
          </div>
        </div>

        {/* Chart.js card */}
        <div className="md:col-span-5 rounded-2xl bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#23305e] p-6 flex flex-col justify-between">
          <h2 className="font-display font-semibold text-sm text-[#111936] dark:text-white mb-4">
            Performance Breakdown
          </h2>
          <div className="relative h-56 w-full">
            <canvas ref={chartCanvasRef} aria-label="Quiz performance doughnut chart" />
          </div>
        </div>
      </div>

      {/* Detailed Answer Review */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-xl text-[#111936] dark:text-white">
          Detailed Answer Review
        </h2>
        <div className="space-y-4">
          {result.questions.map((q, idx) => {
            const userAns = result.userAnswers[q.id];
            const ok = isCorrectAnswer(userAns, q.correctAnswer);
            return (
              <div
                key={q.id}
                className="rounded-xl bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#23305e] p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display font-semibold text-base text-[#111936] dark:text-white leading-snug">
                    {idx + 1}. {q.question}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{ok ? 'Correct' : 'Wrong'}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                  <div className="text-[#334155] dark:text-[#cbd5e1]">
                    <span className="font-semibold">Your answer: </span>
                    <span className={ok ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-rose-700 dark:text-rose-400 font-medium'}>
                      {userAns?.trim() || 'Not answered'}
                    </span>
                  </div>
                  <div className="text-[#334155] dark:text-[#cbd5e1]">
                    <span className="font-semibold">Correct answer: </span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      {q.correctAnswer}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94a3b8] pt-2 border-t border-[#eef2f7] dark:border-[#1f2c56] leading-relaxed">
                  <strong className="text-[#111936] dark:text-[#e2e8f0]">Explanation: </strong>
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
