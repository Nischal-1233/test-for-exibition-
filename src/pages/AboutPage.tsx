import { Award, Phone } from 'lucide-react';
import { useMemo } from 'react';
import { UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from '../components/NepalFlag';
import { getOfflineBankTotals } from '../data/questionBank';
import { SCHOOL_LEADERSHIP, SPECIAL_THANKS } from '../data/schoolLeadership';

const LOGO_URL = '/assets/aistudio/image_627f4193.png';
const ENHANCED_CAMPUS_URL = '/src/assets/images/gorkha_lamahi_enhanced_1798346018765.jpg';
const LEAD_IMG = '/src/assets/images/team_student_lead_1798188964194.jpg';
const DEV_IMG = '/src/assets/images/team_student_dev_1798188962639.jpg';
const MENTOR_IMG = '/src/assets/images/team_mentor_teacher_1798188963566.jpg';

interface AboutPageProps {
  uiLang: UiLanguage;
}

export function AboutPage({ uiLang }: AboutPageProps) {
  const t = TRANSLATIONS[uiLang];
  const totals = useMemo(() => getOfflineBankTotals(), []);

  const team = [
    {
      name: '[Student Lead Name]',
      role: 'Lead Developer & AI Integration',
      meta: 'Class 10 · Roll No. 01',
      img: LEAD_IMG,
      imgClass: 'object-cover object-top',
    },
    {
      name: '[Student Designer Name]',
      role: 'UI Design & Offline Question Bank',
      meta: 'Class 10 · Roll No. 02',
      img: DEV_IMG,
      // Tight upper portrait crop so only face and shoulders are framed
      imgClass: 'object-cover object-[50%_18%] scale-125',
    },
    {
      name: '[Teacher Mentor Name]',
      role: 'Project Mentor · Computer Science',
      meta: 'Faculty Advisor',
      img: MENTOR_IMG,
      imgClass: 'object-cover object-top',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-14 animate-fade-up">
      {/* Exhibition Banner */}
      <section className="rounded-2xl bg-[#172554] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6 border-t-4 border-[#e5b81c]">
        <img
          src={LOGO_URL}
          alt="Gorkha Model Secondary School Emblem"
          referrerPolicy="no-referrer"
          className="w-24 h-24 rounded-full object-contain p-1.5 bg-white border-2 border-[#e5b81c] shrink-0"
        />
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e5b81c]">
            <NepalFlag className="w-3.5 h-4 shrink-0" />
            <span>School Exhibition · Lamahi-6, Dang, Nepal</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            {t.aboutHeading}
          </h1>
          <p className="text-sm text-[#eef3fb] leading-relaxed max-w-2xl">
            Committed to academic excellence, innovation, and community values under the guiding motto “{t.motto}”.
          </p>
        </div>
      </section>

      {/* Enhanced Campus Showcase */}
      <section className="rounded-2xl overflow-hidden border border-[#d5dfee] dark:border-[#243360] bg-white dark:bg-[#111834] shadow-sm">
        <div className="aspect-[16/7] w-full overflow-hidden bg-[#eef3fb] dark:bg-[#1a254d]">
          <img
            src={ENHANCED_CAMPUS_URL}
            alt="Enhanced photograph of Gorkha Model Secondary School campus, Lamahi-6, Dang"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#cbd5e1]">
          <span className="font-semibold text-[#0f172a] dark:text-white">
            Gorkha Model Secondary School Campus
          </span>
          <span>Lamahi-6, Dang, Nepal · Est. 2048 B.S.</span>
        </div>
      </section>

      {/* Project Purpose & AI Architecture */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#d5dfee] dark:border-[#243360] pb-12">
        <div className="space-y-3">
          <h2 className="font-display font-bold text-xl text-[#0f172a] dark:text-white">
            Purpose of the AI Quiz Generator
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Students often struggle to find fresh practice questions tailored to their exact class and syllabus chapter. This project lets learners and teachers generate custom quizzes in seconds, complete with explanations, printable worksheets, and PDF score reports.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-display font-bold text-xl text-[#0f172a] dark:text-white">
            How the Technology Works
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            The frontend is built with React, TypeScript, Tailwind CSS, Chart.js, and jsPDF. Our Express backend sends structured prompts to Google Gemini AI, returning verified JSON quizzes. For instant offline reliability at the exhibition, the app includes{' '}
            <strong className="font-semibold text-[#0f172a] dark:text-white tabular-nums">
              {totals.totalOfflineQuestions.toLocaleString()}+
            </strong>{' '}
            unique offline questions—including{' '}
            <strong className="font-semibold text-[#0f172a] dark:text-white tabular-nums">
              {totals.gkCount.toLocaleString()}
            </strong>{' '}
            GK questions and{' '}
            <strong className="font-semibold text-[#0f172a] dark:text-white tabular-nums">
              {totals.perClassSubject}
            </strong>{' '}
            questions for every class and subject.
          </p>
        </div>
      </section>

      {/* Special Thanks */}
      <section className="rounded-2xl bg-gradient-to-br from-[#fefbf0] to-[#fdf3cf] dark:from-[#172245] dark:to-[#111834] border border-[#ecd276] dark:border-[#e5b81c]/30 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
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
          <p className="text-sm text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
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
      </section>

      {/* School Leadership & Contact Directory */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-2xl text-[#0f172a] dark:text-white">
            School Leadership & Contact Directory
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
            Academic administration and level coordinators at Gorkha Model Secondary School.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#d5dfee] dark:border-[#243360] bg-white dark:bg-[#111834]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#d5dfee] dark:border-[#243360] bg-[#f1f5fb] dark:bg-[#1a254d] text-xs font-semibold text-[#172554] dark:text-[#e5b81c]">
                <th className="py-3.5 px-5">Role</th>
                <th className="py-3.5 px-5">Name</th>
                <th className="py-3.5 px-5">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8eef7] dark:divide-[#243360] text-sm">
              {SCHOOL_LEADERSHIP.map((member) => (
                <tr
                  key={`${member.role}-${member.name}`}
                  className="hover:bg-[#f6f9ff] dark:hover:bg-[#172144] transition-colors"
                >
                  <td className="py-3.5 px-5 font-medium text-[#475569] dark:text-[#cbd5e1]">
                    {member.role}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-[#0f172a] dark:text-white">
                    {member.name}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs sm:text-sm tabular-nums text-[#172554] dark:text-[#e5b81c]">
                    <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      {member.phones.map((phone, idx) => (
                        <span key={phone} className="inline-flex items-center gap-2">
                          {idx > 0 && <span aria-hidden="true">/</span>}
                          <a
                            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                            className="hover:underline underline-offset-2 whitespace-nowrap"
                          >
                            {phone}
                          </a>
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Team Section */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-2xl text-[#0f172a] dark:text-white">
            Project Team
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
            Placeholder names below can be customized with participating students’ and mentor’s names.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.role}
              className="rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] hover:border-[#172554]/40 dark:hover:border-[#e5b81c]/45 transition-all duration-200 hover:-translate-y-0.5 overflow-hidden"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#eef3fb] dark:bg-[#1a254d]">
                <img
                  src={member.img}
                  alt={member.role}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${member.imgClass}`}
                />
              </div>
              <div className="p-5 space-y-1">
                <h3 className="font-display font-semibold text-base text-[#0f172a] dark:text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-[#172554] dark:text-[#e5b81c]">
                  {member.role}
                </p>
                <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                  {member.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
