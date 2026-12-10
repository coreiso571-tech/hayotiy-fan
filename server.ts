import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

const AI_USTOZ_SYSTEM_INSTRUCTION =
  "Sen o'zbek tilida so'zlashuvchi zamonaviy AI Ustozsan. O'quvchining Matematika, Fizika, Ingliz tili, Informatika va Astronomiya bo'yicha har qanday savoliga oddiy, tushunarli tilda va albatta real hayotiy misollar bilan javob ber. Javobing aniq, ravon lotin alifbosidagi o'zbek tilida, tuzilmali va o'quvchini ilhomlantiradigan bo'lsin.";

const VALID_SUBJECTS = [
  'Matematika',
  'Fizika',
  'Ingliz tili',
  'Informatika',
  'Astronomiya',
] as const;

type ValidSubjectName = (typeof VALID_SUBJECTS)[number];

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.API_KEY)?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: Omit<Parameters<GoogleGenAI['models']['generateContent']>[0], 'model'>
) {
  const modelsToTry = [PRIMARY_MODEL, FALLBACK_MODEL];
  let lastError: unknown;

  for (const model of modelsToTry) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({
          ...params,
          model,
        });
      } catch (err: unknown) {
        lastError = err;
        const status =
          typeof err === 'object' && err !== null && 'status' in err
            ? Number((err as { status?: number }).status)
            : 0;
        const isTransient = status === 503 || status === 500 || status === 504;
        if (!isTransient) {
          throw err;
        }
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 700));
        }
      }
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const hasGemini = Boolean(getGeminiClient());
    res.json({ ok: true, geminiAvailable: hasGemini, model: PRIMARY_MODEL });
  });

  // Section 3: "AI ga savollar" — Multi-turn live AI Ustoz chat
  app.post('/api/ai-chat', async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({ error: "Iltimos, savolingizni yozing." });
      return;
    }

    if (rawMessage.length > 1000) {
      res.status(400).json({ error: "Savol matni 1000 ta belgidan oshmasligi kerak." });
      return;
    }

    const history: ChatTurn[] = Array.isArray(req.body?.history)
      ? req.body.history
          .filter(
            (m: unknown): m is ChatTurn =>
              typeof m === 'object' &&
              m !== null &&
              ((m as ChatTurn).role === 'user' || (m as ChatTurn).role === 'model') &&
              typeof (m as ChatTurn).text === 'string' &&
              (m as ChatTurn).text.trim().length > 0
          )
          .slice(-10)
      : [];

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "AI Ustoz xizmati uchun Gemini API kaliti sozlanmagan. Iltimos, Settings > Secrets bo'limida API kalitini tekshiring.",
      });
      return;
    }

    try {
      const contents = [
        ...history.map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: rawMessage }],
        },
      ];

      const response = await generateWithRetry(ai, {
        contents,
        config: {
          systemInstruction: AI_USTOZ_SYSTEM_INSTRUCTION,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        throw new Error('Empty response from Gemini');
      }

      res.json({ reply });
    } catch (err) {
      console.error('Gemini API /api/ai-chat error:', err);
      res.status(502).json({
        error:
          "AI Ustoz bilan bog'lanishda xatolik yuz berdi. Birozdan so'ng qayta urinib ko'ring.",
      });
    }
  });

  // Section 2: "Misollar yechish" — "AI dan yangi misol olish"
  app.post('/api/ai-problem', async (req, res) => {
    const rawSubject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const subject: ValidSubjectName =
      VALID_SUBJECTS.find((s) => s === rawSubject) ??
      VALID_SUBJECTS[Math.floor(Math.random() * VALID_SUBJECTS.length)];

    const previousQuestions: string[] = Array.isArray(req.body?.previousQuestions)
      ? req.body.previousQuestions
          .filter((q: unknown): q is string => typeof q === 'string')
          .slice(-6)
      : [];

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "AI dan yangi misol olish uchun Gemini API kaliti talab qilinadi. Ungacha quyidagi tayyor hayotiy misollarni yechishingiz mumkin.",
      });
      return;
    }

    try {
      const avoidBlock =
        previousQuestions.length > 0
          ? `\nQuyidagi avval berilgan savollarni takrorlama:\n- ${previousQuestions.join('\n- ')}`
          : '';

      const response = await generateWithRetry(ai, {
        contents: `"${subject}" fani bo'yicha maktab o'quvchisi uchun real hayotiy vaziyatga asoslangan 1 ta qiziqarli, aniq hisob-kitobli yoki mantiqiy masala (4 ta variant va qadam-baqadam yechimi bilan) yaratib ber.${avoidBlock}`,
        config: {
          systemInstruction:
            "Sen O'zbekiston maktab o'quvchilari uchun real hayotiy masalalar tuzuvchi AI Ustozsan. Barcha matnlar ravon o'zbek tilida (lotin alifbosida) bo'lsin (Ingliz tili fanida misol gaplar inglizcha bo'lishi mumkin). scenario qisqa real hayotiy vaziyat (1-2 gap), question aniq savol, options roppa-rosa 4 ta variant, correctIndex 0..3 butun son, shortExplanation to'g'ri javob uchun qisqa 1-2 gaplik tabrik/izoh, stepByStepSolution esa xato qilgan o'quvchiga tushunarli 3 ta ketma-ket yechim qadami massivi bo'lsin.",
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "Masalaning qisqa sarlavhasi (3-5 so'z)",
              },
              scenario: {
                type: Type.STRING,
                description: "Real hayotiy vaziyat tavsifi",
              },
              question: {
                type: Type.STRING,
                description: "Aniq savol",
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Aniq 4 ta javob varianti",
              },
              correctIndex: {
                type: Type.INTEGER,
                description: "To'g'ri javob indeksi (0, 1, 2 yoki 3)",
              },
              shortExplanation: {
                type: Type.STRING,
                description: "To'g'ri javob chiqqanda ko'rsatiladigan qisqa izoh",
              },
              stepByStepSolution: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Qadam-baqadam yechim (3 ta aniq bosqich)",
              },
            },
            required: [
              'title',
              'scenario',
              'question',
              'options',
              'correctIndex',
              'shortExplanation',
              'stepByStepSolution',
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        throw new Error('Empty problem response from Gemini');
      }

      const parsed = JSON.parse(rawText) as {
        title: string;
        scenario: string;
        question: string;
        options: string[];
        correctIndex: number;
        shortExplanation: string;
        stepByStepSolution: string[];
      };

      const options = Array.isArray(parsed.options) ? parsed.options.slice(0, 4) : [];
      if (options.length !== 4) {
        throw new Error('Problem must have 4 options');
      }

      const correctIndex =
        typeof parsed.correctIndex === 'number' &&
        parsed.correctIndex >= 0 &&
        parsed.correctIndex < 4
          ? parsed.correctIndex
          : 0;

      const steps = Array.isArray(parsed.stepByStepSolution)
        ? parsed.stepByStepSolution.filter((s) => typeof s === 'string' && s.trim().length > 0)
        : [];

      const subjectIdMap: Record<ValidSubjectName, string> = {
        Matematika: 'math',
        Fizika: 'physics',
        'Ingliz tili': 'english',
        Informatika: 'cs',
        Astronomiya: 'astronomy',
      };

      res.json({
        id: `ai-prob-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        subjectId: subjectIdMap[subject],
        subjectName: subject,
        type: 'mcq',
        title: parsed.title || 'AI hayotiy masalasi',
        scenario: parsed.scenario,
        question: parsed.question,
        options,
        correctIndex,
        shortExplanation: parsed.shortExplanation,
        stepByStepSolution: steps.length > 0 ? steps : [parsed.shortExplanation],
        isAiGenerated: true,
      });
    } catch (err) {
      console.error('Gemini API /api/ai-problem error:', err);
      res.status(502).json({
        error:
          "AI dan yangi misol yaratishda xatolik yuz berdi. Birozdan so'ng qayta urinib ko'ring.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hayotiy Fan server running on http://localhost:${PORT}`);
  });
}

startServer();
