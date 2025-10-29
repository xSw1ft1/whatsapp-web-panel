import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode';

let client;
let isReady = false;

export function startWhatsApp() {
  return new Promise((resolve, reject) => {
    if (isReady) {
      resolve(null);
      return;
    }

    client = new Client({
      authStrategy: new LocalAuth({ clientId: 'session' }),
      puppeteer: { headless: true, args: ['--no-sandbox'] }
    });

    client.on('qr', qr => {
      qrcode.toDataURL(qr).then(url => resolve(url));
    });

    client.on('ready', () => {
      isReady = true;
      console.log('💬 WhatsApp hazır!');
      resolve(null);
    });

    client.on('auth_failure', err => reject(err));
    client.initialize();
  });
}

export async function sendWhatsAppMessage(phoneNumbers, message) {
  if (!isReady) throw new Error('WhatsApp client hazır değil');

  const results = [];
  for (let number of phoneNumbers) {
    try {
      const id = number.includes('@c.us') ? number : number + '@c.us';
      await client.sendMessage(id, message);
      results.push({ number, status: 'sent' });
    } catch (err) {
      results.push({ number, status: 'failed', error: err.message });
    }
  }
  return results;
}
