import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Letrero, Txt, Nodo, Hilo, Busto, Propuesta, Contrato, Edificio, Visto, Cruz, Flujo, Reloj, enS, curvaS, e1, sm, cl, lerp, ventana, tono, sombra, useMovil, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, TEAL, GRIS, AMBAR, ROJO_M } from './kitVC';
import type { PropsCE } from './kitVC';

/**
 * Comparativa: evolución de la venta (diapositiva 02, con los nodos y curvas de la original). Audio del 2026-11-21.
 * 1 · Venta simple: el comprador escucha, evalúa y decide en una sola cabeza; la pareja que compra una casa conversa,
 *     aprueba y firma uno solo. Una mesa común los envuelve: pocos y en la misma mesa.
 * 2 · Distintos tipos de empresa: condominio, empresa mediana y empresa grande; la propuesta salta de techo en techo.
 * 3 · Condominio: la corona del decisor salta entre mayordomo, administrador y vecino; la propuesta va de mano en mano,
 *     vuelve con preguntas y llega al comité. El vecino es el coach (verde, empuja hacia el vendedor); luego un anillo
 *     rojo recorre a todos y se queda en el mayordomo: poder de veto, un «no» basta y la propuesta queda fuera. Un mes.
 * 4 · Empresa mediana: mantenimiento → contable → vuelve a mantenimiento → asesor legal → dos socios (gerencia
 *     comercial y de operaciones). Todos conversan; detractor: mantenimiento, que confía en otro proveedor. Tres meses.
 * 5 · Empresa grande: compras → jefe técnico → finanzas → RR. HH. → legal → seguridad, que la devuelve; gerencia
 *     general descubre requerimientos mal formulados y escala a dirección. La red se achica y se abre el panel del
 *     prevencionista: veto, dolor de cabeza, validar, perseguir el reglamento interno y el IRL, punto por punto. Seis meses.
 * 6 · En todos los casos: los tres recorridos lado a lado; no se gana en una conversación sino en cada parada.
 */

const ID = 'vc02', P = 'vc-evolucion';
type Pt = [number, number];
type Hop = [Pt, Pt, number, boolean?];
const DUR = 1.1;

/* Corona del rol que decide. */
const Corona: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d="M -22 10 L -24 -14 L -11 -2 L 0 -18 L 11 -2 L 24 -14 L 22 10 Z" fill={AMBAR} style={sombra(0.25, 2, 4)} />
      <rect x={-22} y={8} width={44} height={8} rx={4} fill="#d97706" />
      <circle cx={0} cy={-18} r={4} fill="#fde68a" />
    </g>
  );

/* Etiqueta colgante con el número del ejemplo en curso («Ejemplo 1», «Ejemplo 2»…): una pestaña con ojal.
   Se ancla en la esquina inferior izquierda del escenario, que queda libre en todas las tomas. */
const Etiqueta: React.FC<{ n: number; op: number; c: ReturnType<typeof tono>; movil: boolean; id: string }> = ({ n, op, c, movil, id }) => {
  if (op < 0.01) return null;
  const tam = movil ? 44 : 30;
  const txt = `Ejemplo ${n}`;
  const w = txt.length * tam * 0.56 + 76, h = movil ? 66 : 58;
  const x = 40, y = movil ? 784 : 770;
  return (
    <g opacity={op} transform={`translate(${x} ${y - 10 * (1 - op)})`}>
      <path d={`M 0 ${h / 2} L 24 0 H ${w - 14} Q ${w} 0 ${w} 14 V ${h - 14} Q ${w} ${h} ${w - 14} ${h} H 24 Z`} fill={c.panel} style={sombra(c.sombra, 4, 12)} />
      <path d={`M 0 ${h / 2} L 24 0 V ${h} Z`} fill={`url(#${id}-marca)`} />
      <circle cx={14} cy={h / 2} r={4.5} fill={c.panel} />
      <Txt x={42} y={h / 2 + tam * 0.36} fontSize={tam} fill={c.texto}>{txt}</Txt>
    </g>
  );
};

export const EvolucionVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const D = isDark;
  const rot: [number, string][] = [
    [m('simple'), 'Venta simple'], [m('cabeza'), 'Una sola cabeza'], [m('dos'), 'Dos compradores'], [m('firma'), 'Aprueban; firma uno'],
    [m('mesa'), 'Pocos, en la misma mesa'], [m('ejemplos'), 'Distintos tipos de empresa'], [m('personas'), 'La propuesta pasa por muchas manos'],
    [m('condominio'), 'Un condominio'], [m('varia'), 'El rol decisor varía'], [m('poder'), 'Más poder que el administrador'], [m('mano'), 'De mano en mano'],
    [m('preguntas'), 'Vuelve con preguntas'], [m('comite'), 'Decide el comité'], [m('aliados'), 'Aliados a favor'], [m('coach'), 'Coach, champion o promotor'],
    [m('motivo'), 'Averigua su motivo'], [m('ayudarte'), 'Te ayudan desde dentro'], [m('riesgo'), 'El mayor riesgo'], [m('detractor'), 'Un detractor'],
    [m('veto'), 'Poder de veto'], [m('basta'), 'Basta un «no»'], [m('conocer'), 'Y quizás nunca lo conoces'], [m('detC'), 'Detractor: el mayordomo'], [m('unmes'), 'Un mes'],
    [m('mediana'), 'Empresa mediana'], [m('devuelve'), 'Vuelve a mantenimiento'], [m('legalM'), 'Asesor legal'], [m('socios'), 'Dos socios deciden'],
    [m('todos'), 'Todos conversan con todos'], [m('detM'), 'Detractor: mantenimiento'], [m('proveedor'), 'Confía en otro proveedor'], [m('tresM'), 'Tres meses'],
    [m('grande'), 'Empresa grande'], [m('analista'), 'Analista de compras'], [m('observaciones'), 'Vuelve con observaciones'], [m('gerencia'), 'Llega a gerencia general'],
    [m('malFormulados'), 'Requerimientos mal formulados'], [m('escalando'), 'Escala a dirección'], [m('detG'), 'Detractor: seguridad'], [m('prevencionista'), 'Un prevencionista con veto'],
    [m('dolor'), 'Su dolor de cabeza'], [m('perseguir'), 'Perseguir documentos'], [m('punto'), 'Punto por punto'], [m('seis'), 'Seis meses'],
    [m('todosCasos'), 'En todos los casos'], [m('recorrido'), 'Se gana en cada parada'],
  ];
  const s0 = m('simple'), a0 = m('ejemplos'), b0 = m('condominio'), c0 = m('mediana'), d0 = m('grande'), e0 = m('todosCasos');

  /* El vendedor: al centro en la venta simple, a la izquierda en la compleja; se retira en la síntesis. */
  const vx = lerp(360, 120, sm(t, a0 - 0.2, a0 + 1));
  const V: Pt = [vx, 470];

  /* El sobre recorre tramos [desde, hasta, inicio, ¿vuelve?]: viaja sobre la curva con estela e inclinación, y en
     reposo se apoya en el hombro del nodo. Al llegar, una onda marca la parada. */
  const tramo = (ruta: Hop[]) => { let h = -1; ruta.forEach(([, , t0], k) => { if (t >= t0) h = k; }); return h; };
  const sobre = (ruta: Hop[], op = 1, sello?: string) => {
    const h = tramo(ruta);
    if (h < 0 || op < 0.01) return null;
    const [p, q, t0, vuelve] = ruta[h];
    const u = sm(t, t0, t0 + DUR);
    const en = (w: number): Pt => { const [x, y] = enS(p[0], p[1], q[0], q[1], cl(w)); const s = Math.sin(Math.PI * cl(w)); return [x + 64 * (1 - s), y - 20 * (1 - s)]; };
    const [x, y] = en(u), [x2, y2] = en(u + 0.03);
    const viajando = u > 0.001 && u < 0.999;
    const ang = viajando ? Math.max(-20, Math.min(20, (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI * 0.4)) : 0;
    const color = vuelve && viajando ? ROJO_M : sello;
    return (
      <g>
        {viajando && [3, 2, 1].map((k) => { const [gx, gy] = en(u - 0.07 * k); return <Propuesta key={k} x={gx} y={gy} s={0.6} op={op * (0.34 - 0.09 * k)} sello={color} />; })}
        <Propuesta x={x} y={y + (viajando ? 0 : 3 * Math.sin(t * 3))} s={0.66 * (1 + 0.1 * Math.sin(Math.PI * u))} rot={ang} op={op} sello={color} />
      </g>
    );
  };
  const ondas = (ruta: Hop[], color = NARANJA) => ruta.map(([, q, t0, vuelve], k) => {
    const a = t0 + DUR;
    if (t < a || t > a + 0.8) return null;
    const u = (t - a) / 0.8;
    return <circle key={k} cx={q[0]} cy={q[1]} r={60 + 46 * u} fill="none" stroke={vuelve ? ROJO_M : color} strokeWidth={6 * (1 - u)} opacity={1 - u} />;
  });
  /* Tramos ya recorridos: ida en degradado, vuelta en rojo punteado. */
  const traza = (ruta: Hop[]) => ruta.map(([p, q, t0, vuelve], k) => t >= t0 && (vuelve
    ? <path key={k} d={curvaS(q[0] + 22, q[1] + 22, p[0] + 22, p[1] + 22)} fill="none" stroke={ROJO_M} strokeWidth={4} strokeDasharray="10 9" opacity={0.85 * sm(t, t0, t0 + DUR)} />
    : <Hilo key={k} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} u={sm(t, t0, t0 + DUR)} id={ID} />));
  /* Malla tenue: todos los roles conectados entre sí; `vivo` hace correr chispas por cada lazo. */
  const malla = (pts: Pt[], op: number, vivo = 0) => op > 0.01 && (
    <g opacity={op}>
      {pts.flatMap((p, i) => pts.slice(i + 1).map((q, j) => {
        const k = i * 7 + j;
        const u = (t * 0.5 + k * 0.17) % 1;
        const [x, y] = enS(p[0], p[1], q[0], q[1], u);
        return (
          <g key={`${i}-${j}`}>
            <path d={curvaS(p[0], p[1], q[0], q[1])} fill="none" stroke={c.apagado} strokeWidth={3} strokeDasharray="4 10" />
            {vivo > 0.01 && <circle cx={x} cy={y} r={5} fill={NARANJA} opacity={vivo * Math.sin(Math.PI * u)} />}
          </g>
        );
      }))}
    </g>
  );
  /* Detractor: anillo rojo que palpita, con la razón opcional (`nombre`, que entra en `tN`). */
  const detractor = (p: Pt, arriba: boolean, t0: number, op = 1, nombre?: string, tN = t0, baja = 0) => t >= t0 && (
    <g opacity={e1(t, t0) * op}>
      <circle cx={p[0]} cy={p[1]} r={80 + 10 * Math.sin(t * 6)} fill={ROJO_M} opacity={0.12} />
      <circle cx={p[0]} cy={p[1]} r={66 + 4 * Math.sin(t * 6)} fill="none" stroke={ROJO_M} strokeWidth={6} />
      {arriba ? (
        <>
          {nombre && t >= tN && <Txt x={p[0] - (movil ? 130 : 86)} y={p[1] - (movil ? 60 : 46)} textAnchor="end" fontSize={26} fill={c.texto} opacity={e1(t, tN)}>{nombre}</Txt>}
          <Txt x={p[0] - (movil ? 130 : 86)} y={p[1] - 12} textAnchor="end" fontSize={26} fill={ROJO_M}>Detractor</Txt>
        </>
      ) : (
        <>
          {nombre && t >= tN && <Txt x={p[0]} y={p[1] + baja + (movil ? 160 : 128)} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, tN)}>{nombre}</Txt>}
          <Txt x={p[0]} y={p[1] + baja + (movil ? 160 : 128) + (nombre && t >= tN ? (movil ? 46 : 34) : 0)} textAnchor="middle" fontSize={26} fill={ROJO_M}>Detractor</Txt>
        </>
      )}
    </g>
  );
  /* Línea de tiempo: avanza con cada parada y se completa en `b`. `meses` = 1 cuenta por semanas. */
  const tiempo = (a: number, b: number, meses: number, paradas: number[], op: number) => {
    if (op < 0.01 || t < a) return null;
    const N = Math.max(1, paradas.length);
    const hechos = paradas.reduce((acc, tp) => acc + sm(t, tp, tp + DUR), 0);
    const u = t >= b ? 1 : 0.92 * (hechos / N) + 0.08 * sm(t, b - 0.4, b);
    const x0 = 330, x1 = 860, y = 132;
    const div = meses === 1 ? 4 : meses;
    const n = Math.max(1, Math.ceil(u * div));
    const listo = t >= b;
    const txt = listo ? (meses === 1 ? '1 mes' : `${meses} meses`) : meses === 1 ? `Semana ${n}` : `Mes ${n}`;
    return (
      <g opacity={op}>
        <Reloj x={x0 - 44} y={y} r={22} t={t * (listo ? 0 : 6)} aro={listo ? VERDE : NARANJA} />
        <rect x={x0} y={y - 8} width={x1 - x0} height={16} rx={8} fill={c.apagado} />
        <rect x={x0} y={y - 8} width={(x1 - x0) * u} height={16} rx={8} fill={`url(#${ID}-marcaH)`} />
        {!listo && <circle cx={x0 + (x1 - x0) * u} cy={y} r={11 + 2 * Math.sin(t * 8)} fill={ROSA} opacity={0.35} />}
        {Array.from({ length: div - 1 }, (_, k) => <rect key={k} x={x0 + ((k + 1) * (x1 - x0)) / div - 1.5} y={y - 14} width={3} height={28} fill={c.tenue} opacity={0.6} />)}
        {paradas.map((tp, k) => t >= tp + DUR && <circle key={k} cx={x0 + (x1 - x0) * 0.92 * ((k + 1) / N)} cy={y} r={9} fill="#fff" stroke={ROSA} strokeWidth={4} opacity={e1(t, tp + DUR)} />)}
        <g transform={`translate(${x1 + 22} ${y + 10}) scale(${listo ? 1 + 0.25 * (1 - sm(t, b, b + 0.6)) : 1})`}>
          <Txt x={0} y={0} fontSize={30} fill={listo ? VERDE : c.texto}>{txt}</Txt>
        </g>
      </g>
    );
  };
  const hilo = (p: Pt, q: Pt, t0: number, op = 1, color?: string) => <Hilo x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} u={sm(t, t0, t0 + 0.9)} id={ID} op={op} color={color} />;
  /* Insignia junto a alguien que nunca conoció al vendedor: el vendedor en miniatura, tachado. */
  const nunca = (q: Pt, t0: number, t1: number, dx: number, dy: number) => t >= t0 && t < t1 && (() => {
    const u = e1(t, t0);
    return (
      <g opacity={ventana(t, t0, t1)} transform={`translate(${q[0] + dx} ${q[1] + dy}) scale(${u})`}>
        <circle r={30} fill={c.panel} style={sombra(c.sombra, 3, 8)} />
        <Busto x={0} y={6} s={0.62} color={NARANJA} />
        <Cruz x={20} y={-20} r={14} op={sm(t, t0 + 0.4, t0 + 0.8)} />
      </g>
    );
  })();
  const late = (a: number, b: number) => (t >= a && t < b ? 0.5 + 0.5 * Math.sin(t * 5) : 0);
  /* Separa los tramos para que un sobre no salte: cada uno parte cuando el anterior llegó. */
  const espaciar = (ruta: Hop[]): Hop[] => { let prev = -1e9; return ruta.map(([p, q, t0, v]) => { const a = Math.max(t0, prev + DUR + 0.05); prev = a; return [p, q, a, v]; }); };

  /* 1 · venta simple */
  const C1: Pt = [840, 470];
  const nube = e1(t, m('cabeza')) * (1 - sm(t, m('dos') - 0.2, m('dos') + 0.4));

  /* 2 · tipos de empresa: tres edificios y la propuesta que salta de techo en techo */
  const TIPOS: { x: number; w: number; h: number; n: string }[] = [
    { x: 400, w: 90, h: 120, n: 'Condominio' }, { x: 680, w: 120, h: 180, n: 'Empresa mediana' }, { x: 960, w: 150, h: 250, n: 'Empresa grande' },
  ];
  const techo = (k: number): Pt => [TIPOS[k].x + 14, 560 - TIPOS[k].h - 56];
  const rT: Hop[] = espaciar([[V, techo(0), m('personas') - 1.6], [techo(0), techo(1), m('personas') - 1.6], [techo(1), techo(2), m('personas') - 1.6]]);

  /* Sistema de estados, igual en todos los ejemplos: insignia en el nodo (✓ coach y ✗ detractor arriba a la derecha,
     ? «nunca lo conociste» arriba a la izquierda) y pastilla con el rol bajo (o sobre) el nombre. El detalle va en el
     letrero inferior; el resto del diagrama se atenúa cuando se nombra al detractor. */
  const insignia = (p: Pt, tipo: 'si' | 'no' | 'duda', op: number) => {
    if (op < 0.01) return null;
    const x = p[0] + (tipo === 'duda' ? -50 : 50), y = p[1] - 50;
    const col = tipo === 'si' ? VERDE : tipo === 'no' ? ROJO_M : AMBAR;
    const s = 0.6 + 0.4 * op;
    return (
      <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={21} fill={col} stroke={c.panel} strokeWidth={5} style={sombra(0.2, 2, 5)} />
        {tipo === 'si' && <path d="M -9 0 L -3 7 L 10 -7" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {tipo === 'no' && <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}
        {tipo === 'duda' && <Txt x={0} y={9} textAnchor="middle" fontSize={26} fill="#fff">?</Txt>}
      </g>
    );
  };
  const estado = (p: Pt, tipo: 'coach' | 'detractor', op: number, arriba = false, lineas = 1) => {
    if (op < 0.01) return null;
    const col = tipo === 'coach' ? VERDE : ROJO_M;
    const yP = arriba ? p[1] : p[1] + 56 + 38 + (lineas - 1) * 30 + 28;
    return (
      <g>
        <g opacity={op}>
          <circle cx={p[0]} cy={p[1]} r={74 + (tipo === 'detractor' ? 6 * Math.sin(t * 6) : 3 * Math.sin(t * 3))} fill={col} opacity={0.12} />
          <circle cx={p[0]} cy={p[1]} r={64} fill="none" stroke={col} strokeWidth={5} />
        </g>
        {insignia(p, tipo === 'coach' ? 'si' : 'no', op)}
        <Letrero x={arriba ? p[0] - 84 : p[0]} y={yP} ancla={arriba ? 'end' : 'middle'} texto={tipo === 'coach' ? 'Coach' : 'Detractor'} fondo={col} id={ID} op={op} tam={20} />
      </g>
    );
  };
  /* Letrero inferior: una sola línea de detalle a la vez. */
  const abajo = (lista: [number, number, string, string?][], y = 800) => lista.map(([a, b, txt, col], k) => t >= a && t < b && <Letrero key={k} x={640} y={y} texto={txt} fondo={col} id={ID} op={ventana(t, a, b)} tam={26} />);

  /* 3 · condominio */
  const VE: Pt = [330, 470], MA: Pt = [570, 290], AD: Pt = [570, 650], CO: Pt = [1010, 470];
  const rB: Hop[] = espaciar([[V, VE, m('mano')], [VE, MA, m('alMayordomo')], [MA, AD, m('alAdmin')], [AD, MA, m('preguntas'), true], [MA, CO, m('comite')]]);
  const ENTRADAS: [Pt, string][] = [[MA, 'mayordomo'], [AD, 'administrador'], [VE, 'vecino']];
  const corona = (() => {
    const tv = m('varia'), tp = m('poder');
    if (t < tv) return null;
    const ruta = [VE, MA, AD];
    const salto = 0.75;
    const at = (tt: number): Pt => {
      const k = Math.floor((tt - tv) / salto), u = sm(tt - tv - k * salto, 0, salto * 0.8);
      const a = ruta[k % 3], b = ruta[(k + 1) % 3];
      return [lerp(a[0], b[0], u) + 46, lerp(a[1], b[1], u) - 52 - 50 * Math.sin(Math.PI * u)];
    };
    if (t < tp) return at(t);
    const [x, y] = at(tp), u = sm(t, tp, tp + 0.7);
    return [lerp(x, MA[0] + 46, u), lerp(y, MA[1] - 52, u) - 40 * Math.sin(Math.PI * u)] as Pt;
  })();
  const coach = e1(t, m('aliados')) * (1 - sm(t, m('riesgo'), m('riesgo') + 0.8));
  const ANILLO: Pt[] = [VE, MA, AD, CO];
  const ringB = (k: number) => { const t0 = m('cualquiera') + 0.5 * k; return t >= t0 && t < t0 + 1.1 && k !== 1 ? 1 - sm(t, t0 + 0.5, t0 + 1.1) : 0; };
  const fuera = sm(t, m('fuera'), m('fuera') + 0.9);
  const detB = e1(t, m('detractor'));
  const dimB = 1 - 0.45 * sm(t, m('detractor'), m('detractor') + 0.6);

  /* 4 · empresa mediana */
  const MT: Pt = [340, 470], CT: Pt = [590, 290], LG: Pt = [590, 650], CM: Pt = [1000, 300], OP: Pt = [1000, 640], OPV: Pt = [340, 250];
  const rC: Hop[] = espaciar([[V, MT, m('mantenimiento')], [MT, CT, m('contableM')], [CT, MT, m('devuelve'), true], [MT, LG, m('legalM')], [LG, CM, m('socios')], [CM, LG, m('vuelve'), true], [LG, CM, m('vuelve')]]);
  const rC2: Hop[] = [[LG, OP, m('socios') + 0.15]];
  const dimC = 1 - 0.45 * sm(t, m('detM'), m('detM') + 0.6);

  /* 5 · empresa grande: solo el diagrama; el detalle del prevencionista va en el letrero inferior */
  const AN: Pt = [300, 470], JT: Pt = [450, 290], FI: Pt = [450, 650], RH: Pt = [620, 470], LE: Pt = [790, 290], SE: Pt = [790, 650], GG: Pt = [940, 470], DI: Pt = [1070, 310];
  const rD: Hop[] = espaciar([[V, AN, m('analista')], [AN, JT, m('tecnico')], [JT, FI, m('finanzas')], [FI, RH, m('rrhh')], [RH, LE, m('legal')], [LE, SE, m('seguridad')], [SE, RH, m('observaciones'), true], [RH, GG, m('gerencia')], [GG, DI, m('escalando')]]);
  const dimD = 1 - 0.45 * sm(t, m('detG'), m('detG') + 0.6);

  /* 6 · síntesis: los tres recorridos */
  const CASOS: { tit: string; det: string; detC: string; meses: number; pts: Pt[]; lazos: [number, number][]; d: number; fin: number[] }[] = [
    { tit: 'Condominio', det: 'Mayordomo', detC: 'Mayordomo', meses: 1, pts: [[-110, 0], [-30, -40], [-30, 40], [100, 0]], lazos: [[0, 1], [1, 2], [2, 1], [1, 3]], d: 1, fin: [3] },
    { tit: 'Empresa mediana', det: 'Mantenimiento', detC: 'Mantenim.', meses: 3, pts: [[-120, 0], [-40, -40], [-40, 40], [100, -40], [100, 40]], lazos: [[0, 1], [1, 0], [0, 2], [2, 3], [2, 4]], d: 0, fin: [3, 4] },
    { tit: 'Empresa grande', det: 'Seguridad', detC: 'Seguridad', meses: 6, pts: [[-130, 0], [-90, -40], [-90, 40], [-35, 0], [20, -40], [20, 40], [75, 0], [130, -40]], lazos: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 3], [3, 6], [6, 7]], d: 5, fin: [7] },
  ];
  const opVend = e1(t, s0) * (1 - sm(t, e0 - 0.3, e0 + 0.3));

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Comparativa: evolución de la venta">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · venta simple */}
      <Toma t={t} a={s0} b={a0} cy={470}>
        {t >= m('mesa') && <ellipse cx={600} cy={500} rx={lerp(260, 340, e1(t, m('mesa')))} ry={lerp(90, 128, e1(t, m('mesa')))} fill={c.panel2} opacity={0.75 * e1(t, m('mesa'))} />}
        {hilo(V, C1, s0)}
        {t >= m('escucha') && t < m('dos') && <Flujo x1={V[0] + 60} y1={470} x2={C1[0] - 62} y2={470} t={t} n={4} vel={0.7} arco={0} color={NARANJA} r={7} op={ventana(t, m('escucha'), m('dos'))} />}
        <Nodo x={C1[0]} y={C1[1]} nombre={t >= m('dos') ? 'Compradores' : 'Comprador'} figura={t >= m('dos') ? 'dos' : 'uno'} destino op={e1(t, s0 + 0.4)} isDark={D} id={ID} />
        {nube > 0.01 && (
          <g opacity={nube} transform={`translate(840 ${300 + 4 * Math.sin(t * 2)})`}>
            <circle cx={-26} cy={118} r={8} fill={c.panel} style={sombra(c.sombra, 2, 4)} /><circle cx={-14} cy={92} r={12} fill={c.panel} style={sombra(c.sombra, 2, 4)} />
            <ellipse cx={0} cy={20} rx={92} ry={60} fill={c.panel} style={sombra(c.sombra, 4, 10)} />
            {t < m('decide') ? <Txt x={0} y={38} textAnchor="middle" fontSize={56} fill={t >= m('escucha') ? AMBAR : c.tenue}>?</Txt> : <Visto x={0} y={20} r={30} op={e1(t, m('decide'))} />}
          </g>
        )}
        {t >= m('pareja') && (
          <g opacity={e1(t, m('pareja'))} transform={`translate(840 ${300 - 14 * (1 - e1(t, m('pareja')))})`}>
            <path d="M -74 -10 L 0 -74 L 74 -10 Z" fill={ROSA} /><rect x={-58} y={-12} width={116} height={80} rx={6} fill={isDark ? '#e2e8f0' : '#fff7ed'} />
            <rect x={-14} y={22} width={28} height={46} rx={4} fill="#7c4a1e" /><rect x={-48} y={6} width={24} height={20} rx={3} fill="#93c5fd" /><rect x={24} y={6} width={24} height={20} rx={3} fill="#93c5fd" />
            <rect x={36} y={-56} width={14} height={30} rx={2} fill="#9a3412" />
          </g>
        )}
        {t >= m('conversan') && t < m('firma') + 0.4 && [0, 1].map((k) => {
          const on = Math.floor((t - m('conversan')) / 0.6) % 2 === k;
          return (
            <g key={k} opacity={ventana(t, m('conversan'), m('firma') + 0.4) * (on ? 1 : 0.35)} transform={`translate(${k ? 990 : 690} 410) scale(${on ? 1.06 : 1})`}>
              <rect x={-38} y={-26} width={76} height={50} rx={18} fill={k ? ROSA : NARANJA} />
              {[-14, 0, 14].map((dx) => <circle key={dx} cx={dx} cy={0} r={4.5} fill="#fff" />)}
            </g>
          );
        })}
        {t >= m('firma') && (
          <g opacity={e1(t, m('firma'))}>
            <Contrato x={600} y={330} s={0.8} firma={sm(t, m('firma'), m('firma') + 1.4)} />
            {/* los dos aprueban; firma uno */}
            <Visto x={540} y={250} r={20} op={e1(t, m('firma') + 0.3)} /><Visto x={660} y={250} r={20} op={e1(t, m('firma') + 0.6)} />
          </g>
        )}
      </Toma>

      {/* 2 · distintos tipos de empresa */}
      <Toma t={t} a={a0} b={b0} cy={470}>
        {TIPOS.map((k, i) => {
          const t0 = a0 + 0.6 + 0.6 * i;
          if (t < t0) return null;
          const op = e1(t, t0);
          return (
            <g key={k.n} opacity={op}>
              <Edificio x={k.x} y={560 + 20 * (1 - op)} w={k.w} h={k.h} color={isDark ? '#475569' : '#94a3b8'} />
              <Txt x={k.x + 14} y={620} textAnchor="middle" fontSize={26} fill={c.texto}>{k.n}</Txt>
            </g>
          );
        })}
        {traza(rT)}
        {sobre(rT)}
        {ondas(rT)}
      </Toma>

      {/* 3 · el condominio, con aliados y detractor */}
      <Toma t={t} a={b0} b={c0} cy={470}>
        {malla([VE, MA, AD, CO], 0.8 * e1(t, m('mano')) * dimB)}
        {t < m('mano') + 0.5 && ENTRADAS.map(([q, a], k) => {
          if (t < m(a)) return null;
          const activo = t < m('varia') && (k === 2 || t < m(ENTRADAS[k + 1][1]));
          return <path key={a} d={curvaS(V[0] + 58, V[1], q[0] - 60, q[1])} fill="none" stroke={activo ? NARANJA : c.apagado} strokeWidth={activo ? 6 : 3} strokeDasharray="10 10" strokeDashoffset={-t * 40} opacity={e1(t, m(a)) * (1 - sm(t, m('mano'), m('mano') + 0.5))} />;
        })}
        <g opacity={dimB}>{traza(rB)}</g>
        <Edificio x={1010} y={380} w={120} h={170} color={isDark ? '#475569' : '#94a3b8'} op={e1(t, b0) * dimB} />
        {t >= m('ayudarte') && t < m('riesgo') + 0.5 && <Flujo x1={VE[0] - 62} y1={VE[1]} x2={V[0] + 62} y2={V[1]} t={t} n={4} vel={0.6} arco={0} color={VERDE} r={8} op={ventana(t, m('ayudarte'), m('riesgo') + 0.5)} />}
        <Nodo x={VE[0]} y={VE[1]} nombre="Vecino" color={TEAL} op={e1(t, m('vecino')) * dimB} isDark={D} id={ID} />
        <Nodo x={MA[0]} y={MA[1]} nombre="Mayordomo" color={AMBAR} arriba op={e1(t, m('mayordomo'))} pulso={late(m('poder'), m('mano'))} isDark={D} id={ID} />
        <Nodo x={AD[0]} y={AD[1]} nombre="Administrador" corto="Admin." color={AZUL_M} op={e1(t, m('administrador')) * dimB} isDark={D} id={ID} />
        <Nodo x={CO[0]} y={CO[1]} nombre="Comité" figura="grupo" destino op={e1(t, b0 + 0.4) * dimB} pulso={late(m('comite') + DUR, m('aliados'))} isDark={D} id={ID} />
        {estado(VE, 'coach', coach)}
        {corona && <Corona x={corona[0]} y={corona[1]} s={0.9} op={e1(t, m('varia')) * (1 - sm(t, m('mano'), m('mano') + 0.5))} />}
        {t >= m('preguntas') && t < m('comite') && <Txt x={MA[0] + 120} y={MA[1] + 120} fontSize={48} fill={ROJO_M} opacity={ventana(t, m('preguntas') + 0.6, m('comite'))}>?</Txt>}
        {/* el comité decide sin conocer al vendedor */}
        {insignia(CO, 'duda', ventana(t, m('sinConocer'), m('aliados')))}
        {ANILLO.map((p, k) => ringB(k) > 0.01 && <circle key={k} cx={p[0]} cy={p[1]} r={68} fill="none" stroke={ROJO_M} strokeWidth={6} opacity={ringB(k)} />)}
        {estado(MA, 'detractor', detB, true)}
        {insignia(MA, 'duda', ventana(t, m('conocer'), c0))}
        {t >= m('basta') && t < m('conocer') && (
          <g opacity={ventana(t, m('basta'), m('conocer'))} transform={`translate(${MA[0] + 152} ${MA[1] - 78}) scale(${0.7 + 0.3 * e1(t, m('basta'))})`}>
            <rect x={-46} y={-32} width={92} height={60} rx={22} fill={ROJO_M} style={sombra(0.25, 3, 8)} />
            <path d="M -30 24 L -46 44 L -10 26 Z" fill={ROJO_M} />
            <Txt x={0} y={10} textAnchor="middle" fontSize={30} fill="#fff">No</Txt>
          </g>
        )}
        {sobre(rB, (1 - fuera) * (1 - sm(t, m('unmes'), m('unmes') + 0.5)))}
        {t >= m('fuera') && t < m('detC') && <Cruz x={CO[0] + 64} y={CO[1] - 20} r={26} op={ventana(t, m('fuera'), m('detC'))} />}
        {ondas(rB)}
        {abajo([
          [m('coach'), m('motivo'), movil ? 'Coach o champion' : 'Coach, champion o promotor', VERDE],
          [m('motivo'), m('riesgo'), movil ? '¿Qué gana?' : '¿Qué gana? Averígualo', VERDE],
          [m('veto'), m('presupuesto'), 'Poder de veto', ROJO_M],
          [m('presupuesto'), c0, 'Fuera de presupuesto', ROJO_M],
        ])}
        {tiempo(m('mano'), m('unmes'), 1, rB.map(([, , t0]) => t0), e1(t, m('mano')))}
      </Toma>

      {/* 4 · empresa mediana */}
      <Toma t={t} a={c0} b={d0} cy={470}>
        {malla([MT, CT, LG, CM, OP], (0.35 + 0.55 * sm(t, m('todos'), m('todos') + 0.8)) * e1(t, m('mantenimiento')) * dimC, ventana(t, m('todos'), m('detM')))}
        <g opacity={dimC}>
          {traza(rC.slice(0, 5))}{traza(rC2)}
          {t >= m('comercial') && <Flujo x1={CM[0] - 14} y1={CM[1] + 70} x2={OP[0] - 14} y2={OP[1] - 70} t={t} n={3} vel={0.7} arco={0} color={NARANJA} op={ventana(t, m('comercial'), d0)} />}
          {t >= m('operaciones') && <Flujo x1={OP[0] + 14} y1={OP[1] - 70} x2={CM[0] + 14} y2={CM[1] + 70} t={t} n={3} vel={0.7} arco={0} color={AZUL_M} op={ventana(t, m('operaciones'), d0)} />}
          <Nodo x={CT[0]} y={CT[1]} nombre="Contable" color={VERDE} arriba op={e1(t, m('contableM'))} isDark={D} id={ID} />
          <Nodo x={LG[0]} y={LG[1]} nombre="Asesor legal" corto="Legal" color={GRIS} op={e1(t, m('legalM'))} isDark={D} id={ID} />
          <Nodo x={CM[0]} y={CM[1]} nombre="Gerencia|comercial" corto="Comercial" figura="uno" destino arriba op={e1(t, m('socios'))} pulso={late(m('comercial'), m('operaciones'))} isDark={D} id={ID} />
          <Nodo x={OP[0]} y={OP[1]} nombre="Gerencia de|operaciones" corto="Operaciones" figura="uno" destino op={e1(t, m('socios'))} pulso={late(m('operaciones'), m('todos'))} isDark={D} id={ID} />
        </g>
        <Nodo x={MT[0]} y={MT[1]} nombre="Jefe de|mantenimiento" corto="Mantenim." color={AMBAR} op={e1(t, m('mantenimiento'))} isDark={D} id={ID} />
        {t >= m('proveedor') && (
          <g opacity={e1(t, m('proveedor'))}>
            <path d={`M ${OPV[0]} ${OPV[1] + 50} L ${MT[0]} ${MT[1] - 90}`} stroke={GRIS} strokeWidth={4} strokeDasharray="6 8" />
            <Nodo x={OPV[0]} y={OPV[1]} r={46} nombre="Otro proveedor" corto="Otro prov." figura="nada" color={GRIS} arriba isDark={D} id={ID}>
              <Propuesta x={0} y={4} s={0.55} sello={GRIS} />
            </Nodo>
          </g>
        )}
        {estado(MT, 'detractor', e1(t, m('detM')), false, 2)}
        {sobre(rC, dimC * (1 - sm(t, m('tresM'), m('tresM') + 0.5)))}
        {sobre(rC2, dimC * (1 - sm(t, m('tresM'), m('tresM') + 0.5)), ROSA)}
        {ondas(rC)}{ondas(rC2, ROSA)}
        {abajo([
          [m('dudas'), m('legalM'), movil ? '¿Requisitos y costos?' : '¿Requerimientos técnicos y costos?', ROJO_M],
          [m('comercial'), m('operaciones'), movil ? 'Vender más' : 'Comercial: vender más'],
          [m('operaciones'), m('todos'), movil ? 'Cuidar el delivery' : 'Operaciones: cuidar el delivery', AZUL_M],
          [m('proveedor'), d0, movil ? 'Otro proveedor' : 'Confía en otro proveedor', ROJO_M],
        ])}
        {tiempo(m('mantenimiento'), m('tresM'), 3, [...rC, ...rC2].map(([, , t0]) => t0), e1(t, m('mantenimiento')))}
      </Toma>

      {/* 5 · empresa grande */}
      <Toma t={t} a={d0} b={e0} cy={470}>
        {malla([AN, JT, FI, RH, LE, SE, GG, DI], 0.6 * e1(t, m('analista')) * dimD)}
        <g opacity={dimD}>
          {traza(rD)}
          <Nodo x={AN[0]} y={AN[1]} nombre="Analista|de compras" corto="Compras" color={AZUL_M} op={e1(t, m('analista'))} isDark={D} id={ID} />
          <Nodo x={JT[0]} y={JT[1]} nombre="Jefe técnico" corto="Técnico" color={TEAL} arriba op={e1(t, m('tecnico'))} isDark={D} id={ID} />
          <Nodo x={FI[0]} y={FI[1]} nombre="Finanzas" color={VERDE} op={e1(t, m('finanzas'))} isDark={D} id={ID} />
          <Nodo x={RH[0]} y={RH[1]} nombre="Recursos|humanos" corto="RR. HH." color={ROSA} op={e1(t, m('rrhh'))} isDark={D} id={ID} />
          <Nodo x={LE[0]} y={LE[1]} nombre="Legal" color={GRIS} arriba op={e1(t, m('legal'))} isDark={D} id={ID} />
          <Nodo x={GG[0]} y={GG[1]} nombre="Gerencia|general" corto="G. general" color={VIOLETA} op={e1(t, m('gerencia'))} isDark={D} id={ID} />
          <Nodo x={DI[0]} y={DI[1]} nombre="Dirección" figura="grupo" destino arriba op={e1(t, m('escalando'))} pulso={late(m('decisor'), m('detG'))} isDark={D} id={ID} />
          {t >= m('decisor') && <Corona x={DI[0] - 46} y={DI[1] - 52} s={0.9} op={e1(t, m('decisor'))} />}
        </g>
        <Nodo x={SE[0]} y={SE[1]} nombre="Seguridad" color={AMBAR} op={e1(t, m('seguridad'))} isDark={D} id={ID} />
        {estado(SE, 'detractor', e1(t, m('detG')))}
        {insignia(SE, 'duda', e1(t, m('nadie')))}
        {sobre(rD, dimD * (1 - sm(t, m('detG'), m('detG') + 0.5)))}
        {ondas(rD)}
        {abajo([
          [m('malFormulados'), m('presupuestos'), movil ? 'Mal formulados' : 'Requerimientos mal formulados', ROJO_M],
          [m('presupuestos'), m('escalando'), movil ? 'Más presupuesto' : 'El presupuesto sube', ROJO_M],
          [m('prevencionista'), m('nadie'), movil ? 'Prevencionista con veto' : 'Un prevencionista con poder de veto', ROJO_M],
          [m('nadie'), m('dolor'), 'Nadie lo consideró', AMBAR],
          [m('dolor'), m('perseguir'), movil ? 'Validar y justificar' : 'Su dolor: validar y justificar la evaluación'],
          [m('perseguir'), m('punto'), movil ? 'Reglamento interno e IRL' : 'Perseguir el reglamento interno y el IRL'],
          [m('punto'), e0, movil ? 'Punto por punto' : 'Ajustados punto por punto al trabajo'],
        ], 840)}
        {tiempo(m('analista'), m('seis'), 6, rD.map(([, , t0]) => t0), e1(t, m('analista')))}
      </Toma>

      {/* 6 · en todos los casos */}
      <Toma t={t} a={e0} b={fin + 1} cy={470}>
        {CASOS.map((k, i) => {
          const t0 = e0 + 0.35 * i;
          const cx = 220 + 380 * i;
          const op = e1(t, t0);
          return (
            <g key={k.tit} opacity={op} transform={`translate(0 ${24 * (1 - op)})`}>
              <rect x={cx - 160} y={180} width={320} height={345} rx={24} fill={c.panel} style={sombra(c.sombra, 6, 16)} />
              <Txt x={cx} y={232} textAnchor="middle" fontSize={26} fill={c.texto}>{k.tit}</Txt>
              <g transform={`translate(${cx} 320)`}>
                {k.lazos.map(([a, b], j) => <Hilo key={j} x1={k.pts[a][0]} y1={k.pts[a][1]} x2={k.pts[b][0]} y2={k.pts[b][1]} u={sm(t, t0 + 0.2 + 0.12 * j, t0 + 0.6 + 0.12 * j)} id={`${ID}-s${i}`} grosor={4} />)}
                {k.pts.map(([x, y], j) => (
                  <g key={j}>
                    {j === k.d && <circle cx={x} cy={y} r={22 + 3 * Math.sin(t * 6)} fill={ROJO_M} opacity={0.2} />}
                    <circle cx={x} cy={y} r={13} fill={j === k.d ? ROJO_M : k.fin.includes(j) ? `url(#${ID}-marca)` : c.panel2} style={sombra(c.sombra, 2, 4)} />
                  </g>
                ))}
              </g>
              <Txt x={cx} y={420} textAnchor="middle" fontSize={22} fill={ROJO_M}>{movil ? k.detC : k.det}</Txt>
              <rect x={cx - 120} y={448} width={240} height={14} rx={7} fill={c.apagado} />
              <rect x={cx - 120} y={448} width={240 * (k.meses / 6) * sm(t, t0 + 0.4, t0 + 1.2)} height={14} rx={7} fill={`url(#${ID}-marcaH)`} />
              <Txt x={cx} y={500} textAnchor="middle" fontSize={26} fill={c.texto}>{k.meses === 1 ? '1 mes' : `${k.meses} meses`}</Txt>
            </g>
          );
        })}
        {t >= m('conversacion') && t < m('recorrido') + 0.6 && (
          <g opacity={ventana(t, m('conversacion'), m('recorrido') + 0.6)} transform="translate(600 680)">
            <rect x={-110} y={-40} width={220} height={80} rx={30} fill={c.panel2} />
            <path d="M -40 38 L -56 66 L -14 40 Z" fill={c.panel2} />
            {[-36, 0, 36].map((dx) => <circle key={dx} cx={dx} cy={0} r={9} fill={c.tenue} />)}
            <Cruz x={120} y={-34} r={26} op={sm(t, m('conversacion') + 0.4, m('conversacion') + 0.9)} />
          </g>
        )}
        {t >= m('recorrido') && (() => {
          const u = sm(t, m('recorrido') + 0.3, m('recorrido') + 2.2);
          const xs = [160, 320, 480, 640, 800, 960];
          const xp = lerp(160, 1060, u);
          return (
            <g opacity={e1(t, m('recorrido'))}>
              <line x1={160} y1={700} x2={1060} y2={700} stroke={c.apagado} strokeWidth={8} strokeLinecap="round" />
              <line x1={160} y1={700} x2={xp} y2={700} stroke={`url(#${ID}-marcaH)`} strokeWidth={8} strokeLinecap="round" />
              {xs.map((x) => (
                <g key={x}>
                  <circle cx={x} cy={700} r={16} fill={xp >= x ? VERDE : c.panel} stroke={xp >= x ? VERDE : c.apagado} strokeWidth={4} />
                  {xp >= x && <path d={`M ${x - 7} 700 l 5 5 l 9 -10`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />}
                </g>
              ))}
              <g transform={`translate(1060 700) scale(${0.6 + 0.4 * sm(t, m('recorrido') + 2, m('recorrido') + 2.5)})`}>
                <circle r={32} fill={u >= 1 ? VERDE : c.panel2} />
                <Txt x={0} y={10} textAnchor="middle" fontSize={28} fill="#fff">Sí</Txt>
              </g>
              <Propuesta x={xp} y={650} s={0.55} />
            </g>
          );
        })()}
      </Toma>

      {/* Etiqueta del ejemplo en curso: aparece cuando se nombra el caso y se va con su toma */}
      {([
        [m('pareja'), a0],
        [b0, c0],
        // En móvil se retira cuando entra el letrero inferior, que ocupa la misma franja.
        [c0, movil ? m('comercial') : d0],
        [d0, movil ? m('malFormulados') : e0],
      ] as [number, number][]).map(([a, b], k) => t >= a - 0.05 && t < b + 0.4 && (
        <Etiqueta key={k} n={k + 1} op={ventana(t, a, b)} c={c} movil={movil} id={ID} />
      ))}

      {/* el vendedor queda en escena en todos los casos */}
      <Nodo x={V[0]} y={V[1]} nombre="Vendedor" figura="uno" color={NARANJA} op={opVend} isDark={D} id={ID} />
    </Lienzo>
  );
};
