const els = {
  wsUrl: document.getElementById('wsUrl'),
  btnConnect: document.getElementById('btnConnect'),
  btnDisconnect: document.getElementById('btnDisconnect'),
  btnStart: document.getElementById('btnStart'),
  btnStop: document.getElementById('btnStop'),
  btnSend: document.getElementById('btnSend'),
  btnSpeak: document.getElementById('btnSpeak'),
  video: document.getElementById('video'),
  textOut: document.getElementById('textOut'),
  status: document.getElementById('status')
};

let ws = null;
let mediaStream = null;

function setStatus(msg) {
  els.status.textContent = `Estado: ${msg}`;
}

function setConnected(state) {
  els.btnConnect.disabled = state;
  els.btnDisconnect.disabled = !state;
  els.btnSend.disabled = !state;
}

function setCamera(state) {
  els.btnStart.disabled = state;
  els.btnStop.disabled = !state;
}

async function startCamera() {
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
    els.video.srcObject = mediaStream;
    setCamera(true);
    setStatus('Cámara activa');
  } catch (e) {
    console.error(e);
    setStatus('Error de cámara: ' + e.message);
  }
}

function stopCamera() {
  if (mediaStream) {
    mediaStream.getTracks().forEach(t => t.stop());
    mediaStream = null;
  }
  els.video.srcObject = null;
  setCamera(false);
  setStatus('Cámara detenida');
}

// MVP: de momento solo “ping” y eco de texto desde el backend
function connectWS() {
  const url = els.wsUrl.value.trim();
  ws = new WebSocket(url);

  ws.onopen = () => {
    setConnected(true);
    setStatus('WS conectado');
  };
  ws.onmessage = (evt) => {
    try {
      const data = JSON.parse(evt.data);
      if (data.msg_type === 'text' || data.msg_type === 'status') {
        els.textOut.textContent = (els.textOut.textContent + '\n' + data.text).trim();
        els.btnSpeak.disabled = false;
      }
    } catch (e) {
      console.warn('Mensaje no-JSON', evt.data);
    }
  };
  ws.onclose = () => {
    setConnected(false);
    setStatus('WS desconectado');
  };
  ws.onerror = (e) => {
    console.error('WS error', e);
    setStatus('WS error');
  };
}

function disconnectWS() {
  if (ws) {
    ws.close();
    ws = null;
  }
}

function sendPing() {
  if (!ws || ws.readyState !== 1) return;
  const msg = { msg_type: 'ping' };
  ws.send(JSON.stringify(msg));
}

function speakOut() {
  const txt = els.textOut.textContent.trim();
  if (!txt) return;
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = 'es-ES'; // ajusta idioma/acento
    speechSynthesis.speak(u);
  } else {
    alert('SpeechSynthesis no disponible en este navegador.');
  }
}

els.btnStart.addEventListener('click', startCamera);
els.btnStop.addEventListener('click', stopCamera);
els.btnConnect.addEventListener('click', connectWS);
els.btnDisconnect.addEventListener('click', disconnectWS);
els.btnSend.addEventListener('click', sendPing);
els.btnSpeak.addEventListener('click', speakOut);

// Sugerencia: sirve esta carpeta con un servidor estático (ej. VS Code Live Server)
// y abre index.html desde http://localhost:PORT
