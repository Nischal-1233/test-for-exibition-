import { ActiveQuizSession, QuizConfig } from '../types/quiz';
import { selectOfflineQuestions } from '../data/questionBank';

/**
 * Generates a quiz via the server-side Gemini AI API endpoint.
 * Gracefully falls back to the 60+ question local bank if offline or if AI fails.
 */
export async function generateQuiz(
  config: QuizConfig,
  forceOffline = false
): Promise<ActiveQuizSession> {
  const sessionId = `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (forceOffline) {
    const questions = selectOfflineQuestions(config);
    return {
      id: sessionId,
      config,
      questions,
      source: 'offline',
      createdAt: new Date().toISOString(),
      notice: 'Loaded from Gorkha Model offline question bank for instant exhibition demo.',
    };
  }

  try {
    const response = await fetch('/api/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const fallbackNotice =
        errData?.code === 'MISSING_KEY'
          ? 'Live AI key is not active right now — loaded curated questions from our offline bank instead.'
          : 'Oops! Live AI generation hit a snag — loaded matching questions from our offline bank so you can keep practicing.';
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
  } catch {
    const questions = selectOfflineQuestions(config);
    return {
      id: sessionId,
      config,
      questions,
      source: 'offline',
      createdAt: new Date().toISOString(),
      notice: 'Oops! Something went wrong connecting to the server. Using our offline question bank instead.',
    };
  }
}
