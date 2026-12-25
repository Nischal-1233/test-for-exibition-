import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Shared Gemini client initialized lazily from server-side environment
function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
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

    const prompt = `You are a quiz generator for students of Gorkha Model Secondary School, Nepal.
Generate ${numQuestions} ${difficulty} level ${questionType} questions in ${languageInstruction} on the topic '${topic}' for a student in Class ${classLevel} studying ${subject}.
Rules:
- Each MCQ should have exactly 4 distinct options with exactly one correct answer (do NOT prefix options with "A) ", "B) ", etc.).
- Each True/False question must have options ["True", "False"] and correctAnswer "True" or "False".
- Each Fill in the Blanks question must include "____" in the question text, an empty options array [], and a short 1-3 word correctAnswer.
- If Mixed is requested, include a balanced mix of MCQ, True/False, and Fill in the Blanks.
- Ensure correctAnswer matches one of the options verbatim for MCQ and True/False.
- Provide a brief, encouraging explanation suitable for Class ${classLevel} students in Nepal.
Return the response strictly as valid JSON matching the schema.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are an expert Nepali school curriculum quiz writer. Output only accurate, age-appropriate JSON quiz questions with verified answers.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: quizResponseSchema,
        },
        store: false,
      });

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
      const message = err instanceof Error ? err.message : 'Unexpected server error while generating quiz.';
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
