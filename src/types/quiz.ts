export type UiLanguage = 'en' | 'ne';
export type QuizLanguage = 'English' | 'Nepali' | 'Both';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionType = 'MCQ' | 'True/False' | 'Fill in the Blanks' | 'Mixed';
export type PageRoute = 'home' | 'generator' | 'quiz' | 'results' | 'history' | 'leaderboard' | 'about';

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'MCQ' | 'True/False' | 'Fill in the Blanks';
  options?: string[];
  correctAnswer: string;
  explanation: string;
  classRange?: [number, number];
  subject?: string;
  topic?: string;
  difficulty?: Difficulty;
  language?: QuizLanguage;
}

export interface QuizConfig {
  studentName: string;
  classLevel: number;
  subject: string;
  topic: string;
  numQuestions: number;
  difficulty: Difficulty;
  questionType: QuestionType;
  language: QuizLanguage;
  enableTimer: boolean;
  timerSeconds: number;
  preferredSource?: 'offline' | 'ai';
}

export interface ActiveQuizSession {
  id: string;
  config: QuizConfig;
  questions: QuizQuestion[];
  source: 'ai' | 'offline';
  createdAt: string;
  notice?: string;
}

export interface QuizResultRecord {
  id: string;
  studentName: string;
  classLevel: number;
  subject: string;
  topic: string;
  difficulty: Difficulty;
  questionType: QuestionType;
  language: QuizLanguage;
  score: number;
  total: number;
  percentage: number;
  timeTakenSeconds: number;
  source: 'ai' | 'offline';
  date: string;
  questions: QuizQuestion[];
  userAnswers: Record<string, string>;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  classLevel: number;
  subject: string;
  topic: string;
  difficulty: Difficulty;
  score: number;
  total: number;
  percentage: number;
  date: string;
}

export const SUBJECTS_BY_CLASS = (classLevel: number): string[] => {
  const core = [
    'General Knowledge (GK)',
    'English',
    'Nepali',
    'Mathematics',
    'Science',
    'Social Studies',
    'Computer Science',
    'Health & Population',
    'Moral Science',
  ];
  if (classLevel >= 9) {
    return [...core, 'Optional Math', 'Economics', 'Accountancy'];
  }
  return core;
};
