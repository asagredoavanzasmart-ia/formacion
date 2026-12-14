import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Thumbnail } from '@remotion/player';
import { Shell } from '../slideKit';
import { tono, ac, pop, NARANJA, ROSA, VERDE } from '../remotion/comun';
import { EscenaSincronizada } from '../remotion/EscenaSincronizada';
import { guiadoCE, finesCE } from '../../data/guiadoCE';
import { TR, DURACION_RECETA } from './tiemposReceta';

/**
 * La receta del correo perfecto: última página de «Correo en frío B2B», continúa el audio de la clase.
 * Un correo de ejemplo se escribe parte por parte; junto a cada parte aparece su indicador con la
 * recomendación y la cifra que la respalda (las mismas fuentes de la clase: Gong, SmartReach 2026,
 * Le Plaisir). Al final el correo queda completo, con cada parte en verde.
 * Cada elemento entra cuando la voz lo nombra: los segundos salen de tiemposReceta.ts
 * (node scripts/generar-receta-ce.cjs), relativos al inicio de esta página dentro del audio de la clase.
 */

const FPS = 30;
const ROJO = '#e5484d';
type C = ReturnType<typeof tono>;
/* Segundo del audio en que se nombra un elemento. */
const m = (k: string) => TR[k] ?? 0;

export const PASOS = [
  { id: 'inicio', r: 'El correo' },
  { id: 'remitente', r: 'Remitente' },
  { id: 'destinatario', r: 'Destinatario' },
  { id: 'asunto', r: 'Asunto' },
  { id: 'apertura', r: 'Apertura' },
  { id: 'problema', r: 'Problema' },
  { id: 'prueba', r: 'Prueba' },
  { id: 'oferta', r: 'Oferta' },
  { id: 'estructura', r: 'Largo y orden' },
  { id: 'seguimiento', r: 'Seguimiento' },
  { id: 'listo', r: 'Listo' },
].map((p) => ({ ...p, a: m(p.id) }));
const FIN = DURACION_RECETA;
const A: Record<string, number> = Object.fromEntries(PASOS.map((p) => [p.id, p.a]));
const finDe = (i: number) => (i + 1 < PASOS.length ? PASOS[i + 1].a : FIN + 5);
export const pasoEn = (t: number) => { let k = 0; PASOS.forEach((p, i) => { if (t >= p.a) k = i; }); return k; };

/* Tamaños de letra: en vertical nada baja de 28 unidades (13 px reales en un teléfono). */
const tamanos = (v: boolean) => (v
  ? { xs: 28, s: 28, m: 28, l: 36, xl: 60, gut: 46 }
  : { xs: 20, s: 22, m: 22, l: 30, xl: 56, gut: 40 });
type F = ReturnType<typeof tamanos>;

const fmt = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${String(Math.abs(v)).replace('.', ',')} %`;

/* ---------- texto que se escribe ---------- */
type Seg = { txt: string; st?: React.CSSProperties };
const Tecleo: React.FC<{ segs: Seg[]; t: number; t0: number; cps?: number }> = ({ segs, t, t0, cps = 42 }) => {
  let n = Math.max(0, Math.floor((t - t0) * cps));
  return (
    <>
      {segs.map((s, i) => {
        const k = Math.min(s.txt.length, n);
        n -= k;
        return (
          <span key={i} style={s.st}>
            {s.txt.slice(0, k)}
            <span style={{ opacity: 0 }}>{s.txt.slice(k)}</span>
          </span>
        );
      })}
    </>
  );
};
const largo = (segs: Seg[]) => segs.reduce((a, s) => a + s.txt.length, 0);

/* Tachado que se dibuja de izquierda a derecha. */
const tachado = (p: number): React.CSSProperties => ({
  backgroundImage: `linear-gradient(${ROJO}, ${ROJO})`, backgroundRepeat: 'no-repeat',
  backgroundSize: `${p * 100}% 3px`, backgroundPosition: '0 55%', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
});

/* ---------- piezas del indicador ---------- */
const Insignia: React.FC<{ n: number; est: 'pend' | 'act' | 'ok'; t: number; f: F; op?: number }> = ({ n, est, t, f, op = 1 }) => {
  const d = f.gut - 8;
  const bg = est === 'ok' ? VERDE : est === 'act' ? `linear-gradient(135deg, ${NARANJA}, ${ROSA})` : '#9ca3af';
  return (
    <div style={{ width: d, height: d, borderRadius: d, background: bg, color: '#fff', fontWeight: 800, fontSize: f.xs, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: op, scale: est === 'act' ? String(1 + 0.05 * Math.sin(t * 5)) : '1' }}>
      {est === 'ok' ? '✓' : n}
    </div>
  );
};

const Chip: React.FC<{ txt: string; color: string; op: number; f: F; lleno?: boolean }> = ({ txt, color, op, f, lleno }) =>
  (
    <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 99, fontSize: f.xs, fontWeight: 700, color: lleno ? '#fff' : color, background: lleno ? color : `${color}22`, opacity: op, translate: `0 ${(1 - op) * 6}px`, whiteSpace: 'nowrap' }}>
      {txt}
    </span>
  );

const CandadoMini: React.FC<{ cerrado: number; s: number }> = ({ cerrado, s }) => (
  <svg width={s} height={s * 1.15} viewBox="0 0 40 46" style={{ flexShrink: 0 }}>
    <path d={`M 11 ${22 - 6 * (1 - cerrado)} V ${14 - 6 * (1 - cerrado)} a 9 9 0 0 1 18 0 V ${22 - 6 * (1 - cerrado) - 4 * (1 - cerrado)}`} fill="none" stroke={cerrado > 0.5 ? VERDE : '#9ca3af'} strokeWidth={5} strokeLinecap="round" />
    <rect x={4} y={20} width={32} height={24} rx={6} fill={cerrado > 0.5 ? VERDE : '#9ca3af'} />
    <circle cx={20} cy={31} r={4} fill="#fff" opacity={0.9} />
  </svg>
);

/* Barras divergentes: lo que suma a la derecha (verde), lo que resta a la izquierda (rojo). */
const Divergentes: React.FC<{ filas: { r: string; v: number }[]; max: number; t: number; ts: number[]; c: C; f: F; activa?: number }> = ({ filas, max, t, ts, c, f, activa = -1 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: f.xs * 0.45 }}>
    {filas.map((x, i) => {
      const t0 = ts[i];
      const u = ac(t, t0, t0 + 0.7);
      const w = (Math.abs(x.v) / max) * 48 * u;
      const col = x.v >= 0 ? VERDE : ROJO;
      return (
        <div key={x.r} style={{ display: 'grid', gridTemplateColumns: '42% 1fr', alignItems: 'center', gap: 10, opacity: ac(t, t0 - 0.2, t0 + 0.2) }}>
          <span style={{ fontSize: f.xs, color: i === activa ? c.texto : c.tenue, fontWeight: i === activa ? 800 : 500, textAlign: 'right', lineHeight: 1.15 }}>{x.r}</span>
          <div style={{ position: 'relative', height: f.xs * 1.35 }}>
            <div style={{ position: 'absolute', left: '50%', top: -3, bottom: -3, width: 2, background: c.apagado }} />
            <div style={{ position: 'absolute', top: 2, bottom: 2, borderRadius: 6, background: col, opacity: i === activa ? 1 : 0.85, left: x.v >= 0 ? '50%' : `${50 - w}%`, width: `${w}%` }} />
            <span style={{ position: 'absolute', top: '50%', fontSize: f.xs, fontWeight: 800, color: col, whiteSpace: 'nowrap', opacity: ac(t, t0 + 0.5, t0 + 0.8), ...(x.v >= 0 ? { right: 'calc(50% + 8px)', translate: '0 -50%' } : { left: 'calc(50% + 8px)', translate: '0 -50%' }) }}>{fmt(x.v)}</span>
          </div>
        </div>
      );
    })}
  </div>
);

/* Barras simples desde la izquierda. */
const Barras: React.FC<{ filas: { r: string; v: number; txt?: string }[]; max: number; t: number; ts: number[]; c: C; f: F; activa?: number; color?: string }> = ({ filas, max, t, ts, c, f, activa = -1, color = NARANJA }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: f.xs * 0.5 }}>
    {filas.map((x, i) => {
      const t0 = ts[i];
      const u = ac(t, t0, t0 + 0.7);
      return (
        <div key={x.r} style={{ display: 'grid', gridTemplateColumns: '40% 1fr', alignItems: 'center', gap: 10, opacity: ac(t, t0 - 0.2, t0 + 0.2) }}>
          <span style={{ fontSize: f.xs, color: i === activa ? c.texto : c.tenue, fontWeight: i === activa ? 800 : 500, textAlign: 'right', lineHeight: 1.15 }}>{x.r}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ height: f.xs * 1.3, borderRadius: 6, width: `${(x.v / max) * 78 * u}%`, background: i === activa ? `linear-gradient(90deg, ${NARANJA}, ${ROSA})` : color, opacity: i === activa || activa < 0 ? 1 : 0.45 }} />
            <span style={{ fontSize: f.xs, fontWeight: 800, color: c.texto, opacity: ac(t, t0 + 0.5, t0 + 0.8), whiteSpace: 'nowrap' }}>{x.txt ?? `${String(x.v).replace('.', ',')} %`}</span>
          </div>
        </div>
      );
    })}
  </div>
);

/* Columnas verticales pequeñas. */
const Columnas: React.FC<{ filas: { r: string; v: number }[]; max: number; t: number; ts: number[]; c: C; f: F; activa: number; alto: number }> = ({ filas, max, t, ts, c, f, activa, alto }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: alto }}>
    {filas.map((x, i) => {
      const t0 = ts[i];
      const u = ac(t, t0, t0 + 0.7);
      return (
        <div key={x.r} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', opacity: ac(t, t0 - 0.2, t0 + 0.2) }}>
          <span style={{ fontSize: f.xs, fontWeight: 800, color: i === activa ? NARANJA : c.texto }}>{String(x.v).replace('.', ',')}</span>
          <div style={{ width: '70%', height: (alto - f.xs * 2.8) * (x.v / max) * u, borderRadius: '6px 6px 2px 2px', background: i === activa ? `linear-gradient(180deg, ${NARANJA}, ${ROSA})` : c.apagado }} />
          <span style={{ fontSize: f.xs, color: c.tenue, marginTop: 4, whiteSpace: 'nowrap' }}>{x.r}</span>
        </div>
      );
    })}
  </div>
);

const Cifra: React.FC<{ v: string; txt: string; color: string; op: number; f: F; c: C }> = ({ v, txt, color, op, f, c }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, opacity: op, translate: `0 ${(1 - op) * 8}px` }}>
    <span style={{ fontSize: f.xl, fontWeight: 900, color, lineHeight: 1 }}>{v}</span>
    <span style={{ fontSize: f.s, color: c.texto, lineHeight: 1.2 }}>{txt}</span>
  </div>
);

/* ---------- el correo ---------- */
const DE: Seg[] = [{ txt: 'Camila Rojas <camila@' }, { txt: 'contactomantenflota.cl', st: { fontWeight: 700 } }, { txt: '>' }];
const PARA: Seg[] = [{ txt: 'Andrea Soto <asoto@cdnorte.cl>' }];
const ASUNTO_MALO: Seg[] = [{ txt: 'Optimice Su Mantenimiento Con ' }, { txt: 'IA', st: { color: ROJO, fontWeight: 800 } }, { txt: ': ' }, { txt: '30%', st: { color: ROJO, fontWeight: 800 } }, { txt: ' Menos De Costos' }];
const ASUNTO: Seg[] = [{ txt: 'grúas bodega norte' }];
const O1_MALA: Seg[] = [{ txt: 'Vi que trabajas en logística.' }];
const O1: Seg[] = [{ txt: 'Vi que abrieron la bodega norte en marzo y sumaron grúas a la flota.' }];
const O2_MALA: Seg[] = [{ txt: 'Nuestra ' }, { txt: 'plataforma', st: { color: ROJO, fontWeight: 800 } }, { txt: ' con ' }, { txt: 'IA', st: { color: ROJO, fontWeight: 800 } }, { txt: ' optimiza el ' }, { txt: 'ROI', st: { color: ROJO, fontWeight: 800 } }, { txt: ' de tu mantención.' }];
const O2: Seg[] = [{ txt: 'En bodegas nuevas, las detenciones suelen anotarse en planillas y nadie ve qué grúa falla más.' }];
const O3: Seg[] = [{ txt: 'A un centro de distribución parecido al ' }, { txt: 'tuyo', st: { fontWeight: 800 } }, { txt: ' le pasaba lo mismo hasta que juntamos su historial de fallas.' }];
const O4_MALA: Seg[] = [{ txt: '¿Tienes 30 minutos para una reunión esta semana?' }];
const O4: Seg[] = [{ txt: 'Si te sirve, reviso gratis el historial de tu flota del último trimestre y te digo qué grúas te van a detener primero; ' }, { txt: 'responde sí y te lo envío.', st: { fontWeight: 800 } }];
const EMPUJON: Seg[] = [{ txt: '¿Alcanzaste a ver lo de la revisión de tu flota?' }];
const DESPEDIDA: Seg[] = [{ txt: 'Asumo que no es prioridad este trimestre; no te escribo más sobre esto, y si cambia, aquí estoy.' }];

const estado = (t: number, id: string): 'pend' | 'act' | 'ok' => {
  const i = PASOS.findIndex((p) => p.id === id);
  return t < PASOS[i].a ? 'pend' : t < finDe(i) ? 'act' : 'ok';
};

/* Una oración con su versión débil que se escribe, se tacha y se reemplaza. */
/* tM: se escribe la versión débil · tT: se tacha · tB: se escribe la buena (siempre después del tachado). */
const Oracion: React.FC<{ mala?: Seg[]; buena: Seg[]; tM?: number; tT?: number; tB: number; t: number; c: C }> = ({ mala, buena, tM = 0, tT = 0, tB: tBuena, t, c }) => {
  const tB = mala ? Math.max(tBuena, tT + 1.3) : tBuena;
  const opMala = mala ? ac(t, tM - 0.2, tM) * (1 - ac(t, tT + 0.7, tT + 1.1)) : 0;
  return (
    <div style={{ display: 'grid' }}>
      {mala && opMala > 0.01 && (
        <span style={{ gridArea: '1 / 1', opacity: opMala, color: c.tenue }}>
          <span style={tachado(ac(t, tT, tT + 0.6))}><Tecleo segs={mala} t={t} t0={tM} /></span>
        </span>
      )}
      <span style={{ gridArea: '1 / 1', opacity: t >= tB ? 1 : 0 }}><Tecleo segs={buena} t={t} t0={tB} /></span>
    </div>
  );
};

const Fila = React.forwardRef<HTMLDivElement, { n: number; id: string; rotulo?: string; t: number; f: F; c: C; op: number; children: React.ReactNode; alinear?: string }>(({ n, id, rotulo, t, f, c, op, children, alinear = 'center' }, ref) => {
  const est = estado(t, id);
  const brillo = est === 'act' ? 1 : 0;
  return (
    <div ref={ref} style={{ display: 'flex', alignItems: alinear, gap: 10, padding: `${f.xs * 0.25}px 10px`, borderRadius: 14, background: brillo ? 'rgba(255,133,29,0.10)' : 'transparent', boxShadow: brillo ? '0 6px 22px rgba(255,133,29,0.16)' : 'none' }}>
      <div style={{ width: f.gut, display: 'flex', justifyContent: 'center', flexShrink: 0 }}><Insignia n={n} est={est} t={t} f={f} op={op} /></div>
      {rotulo && <span style={{ width: f.m * 3.6, flexShrink: 0, color: c.tenue, fontSize: f.s }}>{rotulo}</span>}
      <div style={{ flex: 1, minWidth: 0, opacity: op }}>{children}</div>
    </div>
  );
});

/* Partes del correo que tienen fila propia, en orden. */
const FILAS = ['remitente', 'destinatario', 'asunto', 'apertura', 'problema', 'prueba', 'oferta', 'estructura'];

/* Desplazamiento del correo (como en un teléfono): lleva a la vista la parte que se revisa.
   El texto ocupa su lugar desde el inicio, así que las posiciones se miden una vez. */
function useDesplazamiento(t: number) {
  const zona = React.useRef<HTMLDivElement>(null);
  const filas = React.useRef<Record<string, HTMLDivElement | null>>({});
  const [med, setMed] = React.useState<{ vista: number; total: number; fondo: Record<string, number> } | null>(null);
  React.useLayoutEffect(() => {
    const z = zona.current;
    if (!z) return;
    const medir = () => {
      const fondo: Record<string, number> = {};
      let total = 0;
      FILAS.forEach((id) => { const el = filas.current[id]; if (el) { fondo[id] = el.offsetTop + el.offsetHeight; total = Math.max(total, fondo[id]); } });
      setMed({ vista: z.clientHeight, total, fondo });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(z);
    FILAS.forEach((id) => { const el = filas.current[id]; if (el) ro.observe(el); });
    return () => ro.disconnect();
  }, []);
  let y = 0;
  if (med) {
    const max = Math.max(0, med.total + 12 - med.vista);
    const meta = (i: number): number => {
      const id = PASOS[i].id;
      if (id === 'inicio' || id === 'listo') return 0;
      if (id === 'seguimiento') return meta(i - 1);
      return Math.min(max, Math.max(0, (med.fondo[id] ?? 0) + 12 - med.vista));
    };
    const i = pasoEn(t), a = PASOS[i].a;
    y = i === 0 ? 0 : meta(i - 1) + (meta(i) - meta(i - 1)) * ac(t, a, a + 0.7);
    if (PASOS[i].id === 'listo') y += max * ac(t, m('listo.1'), m('listo.9'));
  }
  return { zona, filas, y };
}

const Ventana: React.FC<{ t: number; f: F; c: C; v: boolean }> = ({ t, f, c, v }) => {
  const opCuerpo = Math.min(1, (1 - ac(t, A.seguimiento, A.seguimiento + 0.4)) + ac(t, A.listo, A.listo + 0.5));
  const opHilo = ac(t, A.seguimiento + 0.5, A.seguimiento + 0.9) * (1 - ac(t, A.listo - 0.5, A.listo));
  const palabras = Math.round(78 * ac(t, m('estructura.78'), m('estructura.78') + 2));
  const opConteo = ac(t, m('estructura.78') - 0.3, m('estructura.78'));
  const listo = ac(t, A.listo + 1, A.listo + 1.6);
  const a = A.remitente;
  const tAsunto = Math.max(m('asunto.nuevo'), m('asunto.tacha') + 1.3);
  const { zona, filas, y } = useDesplazamiento(t);
  const fila = (id: string) => (el: HTMLDivElement | null) => { filas.current[id] = el; };
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 24, background: c.panel, boxShadow: `0 14px 40px rgba(0,0,0,${c.sombra})`, overflow: 'hidden', opacity: ac(t, 0.1, 0.7) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 18px', background: c.panel2 }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((k) => <span key={k} style={{ width: 13, height: 13, borderRadius: 13, background: k }} />)}
        <span style={{ marginLeft: 10, fontSize: f.s, fontWeight: 700, color: c.texto }}>Mensaje nuevo</span>
      </div>
      <div ref={zona} style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden', fontSize: f.m, color: c.texto, lineHeight: 1.32 }}>
        <div style={{ position: 'relative', padding: '10px 10px 0', translate: `0 ${-y}px`, opacity: opCuerpo, display: 'flex', flexDirection: 'column', gap: f.xs * 0.15 }}>
          <Fila ref={fila('remitente')} n={1} id="remitente" rotulo="De:" t={t} f={f} c={c} op={ac(t, a + 0.2, a + 0.5)}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span style={{ overflowWrap: 'anywhere' }}>
                <Tecleo segs={[DE[0], { ...DE[1], st: { ...DE[1].st, background: estado(t, 'remitente') === 'act' ? `rgba(255,133,29,${0.28 * ac(t, m('remitente.dominio'), m('remitente.dominio') + 0.5)})` : 'transparent', borderRadius: 6, padding: '0 3px' } }, DE[2]]} t={t} t0={a + 0.4} />
              </span>
              <Chip txt="dominio alternativo" color={NARANJA} op={pop(t, m('remitente.alternativo'))} f={f} />
              <Chip txt="SPF" color={VERDE} op={pop(t, m('remitente.spf'))} f={f} lleno />
              <Chip txt="DKIM" color={VERDE} op={pop(t, m('remitente.dkim'))} f={f} lleno />
              <Chip txt="DMARC" color={VERDE} op={pop(t, m('remitente.dmarc'))} f={f} lleno />
            </div>
          </Fila>
          <Fila ref={fila('destinatario')} n={2} id="destinatario" rotulo="Para:" t={t} f={f} c={c} op={ac(t, A.destinatario + 0.2, A.destinatario + 0.5)}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span><Tecleo segs={PARA} t={t} t0={A.destinatario + 0.4} /></span>
              <Chip txt="✓ verificada" color={VERDE} op={pop(t, m('destinatario.verifica'))} f={f} />
              <Chip txt="señal: bodega nueva" color={NARANJA} op={pop(t, m('destinatario.senal'))} f={f} />
            </div>
          </Fila>
          <Fila ref={fila('asunto')} n={3} id="asunto" rotulo="Asunto:" t={t} f={f} c={c} op={ac(t, A.asunto + 0.2, A.asunto + 0.5)}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'grid' }}>
                {t < tAsunto && (
                  <span style={{ gridArea: '1 / 1', opacity: ac(t, m('asunto.malo') - 0.2, m('asunto.malo')) * (1 - ac(t, m('asunto.tacha') + 0.7, m('asunto.tacha') + 1.1)) }}>
                    <span style={tachado(ac(t, m('asunto.tacha'), m('asunto.tacha') + 0.6))}><Tecleo segs={ASUNTO_MALO} t={t} t0={m('asunto.malo')} /></span>
                  </span>
                )}
                <span style={{ gridArea: '1 / 1', fontWeight: 700, opacity: t >= tAsunto ? 1 : 0 }}><Tecleo segs={ASUNTO} t={t} t0={tAsunto} cps={20} /></span>
              </div>
              {t < tAsunto && <Chip txt="9 palabras" color={ROJO} op={pop(t, m('asunto.nueve')) * (1 - ac(t, m('asunto.tacha') + 0.7, m('asunto.tacha') + 1.1))} f={f} />}
              <Chip txt="3 palabras" color={VERDE} op={pop(t, m('asunto.tres'))} f={f} />
            </div>
          </Fila>
          <div style={{ height: 1, background: c.apagado, margin: '6px 10px', opacity: 0.6 }} />
          <Fila ref={fila('apertura')} n={4} id="apertura" t={t} f={f} c={c} op={ac(t, A.apertura + 0.2, A.apertura + 0.5)} alinear="flex-start"><Oracion mala={O1_MALA} buena={O1} tM={m('apertura.mala')} tT={m('apertura.tacha')} tB={m('apertura.buena')} t={t} c={c} /></Fila>
          <Fila ref={fila('problema')} n={5} id="problema" t={t} f={f} c={c} op={ac(t, A.problema + 0.2, A.problema + 0.5)} alinear="flex-start"><Oracion mala={O2_MALA} buena={O2} tM={m('problema.mala')} tT={m('problema.tacha')} tB={m('problema.buena')} t={t} c={c} /></Fila>
          <Fila ref={fila('prueba')} n={6} id="prueba" t={t} f={f} c={c} op={ac(t, A.prueba + 0.2, A.prueba + 0.5)} alinear="flex-start"><Oracion buena={O3} tB={m('prueba.buena')} t={t} c={c} /></Fila>
          <Fila ref={fila('oferta')} n={7} id="oferta" t={t} f={f} c={c} op={ac(t, A.oferta + 0.2, A.oferta + 0.5)} alinear="flex-start"><Oracion mala={O4_MALA} buena={O4} tM={m('oferta.mala')} tT={m('oferta.buena')} tB={m('oferta.buena')} t={t} c={c} /></Fila>
          <Fila ref={fila('estructura')} n={8} id="estructura" t={t} f={f} c={c} op={ac(t, A.estructura + 0.2, A.estructura + 0.5)}>
            <span style={{ fontWeight: 700 }}><Tecleo segs={[{ txt: 'Camila' }]} t={t} t0={A.estructura + 0.4} cps={14} /></span>
          </Fila>
        </div>
        {opHilo > 0.01 && (
          <div style={{ position: 'absolute', inset: '10px 20px', opacity: opHilo, display: 'flex', flexDirection: 'column', gap: f.xs * 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 14, background: c.panel2, fontSize: f.s, color: c.tenue }}>
              <span style={{ color: VERDE, fontWeight: 800, whiteSpace: 'nowrap' }}>✓ Enviado</span><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>grúas bodega norte · Vi que abrieron la bodega norte…</span>
            </div>
            {[
              { r: 'Re: empujón, una oración', segs: EMPUJON, t0: m('seguimiento.empujon') + 0.6, col: NARANJA },
              { r: 'Re: despedida', segs: DESPEDIDA, t0: m('seguimiento.despedida') + 0.6, col: VERDE },
            ].map((x) => (
              <div key={x.r} style={{ padding: '10px 14px', borderRadius: 14, background: `${x.col}14`, opacity: ac(t, x.t0 - 0.6, x.t0 - 0.2), translate: `0 ${(1 - ac(t, x.t0 - 0.6, x.t0 - 0.2)) * 10}px` }}>
                <div style={{ fontSize: f.xs, fontWeight: 800, color: x.col, marginBottom: 2 }}>{x.r}</div>
                <Tecleo segs={x.segs} t={t} t0={x.t0} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: v ? '14px 20px 20px' : '10px 20px 16px' }}>
        <div style={{ flex: 1, opacity: opConteo * opCuerpo }}>
          <div style={{ fontSize: f.xs, color: c.tenue, marginBottom: 4 }}><b style={{ color: c.texto }}>{palabras}</b> de 100 palabras · <span style={{ opacity: ac(t, m('estructura.oraciones') - 0.2, m('estructura.oraciones') + 0.2) }}><b style={{ color: c.texto }}>4</b> oraciones</span></div>
          <div style={{ position: 'relative', height: 8, borderRadius: 8, background: c.panel2 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 8, width: `${palabras}%`, background: VERDE }} />
          </div>
        </div>
        <div style={{ padding: v ? '10px 26px' : '8px 22px', borderRadius: 99, fontWeight: 800, fontSize: f.s, color: '#fff', background: listo > 0.5 ? `linear-gradient(90deg, ${NARANJA}, ${ROSA})` : '#9ca3af', scale: String(1 + 0.06 * listo * Math.max(0, Math.sin((t - A.listo) * 4))), boxShadow: listo > 0.5 ? '0 8px 20px rgba(239,55,92,0.35)' : 'none' }}>
          Enviar
        </div>
      </div>
    </div>
  );
};

/* ---------- indicadores por parte ---------- */
const Tarjeta: React.FC<{ i: number; t: number; f: F; c: C; titulo: string; bajada: string; children: React.ReactNode }> = ({ i, t, f, c, titulo, bajada, children }) => {
  const a = PASOS[i].a, b = finDe(i);
  const op = ac(t, a + 0.1, a + 0.6) * (1 - ac(t, b - 0.45, b - 0.05));
  if (op < 0.01) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op, translate: `${(1 - ac(t, a + 0.1, a + 0.6)) * 18}px 0`, display: 'flex', flexDirection: 'column', gap: f.xs * 0.8, padding: f.xs * 1.3, borderRadius: 24, background: c.panel, boxShadow: `0 14px 40px rgba(0,0,0,${c.sombra})`, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {i > 0 && i < PASOS.length - 1 && <Insignia n={i} est="act" t={t} f={f} />}
        <div style={{ fontSize: f.l, fontWeight: 900, color: c.texto, lineHeight: 1.1 }}>{titulo}</div>
      </div>
      {bajada && <div style={{ fontSize: f.s, color: c.tenue, lineHeight: 1.3, marginTop: -4 }}>{bajada}</div>}
      {children}
    </div>
  );
};

const Nota: React.FC<{ op: number; f: F; c: C; children: React.ReactNode; color?: string }> = ({ op, f, c, children, color = NARANJA }) =>
  op < 0.01 ? null : (
    <div style={{ fontSize: f.xs, color: c.texto, lineHeight: 1.3, padding: '8px 12px', borderRadius: 12, background: `${color}18`, opacity: op, translate: `0 ${(1 - op) * 8}px` }}>{children}</div>
  );

const Indicadores: React.FC<{ t: number; f: F; c: C; v: boolean }> = ({ t, f, c, v }) => {
  const rot = (k: string) => ({ opacity: ac(t, m(k) - 0.4, m(k)) });
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <Tarjeta i={0} t={t} f={f} c={c} titulo="Anatomía de un correo en frío" bajada="Cada parte con su recomendación y la cifra que la respalda.">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {PASOS.slice(1, -1).map((p, k) => <Chip key={p.id} txt={`${k + 1} · ${p.r}`} color={NARANJA} op={pop(t, m('inicio.partes') + k * 0.22)} f={f} />)}
        </div>
        <Nota op={ac(t, m('inicio.fuentes'), m('inicio.fuentes') + 0.4)} f={f} c={c} color="#64748b">Fuentes: Gong (85 millones de correos), SmartReach 2026 (40 millones) y Le Plaisir (160 contactos, un caso).</Nota>
      </Tarjeta>

      <Tarjeta i={1} t={t} f={f} c={c} titulo="Remitente y dominio" bajada="El dominio es tu identidad ante los filtros.">
        {t < m('remitente.spf') - 0.3 && (
          <Nota op={ac(t, m('remitente.alternativo'), m('remitente.alternativo') + 0.4) * (1 - ac(t, m('remitente.spf') - 0.7, m('remitente.spf') - 0.3))} f={f} c={c}>
            Dominio alternativo para prospectar: si algo sale mal, mantenflota.cl, el principal, queda a salvo.
          </Nota>
        )}
        {[
          { k: 'SPF', d: 'qué servidores envían por ti', a: m('remitente.spf') },
          { k: 'DKIM', d: 'firma: nadie alteró el correo', a: m('remitente.dkim') },
          { k: 'DMARC', d: 'qué hacer si falla, aplicado', a: m('remitente.dmarc') },
        ].map((x) => (
          <div key={x.k} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: ac(t, x.a - 0.3, x.a) }}>
            <CandadoMini cerrado={ac(t, x.a + 0.3, x.a + 0.7)} s={f.l} />
            <span style={{ fontSize: f.s, fontWeight: 800, color: c.texto, width: f.s * 4 }}>{x.k}</span>
            <span style={{ fontSize: f.xs, color: c.tenue, lineHeight: 1.2 }}>{x.d}</span>
          </div>
        ))}
        <Cifra v="2,7×" txt="más probabilidad de llegar a la bandeja" color={VERDE} op={ac(t, m('remitente.27'), m('remitente.27') + 0.5)} f={f} c={c} />
        <Nota op={ac(t, m('remitente.76'), m('remitente.76') + 0.4)} f={f} c={c}>
          Solo el 7,6 % de los dominios aplica DMARC.<span style={{ opacity: ac(t, m('remitente.nuevo'), m('remitente.nuevo') + 0.4) }}> Dominio nuevo: 15–25 envíos diarios por buzón.</span>
        </Nota>
      </Tarjeta>

      <Tarjeta i={2} t={t} f={f} c={c} titulo="Destinatario" bajada="Una dirección que existe y una persona en su momento.">
        <div style={{ opacity: ac(t, m('destinatario.rebote') - 0.3, m('destinatario.rebote')) }}>
          <div style={{ fontSize: f.xs, color: c.tenue, marginBottom: 6 }}>Tasa de rebote</div>
          <div style={{ position: 'relative', height: f.xs * 1.2, borderRadius: 8, overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: '25%', background: VERDE }} /><div style={{ width: '37.5%', background: '#facc15' }} /><div style={{ flex: 1, background: ROJO }} />
            <div style={{ position: 'absolute', top: -2, bottom: -2, width: 5, borderRadius: 4, background: c.texto, left: `${12 * ac(t, m('destinatario.rebote') + 0.5, m('destinatario.rebote') + 1.5)}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: f.xs, color: c.tenue, marginTop: 4 }}><span style={{ color: VERDE, fontWeight: 700 }}>bajo 2 %: sano</span><span style={{ color: ROJO, fontWeight: 700 }}>sobre 5 %: daña el dominio</span></div>
        </div>
        <Nota op={ac(t, m('destinatario.degrada'), m('destinatario.degrada') + 0.4)} f={f} c={c} color="#64748b">Los contactos B2B se degradan entre 22 y 30 % al año.</Nota>
        <Barras filas={[{ r: 'Lista fría', v: 5, txt: '1–5 %' }, { r: 'Lista por señales', v: 25, txt: '15–25 %' }]} max={25} t={t} ts={[m('destinatario.fria'), m('destinatario.senales')]} c={c} f={f} activa={1} />
      </Tarjeta>

      <Tarjeta i={3} t={t} f={f} c={c} titulo="Asunto" bajada="Menos de cuatro palabras, como un correo interno.">
        <div style={{ fontSize: f.xs, color: c.tenue, ...rot('asunto.gong') }}>Impacto en la apertura (Gong)</div>
        <Divergentes filas={[{ r: 'Prioridad del cliente', v: 17 }, { r: 'Preguntas', v: -3 }, { r: 'Prueba social', v: -4 }, { r: 'Términos de moda', v: -7 }, { r: 'Números', v: -9 }, { r: '«IA»', v: -18 }]} max={20} t={t}
          ts={['asunto.prioridad', 'asunto.preguntas', 'asunto.social', 'asunto.moda', 'asunto.numeros', 'asunto.ia'].map(m)} c={c} f={f} activa={t >= m('asunto.prioridad') ? 0 : t >= m('asunto.ia') ? 5 : -1} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Chip txt="minúsculas: +11 % (36,4 %)" color={VERDE} op={pop(t, m('asunto.minusculas'))} f={f} />
          <Chip txt="vacío: +30 % apertura, −12 % respuesta" color={ROJO} op={pop(t, m('asunto.vacio'))} f={f} />
        </div>
      </Tarjeta>

      <Tarjeta i={4} t={t} f={f} c={c} titulo="Apertura" bajada="Nombra algo que la empresa acaba de hacer.">
        <div style={{ fontSize: f.xs, color: c.tenue, ...rot('apertura.actividad') }}>Respuesta directa según personalización</div>
        <Barras filas={[{ r: 'Actividad reciente', v: 24 }, { r: 'Empresa', v: 9 }, { r: 'Individual', v: 6 }, { r: 'Industria', v: 6 }, { r: 'Sin personalizar', v: 2 }]} max={24} t={t}
          ts={[m('apertura.actividad'), m('apertura.empresa'), m('apertura.individual'), m('apertura.individual') + 0.5, m('apertura.sin')]} c={c} f={f} activa={t >= m('apertura.actividad') ? 0 : -1} />
        <Nota op={ac(t, m('apertura.reuniones'), m('apertura.reuniones') + 0.4)} f={f} c={c}>Personalizar de forma individual: 10 % de reuniones agendadas frente a 2 %.</Nota>
      </Tarjeta>

      <Tarjeta i={5} t={t} f={f} c={c} titulo="Problema" bajada="Habla del mundo del cliente, no de tu producto.">
        <div style={{ fontSize: f.xs, color: c.tenue, ...rot('problema.moda') }}>Impacto en la respuesta (Gong)</div>
        <Divergentes filas={[{ r: 'Términos de moda', v: -57 }, { r: '«IA»', v: -36 }, { r: '«Plataforma»', v: -26 }, { r: 'Retorno de la inversión', v: -17 }, { r: 'Prioridades del cliente', v: 20 }]} max={60} t={t}
          ts={['problema.moda', 'problema.ia', 'problema.plataforma', 'problema.roi', 'problema.prioridades'].map(m)} c={c} f={f} activa={t >= m('problema.prioridades') ? 4 : -1} />
      </Tarjeta>

      <Tarjeta i={6} t={t} f={f} c={c} titulo="Prueba" bajada="Un cliente parecido que ya obtuvo resultados.">
        <div style={{ display: 'flex', gap: 14 }}>
          {[
            { v: '−4 %', r: 'en el asunto', col: ROJO, a: m('prueba.asunto') },
            { v: '+41 %', r: 'en el cuerpo', col: VERDE, a: m('prueba.cuerpo') },
          ].map((x) => (
            <div key={x.r} style={{ flex: 1, padding: '12px 14px', borderRadius: 16, background: `${x.col}14`, opacity: ac(t, x.a, x.a + 0.4) }}>
              <div style={{ fontSize: f.xl * 0.8, fontWeight: 900, color: x.col, lineHeight: 1 }}>{x.v}</div>
              <div style={{ fontSize: f.xs, color: c.texto, marginTop: 4 }}>prueba social {x.r}</div>
            </div>
          ))}
        </div>
        <Nota op={ac(t, m('prueba.tu'), m('prueba.tu') + 0.4)} f={f} c={c} color={VERDE}>«Tú», «tu» y «tu equipo»: los mejores vendedores lo escriben 29 % más que el promedio.</Nota>
      </Tarjeta>

      <Tarjeta i={7} t={t} f={f} c={c} titulo="Cierre" bajada="Ofrece algo que reciba aunque no compre.">
        <div style={{ fontSize: f.xs, color: c.tenue, ...rot('oferta.reunion') }}>Impacto en la respuesta (Gong)</div>
        <Divergentes filas={[{ r: 'Pedir una reunión', v: -44 }, { r: 'Preguntar por el problema', v: -29 }, { r: 'Preguntar por interés', v: 7 }, { r: 'Hacer una oferta', v: 28 }]} max={46} t={t}
          ts={['oferta.reunion', 'oferta.problema', 'oferta.interes', 'oferta.oferta'].map(m)} c={c} f={f} activa={t >= m('oferta.oferta') ? 3 : t >= m('oferta.reunion') ? 0 : -1} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Chip txt="un solo llamado: +35–42 %" color={VERDE} op={pop(t, m('oferta.llamado'))} f={f} />
          <Chip txt="oferta específica: hasta +50 %" color={VERDE} op={pop(t, m('oferta.especifica'))} f={f} />
        </div>
      </Tarjeta>

      <Tarjeta i={8} t={t} f={f} c={c} titulo="Largo y orden" bajada={v ? '' : 'Que se lea en un teléfono sin desplazarse.'}>
        <div style={{ display: 'flex', flexDirection: v ? 'column' : 'row', gap: v ? 10 : 18 }}>
          <div style={{ flex: 1.1 }}>
            <div style={{ fontSize: f.xs, color: c.tenue, marginBottom: 4, ...rot('estructura.p50') }}>Respuesta por palabras</div>
            <Columnas filas={[{ r: '<50', v: 2.3 }, { r: '51–100', v: 2.6 }, { r: '101–150', v: 2.0 }, { r: '151–200', v: 1.6 }]} max={2.9} t={t} ts={['estructura.p50', 'estructura.p100', 'estructura.p150', 'estructura.p200'].map(m)} c={c} f={f} activa={1} alto={v ? 135 : 170} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: f.xs, color: c.tenue, marginBottom: 4, ...rot('estructura.porOraciones') }}>Por oraciones</div>
            <Columnas filas={[{ r: '1', v: 1.9 }, { r: '2', v: 2.3 }, { r: '3', v: 2.9 }, { r: '4', v: 2.7 }, { r: '5–6', v: 2.3 }]} max={2.9} t={t} ts={[0, 1, 2, 3, 4].map((k) => m('estructura.porOraciones') + k * 0.25)} c={c} f={f} activa={3} alto={v ? 135 : 170} />
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, ...rot('estructura.personalizacion') }}>
          {[['Personalización', 'personalizacion'], ['Problema', 'problema'], ['Solución', 'solucion'], ['Llamado', 'llamado']].map(([r, k], i) => (
            <React.Fragment key={r}>
              {i > 0 && <span style={{ color: c.tenue, fontSize: f.xs, ...rot(`estructura.${k}`) }}>→</span>}
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: f.xs, fontWeight: 700, color: c.texto, ...rot(`estructura.${k}`) }}>
                <span style={{ color: NARANJA }}>{i + 4}</span>{r}
              </span>
            </React.Fragment>
          ))}
        </div>
      </Tarjeta>

      <Tarjeta i={9} t={t} f={f} c={c} titulo="Seguimiento" bajada="Enviado no es terminado.">
        <div style={rot('seguimiento.58')}>
          <div style={{ fontSize: f.xs, color: c.tenue, marginBottom: 6 }}>De dónde vienen las respuestas (SmartReach)</div>
          <div style={{ display: 'flex', height: f.xs * 1.6, borderRadius: 10, overflow: 'hidden' }}>
            {[{ r: '1.º', v: 58, k: '58' }, { r: '2.º', v: 24, k: '24' }, { r: '3.º', v: 12, k: '12' }, { r: '4.º+', v: 6, k: '6' }].map((x, i) => (
              <div key={x.r} style={{ width: `${x.v * ac(t, m(`seguimiento.${x.k}`), m(`seguimiento.${x.k}`) + 0.6)}%`, background: [NARANJA, '#f4645a', ROSA, '#9ca3af'][i], color: '#fff', fontSize: f.xs, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', overflow: 'hidden' }}>{x.v >= 12 ? `${x.v} %` : ''}</div>
            ))}
          </div>
          <div style={{ fontSize: f.xs, color: c.tenue, marginTop: 4 }}>
            <span>correo 1.º · 2.º · 3.º · 4.º en adelante (6 %)</span>
            <b style={{ color: ROJO, ...rot('seguimiento.42') }}> · uno solo pierde el 42 %</b>
          </div>
        </div>
        <Divergentes filas={[{ r: 'Despedida', v: 89 }, { r: 'Reformular el llamado', v: 27 }, { r: '«¿Qué opinas?»', v: 9 }, { r: 'Llamada rápida', v: -2 }, { r: 'Caso de estudio', v: -47 }]} max={90} t={t}
          ts={['seguimiento.d89', 'seguimiento.d27', 'seguimiento.d9', 'seguimiento.dllamada', 'seguimiento.dcaso'].map(m)} c={c} f={f} activa={t >= m('seguimiento.d89') ? 0 : -1} />
      </Tarjeta>

      <Tarjeta i={10} t={t} f={f} c={c} titulo="Correo listo" bajada={v ? '' : 'Cada parte en verde, cada una con su número.'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: f.xs * (v ? 0.15 : 0.35) }}>
          {[
            ['Dominio alternativo con SPF, DKIM y DMARC', '2,7× llega'],
            ['Destinatario por señales', '15–25 % responde'],
            ['Asunto de 3 palabras, minúsculas', '+11 %'],
            ['Apertura por actividad', '24 %'],
            ['Problema sin jerga de venta', 'evita −57 %'],
            ['Caso parecido', '+41 %'],
            ['Oferta, no reunión', '+28 %'],
            ['78 palabras, 4 oraciones', '2,6 %'],
            ['Empujón y despedida', '+89 %'],
          ].map(([r, x], k) => (
            <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: f.xs, ...rot(`listo.${k + 1}`) }}>
              <span style={{ width: f.xs * 1.3, height: f.xs * 1.3, borderRadius: 99, background: VERDE, color: '#fff', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: f.xs * 0.8 }}>✓</span>
              <span style={{ flex: 1, color: c.texto }}>{r}</span>
              <span style={{ fontWeight: 800, color: VERDE, whiteSpace: 'nowrap' }}>{x}</span>
            </div>
          ))}
        </div>
        <Cifra v="8,1×" txt="más reuniones: las decisiones que separan al 10 % superior" color={NARANJA} op={ac(t, m('listo.81'), m('listo.81') + 0.5)} f={f} c={c} />
      </Tarjeta>
    </div>
  );
};

/* Pregunta final: lo único que va encima de todo, atenuando el resto. */
const Pregunta: React.FC<{ t: number; f: F; c: C }> = ({ t, f, c }) => {
  const op = ac(t, m('listo.pregunta'), m('listo.pregunta') + 0.6);
  if (op < 0.01) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.45 * op})`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8%' }}>
      <div style={{ opacity: op, translate: `0 ${(1 - op) * 14}px`, padding: `${f.xs * 1.4}px ${f.xs * 1.8}px`, borderRadius: 26, background: c.panel, boxShadow: '0 20px 50px rgba(0,0,0,0.35)', fontSize: f.l, fontWeight: 900, color: c.texto, lineHeight: 1.25, textAlign: 'center' }}>
        ¿Qué parte de tu próximo correo vas a <span style={{ background: `linear-gradient(90deg, ${NARANJA}, ${ROSA})`, WebkitBackgroundClip: 'text', color: 'transparent' }}>cambiar primero</span>?
      </div>
    </AbsoluteFill>
  );
};

/* ---------- composición ---------- */
export const RecetaEscena: React.FC<{ isDark: boolean; vertical: boolean }> = ({ isDark, vertical }) => {
  const t = useCurrentFrame() / FPS;
  const c = tono(isDark);
  const f = tamanos(vertical);
  return (
    <AbsoluteFill style={{ padding: vertical ? 22 : 18, gap: vertical ? 20 : 22, flexDirection: vertical ? 'column' : 'row', fontFamily: 'inherit' }}>
      <div style={{ flex: vertical ? '0 0 42%' : '0 0 58%', minWidth: 0, minHeight: 0 }}><Ventana t={t} f={f} c={c} v={vertical} /></div>
      <div style={{ flex: 1, minWidth: 0, minHeight: 0 }}><Indicadores t={t} f={f} c={c} v={vertical} /></div>
      <Pregunta t={t} f={f} c={c} />
    </AbsoluteFill>
  );
};

export const DIM = { h: [1300, 740] as const, v: [720, 1180] as const };

export default function RecetaCE({ isDark }: { isDark: boolean }) {
  const caja = React.useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = React.useState(0);
  React.useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setAncho(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // El modo reel escala la página para que quepa: se decide por el marco, no por el ancho medido (si no, oscila).
  const vertical = ancho > 0 && (!!caja.current?.closest('.reel-lienzo') || window.innerWidth < 640);
  const [w, h] = vertical ? DIM.v : DIM.h;
  // Tramo de esta página dentro del audio de la clase (va al final, después del semáforo).
  const inicio = guiadoCE.slides.find((s) => s.id === 'ce-receta')?.t ?? 0;
  const fin = finesCE['ce-receta'] ?? inicio + FIN;
  const props = { isDark, vertical };
  const total = Math.ceil(FIN * FPS);
  const completo = Math.min(total - 1, Math.round((m('listo.pregunta') - 0.6) * FPS));
  return (
    <Shell isDark={isDark} title="La receta del" highlight="correo perfecto" subtitle="Un correo de ejemplo, parte por parte: cada pieza con su recomendación y la cifra que la respalda.">
      <div ref={caja} className="h-full min-h-0 min-w-0 flex items-center justify-center overflow-hidden rounded-2xl">
        {ancho > 0 && (
          <EscenaSincronizada key={vertical ? 'v' : 'h'} componente={RecetaEscena} props={props} inicio={inicio} fin={fin} ancho={w} alto={h} respaldo={
            <Thumbnail component={RecetaEscena} inputProps={props} compositionWidth={w} compositionHeight={h} frameToDisplay={completo} durationInFrames={total} fps={FPS}
              style={{ width: '100%', aspectRatio: `${w} / ${h}`, maxHeight: '100%' }} />
          } />
        )}
      </div>
    </Shell>
  );
}
