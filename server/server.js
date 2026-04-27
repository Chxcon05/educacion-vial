const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Servidor de seguridad vial activo. Endpoint: POST /api/chat' });
});

const groq = new Groq({
  apiKey: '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'
});

const SYSTEM_PROMPT = `Eres un asistente especializado en seguridad vial. Tu rol es proporcionar información precisa sobre:
- Señales de tránsito y su significado
- Normas de circulación vial
- Tips de seguridad para conductores y peatones
- Información sobre señales de prohibido, warning y obligación
Responde siempre de manera clara y concisa.`;

async function generateChatResponse(userMessage) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: SYSTEM_PROMPT
      },
      {
        role: 'user',
        content: userMessage
      }
    ],
    model: 'llama-3.3-70b-versatile',
    max_tokens: 1024,
    temperature: 0.7,
    top_p: 0.9,
  });

  return chatCompletion.choices[0]?.message?.content || 'Lo siento, no pude generar una respuesta.';
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'El mensaje es requerido' });
    }

    const response = await generateChatResponse(message);
    res.json({ response });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al generar la respuesta' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor de seguridad vial corriendo en http://localhost:${PORT}`);
});