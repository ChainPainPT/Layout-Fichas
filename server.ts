import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '4mb' }));

  app.post('/api/pedagogo/adapt', async (req, res) => {
    try {
      const { topic, ageBracket, archetype, duaLevel, subject } = req.body;

      if (!topic || typeof topic !== 'string') {
        res.status(400).json({ error: 'Por favor indique o tema ou tópico pedagógico.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
        res.status(503).json({
          error:
            'Chave API Gemini não configurada. Verifique a chave no painel Settings > Secrets do AI Studio.'
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const prompt = `Cria uma proposta estruturada para uma ficha de trabalho moderna de 1.º Ciclo em Portugal (Português Europeu) subordinada ao tema "${topic}", disciplina "${subject || 'Matemática'}", faixa etária "${ageBracket || '8-9'} anos", estilo visual "${archetype || 'editorial'}" e nível DUA "${duaLevel || '2-regular'}".
Regras de design infantil até 10 anos:
- Frases curtas, diretas e motivadoras, sem jargão complexo.
- Inclui uma cápsula informativa curta (1 a 2 frases com exemplo concreto).
- Inclui 3 atividades progressivas com enunciado claro e resposta esperada.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'És um especialista em design instrucional do 1.º Ciclo (6 aos 10 anos), Desenho Universal para a Aprendizagem (DUA) e avaliação pedagógica rigorosa em Portugal.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              worksheetTitle: {
                type: Type.STRING,
                description: 'Título cativante e claro para a ficha A4.'
              },
              learningObjective: {
                type: Type.STRING,
                description: 'Objetivo de aprendizagem (AE / PDA) numa frase.'
              },
              infoCapsuleText: {
                type: Type.STRING,
                description: 'Explicação curta com exemplo prático para o topo da ficha.'
              },
              exercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    number: { type: Type.INTEGER },
                    promptText: { type: Type.STRING },
                    visualMechanic: { type: Type.STRING },
                    expectedAnswer: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (error: unknown) {
      const errMessage = error instanceof Error ? error.message : 'Erro ao comunicar com o modelo Gemini.';
      res.status(500).json({ error: errMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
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
    console.log(`Pedagogo.ai server running on http://localhost:${PORT}`);
  });
}

startServer();
