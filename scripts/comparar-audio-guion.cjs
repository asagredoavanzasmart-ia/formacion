// Compara un audio transcrito (palabras con tiempo) con su tramo de guion y reporta:
//  · el % de palabras del guion encontradas,
//  · tramos del guion sin pareja en el audio (posibles frases saltadas),
//  · tramos del audio sin pareja en el guion (posibles agregados o repeticiones de la voz).
// Uso: node scripts/comparar-audio-guion.cjs <guion.txt> <palabras.json> <frase inicio> [<frase fin exclusiva>]
const fs = require('fs');
const [, , guionF, palabrasF, desdeF, hastaF] = process.argv;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim();
const toks = (s) => norm(s).split(' ').filter(Boolean);
const num = { '0': 'cero', '1': 'uno', '2': 'dos', '3': 'tres', '4': 'cuatro', '5': 'cinco', '6': 'seis', '7': 'siete', '8': 'ocho', '9': 'nueve', '10': 'diez', '20': 'veinte', '30': 'treinta', '80': 'ochenta' };

let texto = fs.readFileSync(guionF, 'utf8');
const i0 = norm(texto).indexOf(norm(desdeF));
const plano = norm(texto);
const fin = hastaF ? plano.indexOf(norm(hastaF)) : plano.length;
const G = plano.slice(i0, fin).split(' ').filter(Boolean);
const A = [];
for (const p of JSON.parse(fs.readFileSync(palabrasF, 'utf8')).palabras) for (const w of toks(p.w)) A.push({ w: num[w] ?? w, t: p.t0 });

const lev = (a, b) => { if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const sim = (a, b) => (a === b ? 1 : a.length > 3 && b.length > 3 ? 1 - lev(a, b) / Math.max(a.length, b.length) : 0);
const N = G.length, M = A.length, B = Math.max(400, Math.abs(N - M) + 300), WB = 2 * B + 1;
const S = new Float32Array((N + 1) * WB).fill(-1e9), T = new Uint8Array((N + 1) * WB);
const idx = (i, j) => { const c = Math.round((i * M) / N); const o = j - c + B; return o < 0 || o >= WB ? -1 : i * WB + o; };
S[idx(0, 0)] = 0;
for (let j = 1; j <= Math.min(M, B); j++) { const k = idx(0, j); if (k >= 0) { S[k] = -j; T[k] = 2; } }
for (let i = 1; i <= N; i++) {
  const c = Math.round((i * M) / N);
  for (let j = Math.max(0, c - B); j <= Math.min(M, c + B); j++) {
    const k = idx(i, j); let best = -1e9, tb = 0;
    const ku = idx(i - 1, j); if (ku >= 0 && S[ku] - 1 > best) { best = S[ku] - 1; tb = 1; }
    if (j > 0) {
      const kl = idx(i, j - 1); if (kl >= 0 && S[kl] - 1 > best) { best = S[kl] - 1; tb = 2; }
      const kd = idx(i - 1, j - 1); if (kd >= 0) { const s = sim(G[i - 1], A[j - 1].w); const v = S[kd] + (s >= 0.75 ? 2 * s : -1); if (v > best) { best = v; tb = 3; } }
    }
    S[k] = best; T[k] = tb;
  }
}
const okG = new Array(N).fill(false), okA = new Array(M).fill(false);
for (let i = N, j = M; i > 0 || j > 0;) {
  const tb = T[idx(i, j)];
  if (tb === 3) { if (sim(G[i - 1], A[j - 1].w) >= 0.75) { okG[i - 1] = true; okA[j - 1] = true; } i--; j--; }
  else if (tb === 1) i--; else j--;
}
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
console.log(`palabras del guion encontradas: ${((100 * okG.filter(Boolean).length) / N).toFixed(1)} % (${N} palabras) · audio ${M} palabras`);
// Tramos sin pareja de 6+ palabras seguidas (los cortos son errores de transcripción).
const tramos = (ok, min) => { const r = []; let a = -1; for (let k = 0; k <= ok.length; k++) { if (k < ok.length && !ok[k]) { if (a < 0) a = k; } else if (a >= 0) { if (k - a >= min) r.push([a, k]); a = -1; } } return r; };
const g = tramos(okG, 6), au = tramos(okA, 6);
console.log(`\nGuion sin pareja en el audio (${g.length}):`);
for (const [a, b] of g) console.log(' ·', G.slice(a, b).join(' '));
console.log(`\nAudio sin pareja en el guion (${au.length}):`);
for (const [a, b] of au) console.log(` · ${fmt(A[a].t)}–${fmt(A[b - 1].t)}:`, A.slice(a, b).map((x) => x.w).join(' '));
