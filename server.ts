import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VOICES_DIR = path.resolve(__dirname, 'public', 'audio', 'voices');
const SUPPORTED_VOICE_LANGS = ['MN', 'EN', 'JA', 'RU'] as const;
const VALID_LINE_TYPES = ['SUMMON', 'ULTIMATE', 'VICTORY'] as const;
const VALID_ACTING_MODES = ['AUTO', 'FIERCE', 'IMPERIAL', 'CALM'] as const;

function ensureVoicesDirStructure() {
  for (const l of SUPPORTED_VOICE_LANGS) {
    fs.mkdirSync(path.join(VOICES_DIR, l), { recursive: true });
  }
}
ensureVoicesDirStructure();

function sanitizeToken(raw: unknown, fallback: string): string {
  const cleaned = String(raw || '').replace(/[^A-Za-z0-9_-]/g, '');
  return cleaned || fallback;
}

function getVoiceDiskTarget(
  cardId: string,
  lineType: string,
  lang: string,
  actingMode: string
) {
  const safeCard = sanitizeToken(cardId, 'HC001');
  const safeLine = VALID_LINE_TYPES.includes(lineType as (typeof VALID_LINE_TYPES)[number])
    ? lineType
    : 'SUMMON';
  const safeLang = SUPPORTED_VOICE_LANGS.includes(lang as (typeof SUPPORTED_VOICE_LANGS)[number])
    ? lang
    : 'MN';
  const safeActing = VALID_ACTING_MODES.includes(
    actingMode as (typeof VALID_ACTING_MODES)[number]
  )
    ? actingMode
    : 'AUTO';

  const fileName =
    safeActing === 'AUTO'
      ? `${safeCard}_${safeLine}.wav`
      : `${safeCard}_${safeLine}_${safeActing}.wav`;

  const filePath = path.join(VOICES_DIR, safeLang, fileName);
  const publicUrl = `/audio/voices/${safeLang}/${fileName}`;
  const manifestKey = `${safeCard}_${safeLine}_${safeLang}_${safeActing}`;

  return { safeCard, safeLine, safeLang, safeActing, fileName, filePath, publicUrl, manifestKey };
}

function scanSavedVoiceManifest() {
  ensureVoicesDirStructure();
  const entries: Record<
    string,
    {
      cardId: string;
      lineType: string;
      lang: string;
      actingMode: string;
      audioUrl: string;
      bytes: number;
      updatedAt: string;
    }
  > = {};

  let totalSavedClips = 0;
  let totalBytes = 0;
  const byLang: Record<string, number> = { MN: 0, EN: 0, JA: 0, RU: 0 };

  for (const l of SUPPORTED_VOICE_LANGS) {
    const dir = path.join(VOICES_DIR, l);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (!file.endsWith('.wav')) continue;
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.size < 100) continue;

      const base = file.slice(0, -4);
      const parts = base.split('_');
      if (parts.length < 2) continue;
      const cardId = parts[0];
      const lineType = parts[1];
      const actingMode = parts[2] || 'AUTO';
      const key = `${cardId}_${lineType}_${l}_${actingMode}`;

      entries[key] = {
        cardId,
        lineType,
        lang: l,
        actingMode,
        audioUrl: `/audio/voices/${l}/${file}`,
        bytes: stat.size,
        updatedAt: stat.mtime.toISOString(),
      };
      totalSavedClips += 1;
      totalBytes += stat.size;
      byLang[l] = (byLang[l] || 0) + 1;
    }
  }

  return { totalSavedClips, totalBytes, byLang, entries };
}

// speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const VALID_GEMINI_VOICES = ['Charon', 'Fenrir', 'Kore', 'Zephyr', 'Puck'] as const;
type ValidGeminiVoice = (typeof VALID_GEMINI_VOICES)[number];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '2mb' }));
  app.use('/audio/voices', express.static(VOICES_DIR, { maxAge: '7d' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', ttsModel: 'gemini-3.8-flash-tts' });
  });

  // Returns index of all permanently saved .wav hero voice files across MN, EN, JA, RU
  app.get('/api/tts/saved-manifest', (_req, res) => {
    try {
      const manifest = scanSavedVoiceManifest();
      res.json(manifest);
    } catch (err: unknown) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Failed to read saved voice manifest.',
      });
    }
  });

  // Character-tailored Expressive Hero Voice TTS endpoint (Summon / Ultimate / Victory lines in MN, EN, JA, RU)
  app.post('/api/tts/hero-voice', async (req, res) => {
    try {
      const {
        cardId = 'HC001',
        lineType = 'SUMMON',
        lang = 'MN',
        text = '',
        performedText = '',
        voiceName = 'Charon',
        stylePrompt = 'Deep, commanding historical ruler voice with dramatic theatrical emotion',
        actingMode = 'AUTO',
        forceRegenerate = false,
      } = req.body || {};

      const cleanText = String(text || '')
        .replace(/[«»"“”「」『』]/g, '')
        .replace(/·/g, ',')
        .trim();

      const scriptToSpeak = String(performedText || cleanText).trim();

      if (!scriptToSpeak) {
        res.status(400).json({ error: 'Text is required for speech generation.' });
        return;
      }

      const validVoice: ValidGeminiVoice = VALID_GEMINI_VOICES.includes(voiceName)
        ? voiceName
        : 'Charon';

      const target = getVoiceDiskTarget(cardId, lineType, lang, actingMode);

      // 1. Check persistent WAV vault on disk first unless forceRegenerate is requested
      if (!forceRegenerate && fs.existsSync(target.filePath)) {
        const wavBuf = fs.readFileSync(target.filePath);
        if (wavBuf.length > 100) {
          res.json({
            audioUrl: target.publicUrl,
            audioBase64: wavBuf.toString('base64'),
            mimeType: 'audio/wav',
            voiceName: validVoice,
            stylePrompt,
            model: 'gemini-3.8-flash-tts',
            savedOnDisk: true,
            bytes: wavBuf.length,
            cached: true,
          });
          return;
        }
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is missing. Configure your Gemini API key in Settings > Secrets to enable expressive AI character voices.',
          code: 'MISSING_API_KEY',
        });
        return;
      }

      const generateWithModel = async (
        modelId: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
        textInput: string
      ) => {
        return ttsAi.models.generateContent({
          model: modelId,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: textInput,
                  speechMetadata: {
                    style: String(stylePrompt).slice(0, 500),
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: validVoice },
              },
            },
          },
        });
      };

      const liteCleanScript = cleanText.replace(/\s*\n+\s*/g, ', ').trim() || scriptToSpeak;

      let usedModel: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts' = 'gemini-3.8-flash-tts';
      let response;
      try {
        response = await generateWithModel('gemini-3.8-flash-tts', scriptToSpeak);
      } catch (primaryErr: unknown) {
        const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
        // Fallback to high-throughput sibling TTS model on 404 or 429 quota exhaustion
        if (
          msg.includes('404') ||
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.toLowerCase().includes('not found')
        ) {
          usedModel = 'gemini-3.8-flash-lite-tts';
          response = await generateWithModel('gemini-3.8-flash-lite-tts', liteCleanScript);
        } else {
          throw primaryErr;
        }
      }

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({
          error: 'Gemini TTS returned no audio data for this line. Please try again.',
        });
        return;
      }

      // 2. Persist generated WAV audio permanently to public/audio/voices/
      const wavBuffer = Buffer.from(base64Audio, 'base64');
      ensureVoicesDirStructure();
      fs.writeFileSync(target.filePath, wavBuffer);

      res.json({
        audioUrl: target.publicUrl,
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceName: validVoice,
        stylePrompt,
        model: usedModel,
        savedOnDisk: true,
        bytes: wavBuffer.length,
        cached: false,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to synthesize hero voice.';
      const statusCode =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('400') || message.includes('API_KEY_INVALID')
          ? 400
          : 500;
      res.status(statusCode).json({
        error: message,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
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
    console.log(`Historical Conquerors Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
