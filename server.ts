import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Shared singleton Gemini client initialized from server-side environment
const apiKey = process.env.GEMINI_API_KEY?.trim();
const geminiClient: GoogleGenAI | null =
  apiKey && apiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      })
    : null;

function createGeminiClient(): GoogleGenAI | null {
  return geminiClient;
}

interface GenerateQuizBody {
  classLevel?: number;
  subject?: string;
  topic?: string;
  numQuestions?: number;
  difficulty?: string;
  questionType?: string;
  language?: string;
}

const quizResponseSchema = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      question: { type: 'string', description: 'The quiz question text.' },
      type: {
        type: 'string',
        enum: ['MCQ', 'True/False', 'Fill in the Blanks'],
        description: 'The exact question type.',
      },
      options: {
        type: 'array',
        items: { type: 'string' },
        description: '4 options for MCQ, ["True", "False"] for True/False, empty array for Fill in the Blanks.',
      },
      correctAnswer: {
        type: 'string',
        description: 'Exact text of the correct option (matching one item in options for MCQ/True-False, or the missing word/phrase for Fill in the Blanks).',
      },
      explanation: {
        type: 'string',
        description: 'Brief clear explanation of why this answer is correct.',
      },
    },
    required: ['question', 'type', 'options', 'correctAnswer', 'explanation'],
  },
};

function sanitizeString(value: unknown, fallback: string, maxLen = 120): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned || fallback;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health check route
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, aiConfigured: Boolean(createGeminiClient()) });
  });

  // Server-side Gemini AI Quiz Generator endpoint
  app.post('/api/generate-quiz', async (req: Request, res: Response) => {
    const body = (req.body || {}) as GenerateQuizBody;

    const classLevel = Math.min(12, Math.max(1, Number(body.classLevel) || 8));
    const numQuestions = Math.min(20, Math.max(1, Number(body.numQuestions) || 5));
    const subject = sanitizeString(body.subject, 'Science', 60);
    const topic = sanitizeString(body.topic, 'General Knowledge', 100);
    const difficulty = ['Easy', 'Medium', 'Hard'].includes(String(body.difficulty))
      ? String(body.difficulty)
      : 'Easy';
    const questionType = ['MCQ', 'True/False', 'Fill in the Blanks', 'Mixed'].includes(
      String(body.questionType)
    )
      ? String(body.questionType)
      : 'MCQ';
    const language = ['English', 'Nepali', 'Both'].includes(String(body.language))
      ? String(body.language)
      : 'English';

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Live AI generation is unavailable right now because no API key is configured.',
        code: 'MISSING_KEY',
      });
      return;
    }

    const languageInstruction =
      language === 'Nepali'
        ? 'Nepali (Devanagari script)'
        : language === 'Both'
        ? 'bilingual format (English text followed by Nepali Devanagari translation)'
        : 'English';

    const prompt = `Create ${numQuestions} ${difficulty} ${questionType} questions in ${languageInstruction} on "${topic}" for Class ${classLevel} ${subject} (Nepal curriculum).
Rules:
- MCQ: 4 concise options (no "A)" prefixes), 1 correct.
- True/False: options ["True","False"].
- Fill in the Blanks: include "____", options [], 1-3 word correctAnswer.
- correctAnswer must exactly match an option for MCQ/True-False.
- Keep each explanation to 1 short sentence.`;

    const timeoutMs = numQuestions > 10 || language === 'Both' ? 35000 : 25000;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    try {
      const generationPromise = ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: prompt,
        system_instruction:
          'Output strictly valid, concise JSON quiz questions matching the schema for school students in Nepal.',
        generation_config: {
          thinking_level: 'minimal',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: quizResponseSchema,
        },
        store: false,
      });

      // Prevent unhandled rejection if timeoutPromise wins the race
      generationPromise.catch(() => undefined);

      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutHandle = setTimeout(() => {
          const timeoutErr = new Error('AI request timed out.');
          timeoutErr.name = 'TimeoutError';
          reject(timeoutErr);
        }, timeoutMs);
      });

      const interaction = await Promise.race([generationPromise, timeoutPromise]);
      if (timeoutHandle) clearTimeout(timeoutHandle);

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error('Empty response received from Gemini AI.');
      }

      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('AI returned an invalid quiz format.');
      }

      const questions = parsed.slice(0, numQuestions).map((item, idx) => {
        const type =
          item.type === 'True/False' || item.type === 'Fill in the Blanks'
            ? item.type
            : 'MCQ';

        let options: string[] | undefined;
        if (type === 'True/False') {
          options = ['True', 'False'];
        } else if (type === 'MCQ') {
          const parsedOptions = Array.isArray(item.options)
            ? item.options.map((o: unknown) => String(o).trim()).filter(Boolean).slice(0, 4)
            : [];
          options =
            parsedOptions.length >= 2
              ? parsedOptions
              : ['Option A', 'Option B', 'Option C', 'Option D'];
        }

        return {
          id: `ai-${Date.now()}-${idx + 1}`,
          question: String(item.question || '').trim(),
          type,
          options,
          correctAnswer: String(item.correctAnswer || (options ? options[0] : '')).trim(),
          explanation: String(item.explanation || 'Review the topic concept to reinforce understanding.').trim(),
          subject,
          topic,
          difficulty,
          language,
          classRange: [classLevel, classLevel] as [number, number],
        };
      });

      res.json({ questions, source: 'ai' });
    } catch (err: unknown) {
      if (timeoutHandle) clearTimeout(timeoutHandle);
      const isTimeout = err instanceof Error && err.name === 'TimeoutError';
      const message = err instanceof Error ? err.message : 'Unexpected server error while generating quiz.';

      if (isTimeout) {
        console.warn(`Gemini quiz generation timed out after ${timeoutMs}ms.`);
        res.status(504).json({
          error: 'AI generation timed out. Loading offline questions instead.',
          code: 'TIMEOUT',
        });
        return;
      }

      console.error('Gemini quiz generation error:', message);
      res.status(502).json({
        error: 'Oops! Something went wrong while contacting the AI generator.',
        details: message,
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gorkha Model AI Quiz Generator running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
