// Genera src/components/ce/tiemposReceta.ts: alinea el guion de «La receta del correo perfecto»
// con las palabras de su audio y ubica el segundo en que se nombra cada elemento de la escena.
// Uso: node scripts/generar-receta-ce.cjs
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..').split(path.sep).join('/');
const GUION = `${ROOT}/guiones/cold-email_receta_relator.txt`;
const PALABRAS = `${ROOT}/salida/cold_email/receta/palabras.json`;
const SALIDA = `${ROOT}/src/components/ce/tiemposReceta.ts`;

// Marcas en el orden en que se dicen: [clave, frase ancla del guion].
const MARCAS = [
  ['inicio', 'Todo lo anterior cabe'],
  ['inicio.partes', 'parte por parte'],
  ['inicio.fuentes', 'con la cifra que respalda'],
  ['remitente', 'Todo empieza en el remitente'],
  ['remitente.dominio', 'lo que importa es el dominio'],
  ['remitente.alternativo', 'Usamos un correo con un dominio alternativo'],
  ['remitente.registros', 'se encienden tres registros'],
  ['remitente.spf', 'SPF dice'],
  ['remitente.dkim', 'DKIM firma'],
  ['remitente.dmarc', 'Y DMARC le indica'],
  ['remitente.27', 'Con los tres activos'],
  ['remitente.76', 'solo el 7,6'],
  ['remitente.nuevo', 'Y si el dominio es nuevo'],
  ['destinatario', 'Luego viene el destinatario'],
  ['destinatario.verifica', 'eso se verifica'],
  ['destinatario.rebote', 'Una tasa de rebote'],
  ['destinatario.degrada', 'se degradan entre'],
  ['destinatario.senal', 'hay una señal'],
  ['destinatario.fria', 'Una lista fría'],
  ['destinatario.senales', 'una lista ajustada por señales'],
  ['asunto', 'Ahora el asunto'],
  ['asunto.malo', 'El error típico'],
  ['asunto.nueve', 'Nueve palabras'],
  ['asunto.gong', 'Según Gong'],
  ['asunto.ia', 'la palabra IA baja la apertura'],
  ['asunto.numeros', 'los números la bajan'],
  ['asunto.moda', 'los términos de moda 7'],
  ['asunto.social', 'la prueba social 4'],
  ['asunto.preguntas', 'y las preguntas 3'],
  ['asunto.prioridad', 'Lo único que la sube'],
  ['asunto.tacha', 'ese asunto se tacha'],
  ['asunto.nuevo', 'y queda grúas bodega norte'],
  ['asunto.tres', 'tres palabras en minúsculas'],
  ['asunto.minusculas', 'Las minúsculas suben'],
  ['asunto.vacio', 'el asunto vacío'],
  ['apertura', 'El cuerpo abre con la personalización'],
  ['apertura.mala', 'Vi que trabajas en logística'],
  ['apertura.tacha', 'no dice nada que Andrea'],
  ['apertura.buena', 'Mucho mejor es nombrar'],
  ['apertura.actividad', 'por actividad reciente logra'],
  ['apertura.empresa', 'por empresa 9'],
  ['apertura.individual', 'individual o por industria'],
  ['apertura.sin', 'y sin personalizar'],
  ['apertura.reuniones', 'En reuniones agendadas'],
  ['problema', 'Luego el problema'],
  ['problema.mala', 'Nuestra plataforma con IA'],
  ['problema.moda', 'los términos de moda bajan la respuesta'],
  ['problema.ia', 'la palabra IA 36'],
  ['problema.plataforma', 'la palabra plataforma 26'],
  ['problema.roi', 'el retorno de la inversión 17'],
  ['problema.prioridades', 'hablar de las prioridades del cliente'],
  ['problema.tacha', 'Por eso la frase cambia'],
  ['problema.buena', 'En bodegas nuevas'],
  ['prueba', 'Después viene un caso parecido'],
  ['prueba.buena', 'A un centro de distribución parecido'],
  ['prueba.asunto', 'resta 4 % cuando va en el asunto'],
  ['prueba.cuerpo', 'pero en el cuerpo suma'],
  ['prueba.tu', 'escrita en segunda persona'],
  ['oferta', 'El cierre es donde más correos fallan'],
  ['oferta.mala', 'Tienes treinta minutos'],
  ['oferta.reunion', 'esta semana baja la respuesta'],
  ['oferta.problema', 'preguntar directamente por el problema'],
  ['oferta.interes', 'Preguntar por interés'],
  ['oferta.oferta', 'y hacer una oferta'],
  ['oferta.buena', 'Camila ofrece algo'],
  ['oferta.llamado', 'Un solo llamado supera'],
  ['oferta.especifica', 'una oferta específica'],
  ['estructura', 'Con la firma'],
  ['estructura.78', 'el correo queda en 78'],
  ['estructura.oraciones', 'y cuatro oraciones'],
  ['estructura.p50', 'bajo 50 palabras'],
  ['estructura.p100', 'entre 51 y 100'],
  ['estructura.p150', 'entre 101 y 150'],
  ['estructura.p200', 'entre 151 y 200'],
  ['estructura.porOraciones', 'Por oraciones'],
  ['estructura.orden', 'El orden también cuenta'],
  ['estructura.personalizacion', 'personalización problema solución'],
  ['estructura.problema', 'problema solución y llamado'],
  ['estructura.solucion', 'solución y llamado'],
  ['estructura.llamado', 'y llamado Así'],
  ['seguimiento', 'Enviado no es terminado'],
  ['seguimiento.58', 'Solo el 58'],
  ['seguimiento.24', 'el segundo aporta'],
  ['seguimiento.12', 'el tercero 12'],
  ['seguimiento.6', 'del cuarto en adelante'],
  ['seguimiento.42', 'Quien envía uno solo'],
  ['seguimiento.empujon', 'va un empujón'],
  ['seguimiento.despedida', 'Y al final una despedida'],
  ['seguimiento.d89', 'La despedida sube la respuesta'],
  ['seguimiento.d27', 'reformular el llamado la sube'],
  ['seguimiento.d9', 'preguntar qué opinas'],
  ['seguimiento.dllamada', 'pedir una llamada rápida'],
  ['seguimiento.dcaso', 'mandar un caso de estudio'],
  ['listo', 'Así queda el correo perfecto'],
  ['listo.1', 'un dominio alternativo autenticado'],
  ['listo.2', 'una persona elegida por una señal'],
  ['listo.3', 'un asunto de tres palabras'],
  ['listo.4', 'una apertura con algo'],
  ['listo.5', 'un problema sin jerga'],
  ['listo.6', 'un caso parecido una oferta'],
  ['listo.7', 'una oferta en lugar de una reunión'],
  ['listo.8', 'menos de cien palabras'],
  ['listo.9', 'una secuencia que sabe despedirse'],
  ['listo.81', 'separan al diez por ciento superior'],
  ['listo.pregunta', 'Qué parte de tu próximo correo'],
];

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/(\d)[ .](\d{3})\b/g, '$1$2').replace(/[^a-z0-9ñ]+/g, ' ').trim();
const toks = (s) => norm(s).split(' ').filter(Boolean);

const G = toks(fs.readFileSync(GUION, 'utf8')).map((w) => ({ w }));
const { palabras, duracion } = JSON.parse(fs.readFileSync(PALABRAS, 'utf8'));
const A = [];
for (const p of palabras) { const ws = toks(p.w); ws.forEach((w, j) => A.push({ w, t: p.t0 + ((p.t1 - p.t0) * j) / ws.length })); }

// Alineación global (Needleman–Wunsch) con coincidencia difusa.
const lev = (a, b) => { if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const sim = (a, b) => (a === b ? 1 : a.length > 3 && b.length > 3 ? 1 - lev(a, b) / Math.max(a.length, b.length) : 0);
const N = G.length, M = A.length;
const S = Array.from({ length: N + 1 }, () => new Float32Array(M + 1));
const T = Array.from({ length: N + 1 }, () => new Uint8Array(M + 1));
for (let i = 1; i <= N; i++) { S[i][0] = -i; T[i][0] = 1; }
for (let j = 1; j <= M; j++) { S[0][j] = -j; T[0][j] = 2; }
for (let i = 1; i <= N; i++) for (let j = 1; j <= M; j++) {
  const s = sim(G[i - 1].w, A[j - 1].w);
  let best = S[i - 1][j] - 1, tb = 1;
  if (S[i][j - 1] - 1 > best) { best = S[i][j - 1] - 1; tb = 2; }
  const d = S[i - 1][j - 1] + (s >= 0.75 ? 2 * s : -1);
  if (d > best) { best = d; tb = 3; }
  S[i][j] = best; T[i][j] = tb;
}
const tG = new Array(N).fill(null), ok = new Array(N).fill(false);
for (let i = N, j = M; i > 0 || j > 0;) {
  const tb = T[i][j];
  if (tb === 3) { if (sim(G[i - 1].w, A[j - 1].w) >= 0.75) { tG[i - 1] = A[j - 1].t; ok[i - 1] = true; } i--; j--; }
  else if (tb === 1) i--; else j--;
}
for (let i = 0; i < N; i++) if (tG[i] == null) {
  let a = i - 1; while (a >= 0 && tG[a] == null) a--;
  let b = i + 1; while (b < N && tG[b] == null) b++;
  const ta = a >= 0 ? tG[a] : 0, tb = b < N ? tG[b] : duracion;
  tG[i] = ta + ((tb - ta) * (i - a)) / (b - a);
}
console.log(`palabras del guion casadas: ${((100 * ok.filter(Boolean).length) / N).toFixed(1)} %`);

// Tramos del guion sin pareja en el audio (posibles omisiones de la voz).
let run = [];
const faltas = [];
for (let i = 0; i <= N; i++) { if (i < N && !ok[i]) run.push(i); else { if (run.length >= 4) faltas.push(run); run = []; } }
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
for (const r of faltas) console.log(`  sin pareja ${fmt(tG[r[0]])}: ${r.map((i) => G[i].w).join(' ')}`);

const buscar = (frase, desde) => {
  const f = toks(frase);
  for (let a = desde; a + f.length <= N; a++) if (f.every((w, k) => G[a + k].w === w)) return a;
  return -1;
};
const tiempos = {}, avisos = [];
let desde = 0;
for (const [k, frase] of MARCAS) {
  const i = buscar(frase, desde);
  if (i < 0) { avisos.push(`NO HALLADA ${k}: ${frase}`); continue; }
  tiempos[k] = +Math.max(0, tG[i] - (k.includes('.') ? 0.15 : 0.3)).toFixed(2);
  desde = i + 1;
}
tiempos.inicio = 0;
if (avisos.length) console.log(avisos.join('\n'));
for (const [k] of MARCAS) if (!k.includes('.')) console.log(k.padEnd(14), fmt(tiempos[k] ?? 0));

fs.writeFileSync(SALIDA, `/**
 * Tiempos de «La receta del correo perfecto»: segundo del audio en que se nombra cada elemento.
 * GENERADO por scripts/generar-receta-ce.cjs (guion alineado con ${path.relative(ROOT, PALABRAS).split(path.sep).join('/')}): no editar a mano.
 */
export const DURACION_RECETA = ${duracion.toFixed(2)};
export const TR: Record<string, number> = ${JSON.stringify(tiempos, null, 1).replace(/\n\s*/g, ' ')};
`);
console.log(`\nescrito ${path.relative(ROOT, SALIDA)} · marcas ${Object.keys(tiempos).length}/${MARCAS.length} · avisos ${avisos.length}`);
