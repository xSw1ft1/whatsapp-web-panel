import { useState } from "react";
import axios from "axios";

function App() {
  const [qr, setQr] = useState(null);
  const [numbers, setNumbers] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState([]);

  const startSession = async () => {
    try {
      const res = await axios.get("https://YOUR_RENDER_BACKEND_URL.onrender.com/api/start-session");
      if (res.data.qr) setQr(res.data.qr);
      else alert("Oturum zaten açık!");
    } catch {
      alert("QR alınamadı, backend çalışıyor mu?");
    }
  };

  const sendMessage = async () => {
    const phoneNumbers = numbers.split(",").map(n => n.trim());
    try {
      const res = await axios.post("https://YOUR_RENDER_BACKEND_URL.onrender.com/api/send-message", {
        phoneNumbers,
        message
      });
      setStatus(res.data.results);
    } catch {
      alert("Mesaj gönderilemedi");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>WhatsApp Modülü</h1>
      <button onClick={startSession}>QR Kod ile Giriş Yap</button>
      {qr && <img src={qr} alt="QR Kod" style={{ width: 250 }} />}

      <div style={{ marginTop: 20 }}>
        <textarea
          placeholder="Numaraları virgül ile ayırın"
          value={numbers}
          onChange={e => setNumbers(e.target.value)}
        />
        <textarea
          placeholder="Mesajınızı yazın"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Mesaj Gönder</button>
      </div>

      {status.length > 0 && <pre>{JSON.stringify(status, null, 2)}</pre>}
    </div>
  );
}

export default App;
