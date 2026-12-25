import rawBank from './question-bank.json';
import { QuizConfig, QuizQuestion } from '../types/quiz';

// Offline curated question bank for reliable exhibition demos (62+ questions)
export const QUESTION_BANK: QuizQuestion[] = rawBank as QuizQuestion[];

/**
 * Selects the best matching questions from the local question bank when
 * running offline, in Demo Mode, or as a graceful fallback if the AI call fails.
 */
export function selectOfflineQuestions(config: QuizConfig): QuizQuestion[] {
  const normalizedTopic = config.topic.trim().toLowerCase();
  const normalizedSubject = config.subject.trim().toLowerCase();

  // Score every question so the most relevant items appear first
  const scored = QUESTION_BANK.map((q) => {
    let score = 0;

    if (q.subject?.toLowerCase() === normalizedSubject) score += 50;
    if (normalizedTopic && q.topic?.toLowerCase().includes(normalizedTopic)) score += 45;
    if (normalizedTopic && q.question.toLowerCase().includes(normalizedTopic)) score += 25;
    if (q.difficulty === config.difficulty) score += 15;

    if (config.questionType === 'Mixed' || q.type === config.questionType) {
      score += 20;
    }

    if (config.language === 'Both') {
      score += 8;
    } else if (q.language === config.language) {
      score += 18;
    }

    if (q.classRange) {
      const [minC, maxC] = q.classRange;
      if (config.classLevel >= minC && config.classLevel <= maxC) {
        score += 12;
      }
    }

    // Small deterministic tiebreaker mixed with slight randomness for variety
    return { q, score };
  });

  // Sort strictly by relevance score descending
  scored.sort((a, b) => b.score - a.score);

  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  for (const item of scored) {
    if (selected.length >= config.numQuestions) break;
    if (usedIds.has(item.q.id)) continue;

    // If user requested a strict question type, prefer matching types first
    if (config.questionType !== 'Mixed' && item.q.type !== config.questionType) {
      continue;
    }

    usedIds.add(item.q.id);
    selected.push(item.q);
  }

  // Top up if the strict type filter didn't have enough questions
  if (selected.length < config.numQuestions) {
    for (const item of scored) {
      if (selected.length >= config.numQuestions) break;
      if (usedIds.has(item.q.id)) continue;
      usedIds.add(item.q.id);
      selected.push(item.q);
    }
  }

  return selected.map((q, idx) => ({
    ...q,
    id: `${q.id}-${idx + 1}`,
  }));
}

/**
 * Built-in Exhibition Demo Mode quiz: Class 8 Science - Photosynthesis, 5 Easy MCQs
 */
export function getDemoQuizConfig(): QuizConfig {
  return {
    studentName: 'Exhibition Visitor',
    classLevel: 8,
    subject: 'Science',
    topic: 'Photosynthesis',
    numQuestions: 5,
    difficulty: 'Easy',
    questionType: 'MCQ',
    language: 'English',
    enableTimer: true,
    timerSeconds: 30,
  };
}
