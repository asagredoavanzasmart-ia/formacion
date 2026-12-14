// Utilidades mínimas de Chrome DevTools Protocol: abre Chrome sin ventana y devuelve { cmd, ev, cerrar }.
const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const WS = require(path.join(__dirname, '../../node_modules/ws'));
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const get = (u) => new Promise((r, j) => http.get(u, (s) => { let d = ''; s.on('data', (x) => (d += x)); s.on('end', () => r(JSON.parse(d))); }).on('error', j));

async function abrir({ ancho = 1920, alto = 1080, escala = 1, movil = false } = {}) {
  const port = 9300 + Math.floor(Math.random() * 600);
  const dir = path.join(process.env.TEMP || '.', `cdp-video-${port}`);
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--hide-scrollbars', `--window-size=${ancho},${alto}`, `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' });
  let lista;
  for (let k = 0; k < 60; k++) { try { lista = await get(`http://127.0.0.1:${port}/json`); break; } catch { await dormir(250); } }
  const pag = lista.find((x) => x.type === 'page');
  const ws = new WS(pag.webSocketDebuggerUrl, { maxPayload: 512 * 1024 * 1024 });
  await new Promise((r) => ws.on('open', r));
  let id = 0; const pend = {};
  ws.on('message', (m) => { const d = JSON.parse(m); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } });
  const cmd = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const d = await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (d.result?.exceptionDetails) throw new Error(JSON.stringify(d.result.exceptionDetails).slice(0, 600)); return d.result?.result?.value; };
  await cmd('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: escala, mobile: movil });
  await cmd('Page.enable');
  const cerrar = () => { try { ws.close(); } catch {} chrome.kill(); };
  return { cmd, ev, cerrar, dormir };
}
module.exports = { abrir, dormir };
