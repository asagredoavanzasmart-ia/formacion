// Genera una imagen de portada (1920×1080 PNG) por cada video de lección.
// Uso: node scripts/video/portadas.cjs <config.json> [n.º de lección...]
// Toma un cuadro del propio video como ilustración y lo monta junto al título, con el estilo de la clase.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { abrir, dormir } = require('./cdp.cjs');

const [, , archivoConfig, ...solo] = process.argv;
const cfg = JSON.parse(fs.readFileSync(archivoConfig, 'utf8'));
const raiz = path.join(__dirname, '../..');
const dirPortadas = path.join(raiz, cfg.salida, 'portadas');
fs.mkdirSync(dirPortadas, { recursive: true });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

(async () => {
  const { cmd, ev, cerrar } = await abrir({ ancho: 1920, alto: 1080, escala: 1 });
  for (const [i, L] of cfg.lecciones.entries()) {
    if (solo.length && !solo.includes(String(i))) continue;
    const mp4 = path.join(raiz, cfg.salida, L.carpeta ?? '', `${L.nombre}.mp4`);
    const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString();
    const t = L.portadaSeg ?? dur * 0.55;
    const cuadro = path.join(dirPortadas, `_cuadro${i}.jpg`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(t), '-i', mp4, '-frames:v', '1', '-vf', 'crop=1636:920:142:80', '-q:v', '2', cuadro]);
    const img = 'data:image/jpeg;base64,' + fs.readFileSync(cuadro).toString('base64');

    // «03 Roles de influencia (a) - Roles, comprador…» → número, título y bajada.
    const m = L.nombre.match(/^(\d+)\s+(.*?)(?:\s*\([ab]\))?(?:\s+-\s+(.*))?$/);
    const [, num, titulo, bajada] = m;
    const parte = (L.carpeta || '').replace('Parte ', '');
    const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&family=Ubuntu:wght@500;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;background:#f3f4f8;font-family:Arimo,sans-serif;position:relative}
.blob{position:absolute;border-radius:50%;filter:blur(90px)}
.b1{width:900px;height:900px;left:-250px;top:-350px;background:rgba(251,146,60,.28)}
.b2{width:800px;height:800px;right:-200px;bottom:-350px;background:rgba(236,72,153,.22)}
.izq{position:absolute;left:120px;top:0;bottom:0;width:760px;display:flex;flex-direction:column;justify-content:center}
.curso{font:700 30px Ubuntu;letter-spacing:.12em;text-transform:uppercase;color:#f97316}
.parte{margin-top:26px;display:inline-flex;gap:14px;align-items:center;font:500 30px Ubuntu;color:#475569}
.chip{background:linear-gradient(90deg,#f97316,#ec4899);color:#fff;border-radius:999px;padding:8px 26px;font-weight:700}
h1{margin-top:34px;font:700 104px/1.04 Ubuntu;color:#0f172a;letter-spacing:-.01em}
h1 span{background:linear-gradient(90deg,#f97316,#ec4899);-webkit-background-clip:text;color:transparent}
.raya{margin-top:40px;width:180px;height:10px;border-radius:9px;background:linear-gradient(90deg,#f97316,#ec4899)}
.bajada{margin-top:36px;font:400 40px/1.3 Arimo;color:#334155;max-width:720px}
.der{position:absolute;right:90px;top:50%;width:900px;height:506px;transform:translateY(-50%) rotate(-2deg);border-radius:28px;overflow:hidden;
  box-shadow:0 40px 90px rgba(15,23,42,.22),0 8px 24px rgba(15,23,42,.10);border:10px solid #fff;background:#fff}
.der img{width:100%;height:100%;object-fit:cover;display:block}
.num{position:absolute;right:70px;top:70px;font:700 64px Ubuntu;color:#fff;width:132px;height:132px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f97316,#ec4899);box-shadow:0 16px 40px rgba(236,72,153,.35);z-index:2}
</style></head><body>
<div class="blob b1"></div><div class="blob b2"></div>
<div class="izq">
  <div class="curso">Ventas complejas</div>
  <div class="parte"><span class="chip">Parte ${esc(parte)}</span><span>Lección ${esc(num)}</span></div>
  <h1>${titulo.split(' ').map((w, k, a) => (k === a.length - 1 && a.length > 1 ? `<span>${esc(w)}</span>` : esc(w))).join(' ')}</h1>
  <div class="raya"></div>
  ${bajada ? `<div class="bajada">${esc(bajada)}</div>` : ''}
</div>
<div class="der"><img src="${img}"></div>
<div class="num">${esc(num)}</div>
</body></html>`;
    const tmp = path.join(dirPortadas, `_p${i}.html`);
    fs.writeFileSync(tmp, html);
    await cmd('Page.navigate', { url: 'file:///' + tmp.replace(/\\/g, '/') });
    for (let k = 0; k < 40; k++) { await dormir(250); if (await ev(`document.readyState === 'complete' && document.fonts.status === 'loaded'`)) break; }
    await dormir(400);
    const s = await cmd('Page.captureScreenshot', { format: 'png' });
    const salida = path.join(dirPortadas, `${L.carpeta} - ${L.nombre}.png`);
    fs.writeFileSync(salida, Buffer.from(s.result.data, 'base64'));
    fs.unlinkSync(tmp); fs.unlinkSync(cuadro);
    console.log('Portada:', salida);
  }
  cerrar();
})().catch((e) => { console.error(e); process.exit(1); });
