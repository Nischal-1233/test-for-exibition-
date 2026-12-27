import { ActiveQuizSession, QuizConfig } from '../types/quiz';
import { selectOfflineQuestions } from '../data/questionBank';

/**
 * Generates a quiz instantly from our 12,400+ unique offline bank (default)
 * or calls the server-side Gemini AI endpoint when Live AI mode is selected.
 */
export async function generateQuiz(
  config: QuizConfig,
  forceOffline = false
): Promise<ActiveQuizSession> {
  const sessionId = `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const useOffline = forceOffline || config.preferredSource !== 'ai';

  if (useOffline) {
    const questions = selectOfflineQuestions(config);
    const poolLabel =
      config.subject === 'General Knowledge (GK)'
        ? '1,000+ offline GK question bank'
        : `Class ${config.classLevel} ${config.subject} offline bank (100+ unique questions)`;
    return {
      id: sessionId,
      config,
      questions,
      source: 'offline',
      createdAt: new Date().toISOString(),
      notice: `Fresh unique set loaded instantly from our ${poolLabel}.`,
    };
  }

  const controller = new AbortController();
  const timeoutMs = config.numQuestions > 10 || config.language === 'Both' ? 37000 : 27000;
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch('/.netlify/functions/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        classLevel: config.classLevel,
        subject: config.subject,
        topic: config.topic,
        numQuestions: config.numQuestions,
        difficulty: config.difficulty,
        questionType: config.questionType,
        language: config.language,
      }),
    });
    window.clearTimeout(timeoutId);

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const fallbackNotice =
        errData?.code === 'MISSING_KEY'
          ? 'Live AI key is not active — loaded fresh unique questions from our offline bank instead.'
          : errData?.code === 'TIMEOUT'
          ? 'AI took longer than expected — loaded fresh unique questions from our offline bank right away.'
          : 'Live AI is unavailable right now — loaded fresh unique questions from our offline bank.';
      const questions = selectOfflineQuestions(config);
      return {
        id: sessionId,
        config,
        questions,
        source: 'offline',
        createdAt: new Date().toISOString(),
        notice: fallbackNotice,
      };
    }

    const data = await response.json();
    if (!Array.isArray(data?.questions) || data.questions.length === 0) {
      throw new Error('Empty question list returned');
    }

    return {
      id: sessionId,
      config,
      questions: data.questions,
      source: 'ai',
      createdAt: new Date().toISOString(),
    };
  } catch (err) {
    window.clearTimeout(timeoutId);
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    const questions = selectOfflineQuestions(config);
    return {
      id: sessionId,
      config,
      questions,
      source: 'offline',
      createdAt: new Date().toISOString(),
      notice: isTimeout
        ? 'AI took too long to respond — loaded fresh unique questions from our offline bank right away.'
        : 'Could not reach live AI — loaded fresh unique questions from our offline bank.',
    };
  }
}
