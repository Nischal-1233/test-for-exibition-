import rawBank from './question-bank.json';
import { QuizConfig, QuizQuestion } from '../types/quiz';
import { getOfflineBankTotals, getQuestionsForClassSubject } from './massiveQuestionEngine';

// Curated hand-written core (63 bilingual questions)
export const QUESTION_BANK: QuizQuestion[] = rawBank as QuizQuestion[];

const SEEN_STORAGE_KEY = 'gmss_seen_questions_v1';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadSeenMap(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveSeenMap(map: Record<string, string[]>): void {
  try {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSeenCountForCategory(classLevel: number, subject: string): number {
  const key = subject === 'General Knowledge (GK)' ? 'gk' : `c${classLevel}::${subject}`;
  return (loadSeenMap()[key] || []).length;
}

export function resetSeenQuestions(categoryKey?: string): void {
  if (!categoryKey) {
    try {
      localStorage.removeItem(SEEN_STORAGE_KEY);
    } catch {
      // Ignore
    }
    return;
  }
  const map = loadSeenMap();
  delete map[categoryKey];
  saveSeenMap(map);
}

/**
 * Selects unique, randomized offline questions from our 12,400+ offline library:
 * - 1,081+ verified GK questions
 * - 105 unique questions per Class (1–12) × per Subject
 * - 63 curated bilingual core questions
 * Tracks served question IDs in localStorage so quizzes never repeat the same set.
 */
export function selectOfflineQuestions(config: QuizConfig): QuizQuestion[] {
  const isGk = config.subject === 'General Knowledge (GK)';
  const normalizedTopic = config.topic.trim().toLowerCase();
  const normalizedSubject = config.subject.trim().toLowerCase();
  const categoryKey = isGk ? 'gk' : `c${config.classLevel}::${config.subject}`;

  // Combine curated core matching items + massive class/subject or GK bank
  const massivePool = getQuestionsForClassSubject(config.classLevel, config.subject);
  const curatedMatches = isGk
    ? []
    : QUESTION_BANK.filter(
        (q) =>
          q.subject?.toLowerCase() === normalizedSubject ||
          (normalizedTopic &&
            normalizedTopic !== 'mixed topics' &&
            normalizedTopic !== 'general' &&
            q.topic?.toLowerCase().includes(normalizedTopic))
      );

  // Deduplicate by exact question text so zero duplicate prompts appear
  const seenText = new Set<string>();
  const combined: QuizQuestion[] = [];
  for (const q of [...curatedMatches, ...massivePool]) {
    const key = q.question.trim().toLowerCase();
    if (seenText.has(key)) continue;
    seenText.add(key);
    combined.push(q);
  }

  // Load previously seen IDs for this category
  const seenMap = loadSeenMap();
  let seenSet = new Set<string>(seenMap[categoryKey] || []);

  // Filter by requested type first (unless Mixed)
  let typeFiltered =
    config.questionType === 'Mixed'
      ? combined
      : combined.filter((q) => q.type === config.questionType);

  if (typeFiltered.length < config.numQuestions) {
    typeFiltered = combined;
  }

  // Soft filter by topic if user typed a specific matching sub-topic (e.g. "Photosynthesis", "Nepal Districts")
  const hasSpecificTopic =
    normalizedTopic &&
    !['general', 'mixed topics', 'all topics', 'gk', 'general knowledge', 'quiz'].includes(
      normalizedTopic
    );
  const topicMatches = hasSpecificTopic
    ? typeFiltered.filter(
        (q) =>
          q.topic?.toLowerCase().includes(normalizedTopic) ||
          q.question.toLowerCase().includes(normalizedTopic)
      )
    : [];

  const candidateBase = topicMatches.length >= config.numQuestions ? topicMatches : typeFiltered;

  // Prefer difficulty match when pool is large enough
  const diffMatches = candidateBase.filter((q) => q.difficulty === config.difficulty);
  const workingPool = diffMatches.length >= config.numQuestions ? diffMatches : candidateBase;

  // Split into unseen vs previously seen (resetting automatically if fewer than needed remain)
  let unseen = shuffleArray(workingPool.filter((q) => !seenSet.has(q.id)));
  if (unseen.length < config.numQuestions) {
    // Also grab unseen from broader candidateBase before resetting seen memory
    const extraUnseen = shuffleArray(
      candidateBase.filter((q) => !seenSet.has(q.id) && !unseen.some((u) => u.id === q.id))
    );
    unseen = [...unseen, ...extraUnseen];
  }

  if (unseen.length < config.numQuestions) {
    // All questions in this category have been seen — reset cleanly for a fresh shuffled cycle!
    seenSet = new Set<string>();
    unseen = shuffleArray(workingPool);
  }

  const chosen = unseen.slice(0, config.numQuestions);

  // Record served IDs in localStorage so the next quiz gets brand-new questions
  for (const q of chosen) {
    seenSet.add(q.id);
  }
  seenMap[categoryKey] = Array.from(seenSet).slice(-1200);
  saveSeenMap(seenMap);

  // Shuffle MCQ option order freshly every run too
  return chosen.map((q, idx) => ({
    ...q,
    id: `${q.id}-r${Date.now().toString(36).slice(-4)}-${idx + 1}`,
    options:
      q.type === 'MCQ' && Array.isArray(q.options) && q.options.length > 0
        ? shuffleArray(q.options)
        : q.options,
  }));
}

/**
 * Class- & subject-selectable Exhibition Demo Mode configuration.
 */
export function getDemoQuizConfig(
  classLevel = 8,
  subject = 'Science',
  numQuestions = 5
): QuizConfig {
  const topic =
    subject === 'General Knowledge (GK)'
      ? 'Nepal & World GK'
      : subject === 'Science' && classLevel === 8
      ? 'Photosynthesis'
      : 'Mixed Topics';

  return {
    studentName: 'Exhibition Visitor',
    classLevel,
    subject,
    topic,
    numQuestions,
    difficulty: classLevel <= 4 ? 'Easy' : classLevel <= 8 ? 'Medium' : 'Hard',
    questionType: 'Mixed',
    language: 'English',
    enableTimer: true,
    timerSeconds: 30,
    preferredSource: 'offline',
  };
}

export { getOfflineBankTotals };
