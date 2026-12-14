// Transcribe un audio con tiempos por palabra (Whisper base local, sin internet).
// Uso: node scripts/transcribir-palabras.mjs <audio> <salida.json>
// Escribe { duracion, palabras: [{ w, t0, t1 }] } — el formato que leen los generadores de tiempos.
import { env, pipeline } from 'file:///C:/tmp/audio-transcription/node_modules/@huggingface/transformers/dist/transformers.node.mjs';
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const FF = 'C:/Program Files/DownloadHelper CoApp/ffmpeg.exe';
const run = (a) => new Promise((res, rej) => { const p = spawn(FF, a); const b = []; p.stdout.on('data', (x) => b.push(x)); p.on('close', (c) => (c === 0 ? res(Buffer.concat(b)) : rej(c))); });
env.allowRemoteModels = false;
const m = await pipeline('automatic-speech-recognition', 'Xenova/whisper-base', { dtype: 'q8', session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 } });
const [, , src, dest] = process.argv;

const raw = await run(['-v', 'error', '-i', src, '-ar', '16000', '-ac', '1', '-f', 'f32le', 'pipe:1']);
const s = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4).slice();
const dur = s.length / 16000;
const palabras = [];
// Trozos de 60 s con 2 s de margen a cada lado; cada palabra se queda en el trozo donde empieza.
for (let off = 0; off < dur; off += 60) {
  const a = Math.max(0, off - 2), b = Math.min(dur, off + 62);
  const r = await m(s.slice(Math.round(a * 16000), Math.round(b * 16000)), { chunk_length_s: 30, stride_length_s: 5, return_timestamps: 'word', language: 'spanish', task: 'transcribe' });
  for (const c of r.chunks) {
    const t0 = (c.timestamp[0] ?? 0) + a, t1 = (c.timestamp[1] ?? c.timestamp[0] ?? 0) + a;
    if (t0 >= off && t0 < off + 60) palabras.push({ w: c.text.trim(), t0: +t0.toFixed(2), t1: +t1.toFixed(2) });
  }
  console.log(`${Math.min(off + 60, Math.round(dur))}/${Math.round(dur)} s · ${palabras.length} palabras`);
}
writeFileSync(dest, JSON.stringify({ duracion: dur, palabras }));
console.log(`${dur.toFixed(0)} s, ${palabras.length} palabras → ${dest}`);
