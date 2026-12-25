import { UiLanguage } from '../types/quiz';
import { TRANSLATIONS } from '../i18n/translations';
import { NepalFlag } from '../components/NepalFlag';

const LOGO_URL = '/src/assets/images/gorkha_school_emblem_1798188961022.jpg';
const LEAD_IMG = '/src/assets/images/team_student_lead_1798188964194.jpg';
const DEV_IMG = '/src/assets/images/team_student_dev_1798188962639.jpg';
const MENTOR_IMG = '/src/assets/images/team_mentor_teacher_1798188963566.jpg';

interface AboutPageProps {
  uiLang: UiLanguage;
}

export function AboutPage({ uiLang }: AboutPageProps) {
  const t = TRANSLATIONS[uiLang];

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
      <section className="rounded-2xl bg-[#1a237e] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6">
        <img
          src={LOGO_URL}
          alt="Gorkha Model Secondary School Emblem"
          referrerPolicy="no-referrer"
          className="w-24 h-24 rounded-full object-cover bg-white border-2 border-[#ffd600] shrink-0"
        />
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#ffd600]">
            <NepalFlag className="w-3.5 h-4 shrink-0" />
            <span>School Exhibition 2025 · Gorkha, Nepal</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            {t.aboutHeading}
          </h1>
          <p className="text-sm text-[#e3f2fd] leading-relaxed max-w-2xl">
            Committed to academic excellence, innovation, and community values under the guiding motto “{t.motto}”.
          </p>
        </div>
      </section>

      {/* Project Purpose & AI Architecture */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#dce4f2] dark:border-[#23305e] pb-12">
        <div className="space-y-3">
          <h2 className="font-display font-bold text-xl text-[#111936] dark:text-white">
            Purpose of the AI Quiz Generator
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Students often struggle to find fresh practice questions tailored to their exact class and syllabus chapter. This project lets learners and teachers generate custom quizzes in seconds, complete with explanations, printable worksheets, and PDF score reports.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-display font-bold text-xl text-[#111936] dark:text-white">
            How the Technology Works
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            The frontend is built with React, TypeScript, Tailwind CSS, Chart.js, and jsPDF. Our Express backend sends structured prompts to Google Gemini AI, returning verified JSON quizzes. If internet is unavailable during the exhibition, the app smoothly switches to our 62-question offline bank.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-2xl text-[#111936] dark:text-white">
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
              className="rounded-xl bg-white dark:bg-[#131b38] border border-[#dce4f2] dark:border-[#23305e] overflow-hidden"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#e3f2fd] dark:bg-[#1a254d]">
                <img
                  src={member.img}
                  alt={member.role}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${member.imgClass}`}
                />
              </div>
              <div className="p-5 space-y-1">
                <h3 className="font-display font-semibold text-base text-[#111936] dark:text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-[#1a237e] dark:text-[#ffd600]">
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
