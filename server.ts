import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import type { CompactCareerSummary, GameState } from './src/engine/types.ts';
import {
  validateAIEventPayload,
  validateCustomActionInterpretation,
} from './src/engine/aiSchema.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-4-hydrogen';

function createAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const localizedTextSchema = {
  type: Type.OBJECT,
  properties: {
    en: { type: Type.STRING },
    ml: { type: Type.STRING },
  },
  required: ['en', 'ml'],
};

const nextEventResponseSchema = {
  type: Type.OBJECT,
  properties: {
    category: { type: Type.STRING },
    scenarioKey: { type: Type.STRING },
    motifKey: { type: Type.STRING },
    mood: { type: Type.STRING },
    monthsAdvance: { type: Type.INTEGER },
    chapterTitle: localizedTextSchema,
    location: localizedTextSchema,
    paragraphs: {
      type: Type.ARRAY,
      items: localizedTextSchema,
    },
    involvedCharacters: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    newPlotline: { type: Type.STRING },
    resolvedPlotline: { type: Type.STRING },
    choices: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          label: localizedTextSchema,
          subtext: localizedTextSchema,
          intentType: { type: Type.STRING },
          riskLevel: { type: Type.STRING },
          targetCharacterId: { type: Type.STRING },
          monthsAdvance: { type: Type.INTEGER },
          outcomeText: localizedTextSchema,
          diaryTitle: localizedTextSchema,
        },
        required: ['id', 'label', 'subtext', 'intentType', 'riskLevel'],
      },
    },
  },
  required: [
    'category',
    'scenarioKey',
    'mood',
    'monthsAdvance',
    'chapterTitle',
    'location',
    'paragraphs',
    'choices',
  ],
};

const customActionResponseSchema = {
  type: Type.OBJECT,
  properties: {
    feasible: { type: Type.BOOLEAN },
    rejectionReason: localizedTextSchema,
    intentType: { type: Type.STRING },
    riskLevel: { type: Type.STRING },
    targetCharacterId: { type: Type.STRING },
    effortLevel: { type: Type.STRING },
    diaryTitle: localizedTextSchema,
    narrativeOutcome: localizedTextSchema,
    relationshipNote: localizedTextSchema,
  },
  required: [
    'feasible',
    'intentType',
    'riskLevel',
    'effortLevel',
    'diaryTitle',
    'narrativeOutcome',
  ],
};

function buildEventSystemPrompt(): string {
  return `You are the narrative writer for "Beyond the Boundary", a grounded, realistic Indian/Kerala cricket life RPG.
RULES:
1. Write both natural fluent English ("en") and natural conversational Kerala Malayalam in Malayalam script ("ml"). NEVER use Manglish in "ml". Keep Indian names, Kerala locations, and common cricket terms natural.
2. Generate 1 or 2 vivid, understated paragraphs and 2 to 3 distinct, meaningful choices.
3. NEVER invent or include raw stats, finances, match scores, ages, selectionTier changes, or numeric overrides.
4. Respect strict continuity:
   - Never offer competitive cricket match trials if retired=true or injuryActive=true.
   - Never mention International Caps, Test debut, or India selection unless selectionTier is already "India A Tour" or "International Cap".
   - If recently_dropped flag is active, never grant instant captaincy or promotion; focus on comeback grind, technique, or honest coping.
   - Avoid repeating recentCategories, recentScenarios, or recentMotifs. Prioritize suggestedCategory.
5. Allowed categories: training, family, academics, finances, match_trial, setback, relationship, injury_recovery, milestone, post_retirement.
6. Allowed moods: dawn, kitchen, monsoon, quiet, match, stadium.
7. Allowed choice intentTypes: train_cricket, rest_recover, study_academics, work_finances, relationship_care, bold_ambition, accept_setback, play_match, post_retirement_pursuit.
8. Allowed riskLevel: low, moderate, high. Allowed targetCharacterId: father, mother, rohan, kulkarni, meera, vikram.`;
}

function buildCustomActionSystemPrompt(): string {
  return `You interpret a player's custom free-text decision inside "Beyond the Boundary", a realistic Indian/Kerala cricket life RPG.
RULES:
1. Evaluate feasibility honestly against the compact career summary:
   - Do NOT accept every custom action as successful.
   - Reject unrealistic or physically/financially impossible actions (e.g., buying expensive gear with low finances, playing full-pace matches while injured, junior U-16 trials at age 25, or active squad selection when retired) by setting feasible=false and providing a clear, grounded bilingual rejectionReason.
   - If a player demands unearned promotion/captaincy right after being dropped, keep feasible=true only as a risky/backfiring bold_ambition or mark feasible=false with realistic pushback.
2. Write fluent English ("en") and natural Kerala Malayalam script ("ml")—never Manglish.
3. NEVER return numeric stats, money deltas, age changes, or selection overrides.
4. Allowed intentType: train_cricket, rest_recover, study_academics, work_finances, relationship_care, bold_ambition, accept_setback, play_match, post_retirement_pursuit.
5. Allowed riskLevel: low, moderate, high. Allowed effortLevel: light, steady, intense.`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()) });
  });

  app.post('/api/narrative/next-event', async (req, res) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    const body = req.body as {
      summary?: CompactCareerSummary;
      stateSnapshot?: GameState;
    };

    if (!body?.summary || !body?.stateSnapshot) {
      res.status(400).json({ error: 'Missing summary or stateSnapshot.' });
      return;
    }

    let lastReasons: string[] = [];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const retryNote =
          attempt > 0 && lastReasons.length > 0
            ? `\nPrevious output was rejected for these continuity/schema errors—FIX ALL OF THEM:\n- ${lastReasons.join('\n- ')}`
            : '';

        const response = await ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: `${buildEventSystemPrompt()}${retryNote}\n\nCompact Career Summary:\n${JSON.stringify(body.summary)}`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: nextEventResponseSchema,
          },
        });

        const rawText = response.text;
        if (!rawText) {
          lastReasons = ['Empty response text from Gemini.'];
          continue;
        }

        const parsed = JSON.parse(rawText) as unknown;
        const validation = validateAIEventPayload(parsed, body.stateSnapshot);
        if (validation.valid && validation.data) {
          res.json({ event: validation.data });
          return;
        }
        lastReasons = validation.reasons;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Upstream Gemini error';
        res.status(502).json({
          error: 'Failed to generate next event via Gemini.',
          reasons: [msg],
        });
        return;
      }
    }

    res.status(422).json({
      error: 'AI response failed continuity or schema validation.',
      reasons: lastReasons,
    });
  });

  app.post('/api/narrative/interpret-action', async (req, res) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    const body = req.body as {
      summary?: CompactCareerSummary;
      rawActionText?: string;
    };

    const rawText =
      typeof body?.rawActionText === 'string'
        ? body.rawActionText.replace(/[\r\n\t]+/g, ' ').trim()
        : '';

    if (!body?.summary || rawText.length < 3 || rawText.length > 240) {
      res.status(400).json({
        error: 'Action text must be between 3 and 240 characters.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: `${buildCustomActionSystemPrompt()}\n\nCompact Career Summary:\n${JSON.stringify(body.summary)}\n\nPlayer Custom Action:\n"${rawText}"`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: customActionResponseSchema,
        },
      });

      const responseText = response.text;
      if (!responseText) {
        res.status(502).json({ error: 'Empty response from Gemini.' });
        return;
      }

      const parsed = JSON.parse(responseText) as unknown;
      const validation = validateCustomActionInterpretation(parsed);
      if (!validation.valid || !validation.data) {
        res.status(422).json({
          error: 'Custom action interpretation failed schema validation.',
          reasons: validation.reasons,
        });
        return;
      }

      res.json({ interpretation: validation.data });
    } catch {
      res.status(502).json({
        error: 'Failed to interpret action via Gemini.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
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
    console.log(`Beyond the Boundary server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
