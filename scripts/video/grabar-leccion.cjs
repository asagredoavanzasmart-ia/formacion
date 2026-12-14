// Graba una lección de una clase guiada como video MP4 (1920×1080, 30 cuadros/s) cuadro a cuadro.
// Uso: node scripts/video/grabar-leccion.cjs <config.json> <n.º de lección> [segundos máximos para prueba]
// El servidor de desarrollo debe estar en http://127.0.0.1:3000/formacion/.
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { abrir, dormir } = require('./cdp.cjs');

const [, , archivoConfig, nLeccion, maxSeg] = process.argv;
const cfg = JSON.parse(fs.readFileSync(archivoConfig, 'utf8'));
const L = cfg.lecciones[+nLeccion];
const FPS = cfg.fps ?? 30;
const ANCHO = cfg.ancho ?? 1920, ALTO = cfg.alto ?? 1080;
const PORTADA = L.encabezado ? (cfg.segundosEncabezado ?? 3) : 0; // segundos del título de la lección, en silencio
const COLA = cfg.segundosCola ?? 1; // segundos finales para el fundido
const raiz = path.join(__dirname, '../..');
const salidaDir = path.join(raiz, cfg.salida, L.carpeta ?? "");
fs.mkdirSync(salidaDir, { recursive: true });
const nombre = L.nombre ?? `${String(+nLeccion + 1).padStart(2, "0")}_${L.archivo}`;
let durContenido = L.fin - L.inicio;
if (maxSeg) durContenido = Math.min(durContenido, +maxSeg);
const total = PORTADA + durContenido + COLA;
const nCuadros = Math.round(total * FPS);

(async () => {
  // 1) Audio de la lección: silencio del título + tramo del audio de la clase + cola, con fundidos.
  const wav = path.join(require("os").tmpdir(), `audio-${process.pid}.wav`);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(L.inicio), '-t', String(durContenido + COLA), '-i', path.join(raiz, cfg.audio),
    '-af', `adelay=${Math.round(PORTADA * 1000)}:all=1,afade=t=out:st=${(total - 0.8).toFixed(2)}:d=0.8,apad=whole_dur=${total.toFixed(3)}`,
    '-ar', '48000', '-ac', '2', wav]);

  // 2) Chrome sin ventana con el reloj virtual inyectado.
  const VISTA = cfg.vista ?? ANCHO; // ancho CSS de la página; se amplía hasta ANCHO para que el texto se lea en video
  const { cmd, ev, cerrar } = await abrir({ ancho: VISTA, alto: Math.round((VISTA * ALTO) / ANCHO), escala: ANCHO / VISTA });
  await cmd('Page.addScriptToEvaluateOnNewDocument', { source: fs.readFileSync(path.join(__dirname, 'reloj-virtual.js'), 'utf8') });
  await cmd('Page.navigate', { url: `${cfg.url}?clase=${cfg.clase}&fullscreen=1` });
  for (let k = 0; k < 120; k++) { await dormir(500); if (await ev(`!!document.querySelector('audio[data-guiado]') && document.fonts.status === 'loaded'`)) break; }
  await dormir(3000);

  // Pantalla limpia: sin barra lateral, sin reproductor, sin botones; solo la diapositiva.
  await ev(`[...document.querySelectorAll('button')].find(b => b.querySelector('svg.lucide-x') && b.getBoundingClientRect().left < 300)?.click()`);
  await dormir(1500);
  await ev(`(() => {
    const ocultar = (el) => el && (el.style.display = 'none');
    const btn = (re) => [...document.querySelectorAll('button')].find(b => re.test(b.getAttribute('aria-label') || b.title || b.textContent));
    ocultar(btn(/Reproducir la clase completa/)?.parentElement);
    ocultar(btn(/^Siguiente$/)?.parentElement);
    ocultar(btn(/Pantalla Completa|Salir de pantalla/)?.parentElement);
    ocultar([...document.querySelectorAll('button')].find(b => b.querySelector('svg.lucide-menu'))?.parentElement);
    const st = document.createElement('style');
    st.textContent = '*{cursor:none!important} ::-webkit-scrollbar{display:none}';
    document.head.appendChild(st);
  })()`);
  await dormir(800);

  const clic = (texto) => ev(`(() => { const b = [...document.querySelectorAll('button')].find(b => b.textContent.replace(/^\\d+/, '').trim() === ${JSON.stringify(texto)}); if (!b) return false; b.click(); return true; })()`);
  // Arranca en el título de la lección (o en la primera diapositiva si no tiene).
  if (!(await clic(L.encabezado ?? L.primera))) throw new Error('No encontré la diapositiva ' + (L.encabezado ?? L.primera));
  await dormir(2500);
  await ev(`__V.iniciar()`);

  // 3) Cuadros a una carpeta temporal; el video se arma al final (un tubo directo a ffmpeg llegó a trabarse).
  const mp4 = path.join(salidaDir, `${nombre}.mp4`);
  const dirCuadros = path.join(require('os').tmpdir(), `cuadros-${process.pid}`);
  fs.rmSync(dirCuadros, { recursive: true, force: true });
  fs.mkdirSync(dirCuadros, { recursive: true });
  const escribir = async (buf, f) => fs.promises.writeFile(path.join(dirCuadros, `${String(f).padStart(6, '0')}.jpg`), buf);

  // Vigía: si un paso tarda más de 15 s, avisa cuál es.
  let etapa = '', desde = Date.now();
  const marca = (e) => { etapa = e; desde = Date.now(); };
  const vigia = setInterval(() => { if (Date.now() - desde > 15000) console.log('TRABADO en', etapa, Math.round((Date.now() - desde) / 1000), 's'); }, 5000);
  const paso = 1000 / FPS;
  let guiado = false;
  const t0 = Date.now();
  for (let f = 0; f < nCuadros; f++) {
    const tv = f / FPS; // segundo del video
    if (tv >= PORTADA && !guiado) {
      // Pasa a la primera diapositiva de la lección y enciende la clase guiada en su punto del audio.
      if (L.encabezado) await clic(L.primera);
      await ev(`(() => { const b = [...document.querySelectorAll('button')].find(b => /Reproducir la clase completa/.test(b.getAttribute('aria-label') || '')); b.click(); const a = document.querySelector('audio[data-guiado]'); a.muted = true; a.pause(); })()`);
      guiado = true;
    }
    marca(`cuadro ${f} audio`);
    if (guiado) {
      const ta = Math.min(L.inicio + (tv - PORTADA), L.fin - 0.05);
      await ev(`(() => { const a = document.querySelector('audio[data-guiado]'); if (!a.paused) a.pause(); a.currentTime = ${ta.toFixed(4)}; })()`);
    }
    // Dos pasos de reloj por cuadro (como a 60 Hz): la escena nueva se monta y se sincroniza en el mismo cuadro.
    marca(`cuadro ${f} reloj`);
    const tA = Date.now();
    await ev(`(async () => { __V.avanzar(${(paso / 2).toFixed(4)}); await __V.respirar(3); __V.avanzar(${(paso / 2).toFixed(4)}); await __V.respirar(4); await new Promise(r => __RT.setTimeout(r, 0)); })()`);
    marca(`cuadro ${f} captura`);
    const tB = Date.now();
    const s = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 95, optimizeForSpeed: true });
    await escribir(Buffer.from(s.result.data, 'base64'), f);
    if (process.env.PERFIL && f % 15 === 0) console.log('perfil', tv.toFixed(1), 'reloj', tB - tA, 'ms · captura', Date.now() - tB, 'ms · anims', await ev('document.getAnimations().length'), '· nodos', await ev('document.getElementsByTagName("*").length'));
    if (f % (FPS * 10) === 0) {
      const seg = (Date.now() - t0) / 1000;
      const resta = f ? (seg / f) * (nCuadros - f) : 0;
      console.log(`${nombre}: ${(f / FPS).toFixed(0)}/${total.toFixed(0)} s · ${(f / Math.max(1, seg)).toFixed(1)} cuadros/s · faltan ~${(resta / 60).toFixed(1)} min`);
    }
  }
  clearInterval(vigia);
  cerrar();
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(dirCuadros, '%06d.jpg'), '-i', wav,
    '-vf', `fade=t=in:st=0:d=0.5,fade=t=out:st=${(total - 0.8).toFixed(2)}:d=0.8,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'animation', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', mp4], { stdio: 'inherit' });
  fs.rmSync(dirCuadros, { recursive: true, force: true });
  fs.unlinkSync(wav);
  console.log('Listo:', mp4);
})().catch((e) => { console.error(e); process.exit(1); });
