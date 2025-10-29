import express from 'express';
import cors from 'cors';
import { startWhatsApp, sendWhatsAppMessage } from './whatsapp.js';

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/api/start-session', async (req, res) => {
  try {
    const qr = await startWhatsApp();
    res.json({ qr });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/send-message', async (req, res) => {
  const { phoneNumbers, message } = req.body;
  try {
    const results = await sendWhatsAppMessage(phoneNumbers, message);
    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('✅ Backend running on port 5000'));
