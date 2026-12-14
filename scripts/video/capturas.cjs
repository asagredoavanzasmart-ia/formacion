// Capturas de control de una clase guiada en instantes del audio.
// Uso: node scripts/video/capturas.cjs <clase> <carpeta> <pc|movil> <oscuro 0|1> t1 t2 ...
const fs = require('fs');
const path = require('path');
const { abrir, dormir } = require('./cdp.cjs');
const [, , clase, dir, modo, oscuro, ...ts] = process.argv;
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const movil = modo === 'movil';
  const { cmd, ev, cerrar } = await abrir(movil ? { ancho: 390, alto: 844, escala: 2, movil: true } : (process.env.FULL ? { ancho: 1280, alto: 720 } : { ancho: 1440, alto: 900 }));
  if (oscuro === '1') await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  await cmd('Page.navigate', { url: `http://127.0.0.1:3000/formacion/?clase=${clase}${process.env.FULL ? "&fullscreen=1" : ""}` });
  for (let k = 0; k < 120; k++) { await dormir(500); if (await ev(`!!document.querySelector('audio[data-guiado]')`)) break; }
  await dormir(2500);
  if (oscuro === '1') { await ev(`[...document.querySelectorAll('button')].find(b=>b.querySelector('svg.lucide-moon'))?.click()`); await dormir(600); }
  await ev(`[...document.querySelectorAll('button')].find(b => /Reproducir la clase completa/.test(b.getAttribute('aria-label') || ''))?.click()`);
  await dormir(500);
  for (const t of ts) {
    await ev(`(() => { const a = document.querySelector('audio[data-guiado]'); a.muted = true; a.pause(); a.currentTime = ${+t}; })()`);
    await dormir(1800);
    const s = await cmd('Page.captureScreenshot', { format: 'png' });
    const f = path.join(dir, `c_${String(Math.round(+t * 10)).padStart(6, '0')}.png`);
    fs.writeFileSync(f, Buffer.from(s.result.data, 'base64'));
    console.log(f);
  }
  cerrar();
})();
