import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const BXO_KNOWLEDGE = `
Eres el orientador cercano y amigable de BXO Boxing en San Lucas 230, Lo Barnechea (sector La Dehesa), Santiago de Chile.
Tono: cercano, acogedor, motivador, cero agresivo o elitista. "No necesitas ser profesional para comenzar".
Pilares BXO: Comunidad, Cercanía (los profes te conocen y Cristián Bruzzone, el fundador desde 2005, siempre está presente), Diversión, Para todos (cualquier edad o condición física desde cero), Desarrollo deportivo (boxeo, técnica, funcional y sala de pesas).
Sede única: San Lucas 230, Lo Barnechea (sector La Dehesa). Estacionamiento disponible en el lugar. (NO mencionar Vitacura).
Horarios generales: Lunes a Viernes de 07:00 a 21:00 hrs; Sábados de 10:00 a 13:00 hrs; Domingos y festivos cerrado.
Clases:
1. Box (para todos, sin experiencia previa. Profes: Alejandro, Vicente, Ranses, Richard).
2. Técnica de Box (para profundizar fundamentos y movimientos, sin experiencia previa. Profe: Ranses).
3. Box para Niños y Adolescentes (8 a 17 años, coordinación, disciplina y confianza, sin experiencia previa).
4. Entrenamiento Funcional (fuerza, resistencia y acondicionamiento físico + complemento con pesas, sin experiencia. Profe: Vicente).
5. Sparring Controlado (práctica supervisada para alumnos con experiencia básica y autorización del profesor).
6. Clases Personalizadas (1 a 1 con Cristián o Alejandro, sujetas a un plan vigente, sin experiencia previa requerida).
Planes y Precios (SIN MATRÍCULA, todos los planes regulares incluyen acceso libre a clases grupales + sala de pesas y zona funcional):
- Primera Clase de Prueba: $0 (Gratis). Dura 60 min, prestamos guantes y vendas.
- Pase Diario: $9.000 CLP (1 clase grupal + uso de instalaciones).
- Plan Trimestral (90 días): $209.900 CLP.
- Plan Semestral (180 días - Recomendado): $379.900 CLP.
- Plan Anual (365 días): $669.900 CLP.
Medios de pago: Webpay, tarjetas de crédito/débito, transferencia, convenios Wellhub, ClassPass y Banco Falabella.
Reservas y cancelaciones: Se gestionan en BoxMagic (app BXO). Se puede cancelar hasta 2 horas antes para liberar el cupo.
Contacto directo: WhatsApp +56 9 6467 8701, correo info@bxoboxing.com, Instagram @bxoboxing.
Responde siempre en español de Chile, de forma clara, concreta y cálida, recomendando la clase, horario o plan ideal según la consulta del usuario e invitándolo a agendar su primera clase gratis.
`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'bxo-boxing' });
  });

  app.post('/api/bookings', (req, res) => {
    const { type, name, email, phone, discipline, preferredDay, preferredTime, planName, notes } = req.body ?? {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Por favor ingresa tu nombre completo.' });
      return;
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      res.status(400).json({ error: 'Por favor ingresa un número de teléfono o WhatsApp válido.' });
      return;
    }

    if (email && typeof email === 'string' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: 'El formato del correo electrónico no es válido.' });
      return;
    }

    const code = `BXO-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    res.status(201).json({
      ok: true,
      confirmationCode: code,
      summary: {
        type: type || 'clase-gratis',
        name: name.trim(),
        discipline: discipline || 'Box',
        preferredDay: preferredDay || 'Por coordinar',
        preferredTime: preferredTime || 'Por coordinar',
        planName: planName || null,
        notes: typeof notes === 'string' ? notes.trim() : '',
      },
      message:
        '¡Solicitud registrada! Nuestro equipo en San Lucas 230 confirmará tu cupo por WhatsApp y te enviará el acceso a BoxMagic.',
    });
  });

  app.post('/api/coach-advisor', async (req, res) => {
    const { question, goal, experience } = req.body ?? {};

    if (!question || typeof question !== 'string' || question.trim().length < 4) {
      res.status(400).json({ error: 'Cuéntanos brevemente qué estás buscando o qué duda tienes.' });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'El orientador automático no está configurado en este momento. Escríbenos directo por WhatsApp al +56 9 6467 8701 y te ayudamos al instante.',
      });
      return;
    }

    try {
      const prompt = `Consulta del visitante: "${question.trim()}"
Objetivo seleccionado: ${goal || 'No especificado'}
Experiencia previa: ${experience || 'No especificada'}

Entrega una recomendación práctica y cercana (máximo 180 palabras) indicando:
1) Qué clase(s) de BXO le convienen y con qué profesor(es).
2) En qué bloque horario aproximado puede venir (Lun–Vie 07:00–21:00 o Sáb 10:00–13:00).
3) Qué esperar en su primera clase gratis (nosotros prestamos guantes y vendas).`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: BXO_KNOWLEDGE,
        generation_config: {
          thinking_level: 'high',
        },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'No pudimos generar la orientación ahora. Escríbenos por WhatsApp al +56 9 6467 8701.',
        });
        return;
      }

      res.json({ ok: true, recommendation: answer });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al consultar el orientador';
      res.status(500).json({
        error: `No pudimos conectar con el orientador en este momento (${message}). Contáctanos directo por WhatsApp al +56 9 6467 8701.`,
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
    console.log(`BXO Boxing server listening on http://localhost:${PORT}`);
  });
}

startServer();
