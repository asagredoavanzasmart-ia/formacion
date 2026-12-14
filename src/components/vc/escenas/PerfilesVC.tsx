import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Edificio, Corazon, Busto, Brujula, Propuesta, Visto, Cruz, Reloj, Engranaje, e1, sm, lerp, ventana, tono, sombra, useMovil, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, AMBAR, TEAL, GRIS, ROJO_M } from './kitVC';
import type { PropsCE } from './kitVC';

/**
 * Resultados y ganancias por perfil, en tres tomas sobre el mismo piso:
 * 1 · La empresa produce resultados (bloques azules) que viajan hacia la persona y, al cruzar el prisma de cada
 *     persona, se vuelven ganancias (corazones). Miller y Heiman: un mismo resultado se abre en tres ganancias.
 * 2 · Los tres compradores, cada uno con su tarjeta de resultado (lo que la empresa obtiene, dibujado) y su tarjeta
 *     de ganancia (lo que gana la persona). Cada ítem entra cuando se nombra.
 * 3 · Coach y detractor no son un cargo, sino una postura: las dos insignias saltan entre los tres; la segunda capa
 *     de ganancias rodea cada corazón; el coach (usuario) muestra sus motivos y el detractor (técnico) los suyos,
 *     y frena la propuesta. Al final los resultados se ven iguales y los corazones, únicos.
 */

const ID = 'vc10', P = 'vc-perfiles';
const SUELO = 800;
const X = [250, 600, 950];

/* Corona, casa, escudo, diana, candado y ciclo: dibujos chicos de las ganancias y los motivos. */
const Corona: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 18 L -40 -20 L -18 0 L 0 -28 L 18 0 L 40 -20 L 34 18 Z" fill={AMBAR} style={sombra(0.2, 2, 4)} />
    <rect x={-34} y={14} width={68} height={10} rx={4} fill="#d97706" />
    {[-20, 0, 20].map((cx) => <circle key={cx} cx={cx} cy={6} r={4} fill="#fff" opacity={0.8} />)}
  </g>
);
const Casa: React.FC<{ x: number; y: number; s?: number; op?: number; color?: string }> = ({ x, y, s = 1, op = 1, color = TEAL }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 -4 L 0 -34 L 34 -4 Z" fill={ROSA} />
    <rect x={-26} y={-6} width={52} height={36} rx={4} fill={color} />
    <rect x={-8} y={10} width={16} height={20} rx={3} fill="#fff" opacity={0.85} />
  </g>
);
const Escudo: React.FC<{ x: number; y: number; s?: number; color: string; op?: number; visto?: boolean }> = ({ x, y, s = 1, color, op = 1, visto = false }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -40 L 34 -26 Q 34 14 0 40 Q -34 14 -34 -26 Z" fill={color} style={sombra(0.2, 2, 6)} />
    {visto
      ? <path d="M -14 0 L -4 11 L 15 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M 0 -18 L 5 -6 L 18 -5 L 8 4 L 11 17 L 0 10 L -11 17 L -8 4 L -18 -5 L -5 -6 Z" fill="#fff" />}
  </g>
);
const Diana: React.FC<{ x: number; y: number; s?: number; op?: number; flecha?: number }> = ({ x, y, s = 1, op = 1, flecha = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    {[30, 20, 10].map((r, k) => <circle key={r} r={r} fill={k % 2 ? '#fff' : ROJO_M} />)}
    <g transform={`translate(${lerp(60, 0, flecha)} ${lerp(-40, 0, flecha)})`}>
      <path d="M 0 0 L 34 -22" stroke="#475569" strokeWidth={5} strokeLinecap="round" />
      <path d="M 30 -28 L 44 -30 L 38 -16 Z" fill="#475569" />
    </g>
  </g>
);
const Candado: React.FC<{ x: number; y: number; s?: number; op?: number; color?: string }> = ({ x, y, s = 1, op = 1, color = ROJO_M }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -16 -6 V -20 A 16 16 0 0 1 16 -20 V -6" fill="none" stroke="#64748b" strokeWidth={7} />
    <rect x={-26} y={-8} width={52} height={40} rx={9} fill={color} />
    <circle cx={0} cy={8} r={6} fill="#fff" /><rect x={-2.5} y={8} width={5} height={13} rx={2} fill="#fff" />
  </g>
);
const Ciclo: React.FC<{ x: number; y: number; t: number; s?: number; op?: number; color?: string }> = ({ x, y, t, s = 1, op = 1, color = AMBAR }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 60})`}>
    <path d="M 22 0 A 22 22 0 1 1 6 -21" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 2 -32 L 18 -20 L 0 -10 Z" fill={color} />
  </g>
);
const Estrella: React.FC<{ x: number; y: number; t: number; s?: number; op?: number }> = ({ x, y, t, s = 1, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s}) rotate(${8 * Math.sin(t * 2)})`}>
    <circle r={34} fill={AMBAR} opacity={0.25} />
    <path d="M 0 -26 L 7 -9 L 25 -8 L 11 4 L 16 22 L 0 12 L -16 22 L -11 4 L -25 -8 L -7 -9 Z" fill={AMBAR} />
  </g>
);
/* Insignias de postura: brújula del coach y ✗ del detractor. */
const InsCoach: React.FC<{ x: number; y: number; s?: number; op?: number; c: ReturnType<typeof tono> }> = ({ x, y, s = 1, op = 1, c }) => op < 0.01 ? null : (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={26} fill={VERDE} stroke={c.panel} strokeWidth={5} />
    <path d="M 0 -15 L 6 0 L 0 15 L -6 0 Z" fill="#fff" /><path d="M 0 -15 L 6 0 L -6 0 Z" fill={ROSA} />
  </g>
);
const InsDetractor: React.FC<{ x: number; y: number; s?: number; op?: number; c: ReturnType<typeof tono> }> = ({ x, y, s = 1, op = 1, c }) => op < 0.01 ? null : (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={26} fill={ROJO_M} stroke={c.panel} strokeWidth={5} />
    <path d="M -8 -8 L 8 8 M 8 -8 L -8 8" stroke="#fff" strokeWidth={5.5} strokeLinecap="round" />
  </g>
);

export const PerfilesVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('resultados'), 'Las empresas: resultados'], [m('ganancias'), 'Las personas: ganancias'], [m('miller'), 'Miller y Heiman'], [m('mismo'), 'Un resultado, varias ganancias'],
    [m('economico'), 'Comprador económico'], [m('visionario'), 'Económico: su ganancia'], [m('usuario'), 'Comprador usuario'], [m('facil'), 'Usuario: su ganancia'],
    [m('tecnico'), 'Comprador técnico'], [m('reputacion'), 'Técnico: su ganancia'],
    [m('recuerda'), 'Los roles de influencia'], [m('postura'), 'Coach y detractor: una postura'], [m('cualquiera'), 'Cualquiera de los tres'], [m('capa'), 'Una segunda capa de ganancias'],
    [m('coach'), 'El coach: gana si tú ganas'], [m('cierres'), 'Su resultado: que cierres'], [m('reconocimiento'), 'Su ganancia: reconocimiento'],
    [m('detractor'), 'El detractor: gana si no avanzas'], [m('control'), 'Sus motivos'],
    [m('repiten'), 'Los resultados se repiten'], [m('unicas'), 'Las ganancias son únicas'],
  ];

  const t2 = m('economico'), t3 = m('recuerda');
  const nombres = ['Económico', 'Usuario', 'Técnico'];
  const colores = [VERDE, AZUL_M, VIOLETA];

  /* ---------- toma 1: empresa → persona ---------- */
  const flujo = sm(t, m('ganancias'), m('ganancias') + 1);
  const abre = sm(t, m('mismo'), m('mismo') + 1.4);
  const PRX = 640, PRY = 600;
  const particulas = flujo > 0.01 && Array.from({ length: 7 }, (_, k) => {
    const u = ((t * 0.32 + k / 7) % 1);
    const x0 = 330, x1 = abre > 0.5 ? PRX : 900;
    const x = lerp(x0, x1, u), y = lerp(640, abre > 0.5 ? PRY : 600, u);
    const corazon = abre <= 0.5 && x > PRX - 20;
    return corazon
      ? <Corazon key={k} x={x} y={y} s={0.32} op={flujo} />
      : <rect key={k} x={x - 11} y={y - 11} width={22} height={22} rx={5} fill={AZUL_M} opacity={flujo} />;
  });

  /* ---------- toma 2: tarjetas por perfil ---------- */
  type Col = { a: string; res: [string, string][]; gan: [string, string][] };
  const COLS: Col[] = [
    { a: 'economico', res: [['costo', 'Bajo costo, en presupuesto'], ['flujo', 'ROI y caja estable']], gan: [['visionario', 'Líder visionario'], ['bono', 'Gana la batalla y su bono']] },
    { a: 'usuario', res: [['usuario', 'Confiabilidad'], ['productividad', 'Eficiencia y productividad']], gan: [['facil', 'Trabajar más fácil'], ['familia', 'Salir temprano']] },
    { a: 'tecnico', res: [['tecnico', 'Que se cumpla'], ['puntuales', 'A tiempo y buen precio']], gan: [['reputacion', 'Mejor reputación'], ['salvo', 'Sentirse a salvo']] },
  ];
  const activa = t >= m('tecnico') ? 2 : t >= m('usuario') ? 1 : 0;
  const tarjeta = (y: number, h: number, x: number, titulo: string, icono: React.ReactNode, foco: boolean, op: number, hijos: React.ReactNode) => op > 0.01 && (
    <g opacity={op * (foco ? 1 : 0.6)} transform={`translate(0 ${foco ? -4 : 0})`}>
      <rect x={x - 145} y={y} width={290} height={h} rx={20} fill={c.panel} style={sombra(foco ? c.sombra * 1.5 : c.sombra, foco ? 8 : 3, foco ? 18 : 8)} />
      {icono}
      <Txt x={x - 84} y={y + 36} fontSize={20} fill={c.tenue}>{titulo}</Txt>
      {hijos}
    </g>
  );
  const items = (lista: [string, string][], x: number, y: number) => lista.map(([a, txt], j) => t >= m(a) && (
    <Txt key={a} x={x} y={y + j * 28} textAnchor="middle" fontSize={20} fill={c.texto} opacity={e1(t, m(a))}>{txt}</Txt>
  ));
  const dibujoRes = (k: number, x: number, y: number) => {
    if (k === 0) {
      const u = sm(t, m('costo'), m('costo') + 1.2), v = sm(t, m('flujo'), m('flujo') + 1.2);
      return <g>
        {[0, 1, 2].map((j) => { const h = (24 + 18 * j) * u; return <rect key={j} x={x - 70 + j * 34} y={y + 30 - h} width={24} height={h} rx={4} fill={[AMBAR, NARANJA, VERDE][j]} />; })}
        {v > 0.01 && <path d={`M ${x + 40} ${y + 10} q 10 -10 20 0 t 20 0 t 20 0`} stroke={TEAL} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={80} strokeDashoffset={80 * (1 - v)} />}
        {v > 0.01 && <Txt x={x + 70} y={y - 14} textAnchor="middle" fontSize={18} fill={c.tenue} opacity={v}>caja</Txt>}
      </g>;
    }
    if (k === 1) {
      const vel = t >= m('productividad') ? 2.4 : 0.8;
      return <g opacity={e1(t, m('usuario'))}>
        <Engranaje x={x - 30} y={y + 2} r={22} t={t * vel} color={AZUL_M} hueco={c.panel} />
        <Engranaje x={x + 26} y={y + 14} r={16} t={-t * vel * 1.4} color={GRIS} hueco={c.panel} />
        {t >= m('productividad') && <path d={`M ${x + 60} ${y + 20} L ${x + 60} ${y - 16} M ${x + 50} ${y - 6} L ${x + 60} ${y - 18} L ${x + 70} ${y - 6}`} stroke={VERDE} strokeWidth={6} fill="none" strokeLinecap="round" opacity={e1(t, m('productividad'))} />}
      </g>;
    }
    const tk = [m('tecnico') + 0.4, m('puntuales'), m('precio')];
    return <g opacity={e1(t, m('tecnico'))}>
      <rect x={x - 50} y={y - 26} width={100} height={64} rx={8} fill={c.panel2} />
      {tk.map((tt, j) => <g key={j}>
        {t >= tt && <Visto x={x - 32} y={y - 10 + j * 19} r={8} op={e1(t, tt)} />}
        <rect x={x - 18} y={y - 13 + j * 19} width={56} height={6} rx={3} fill={c.apagado} />
      </g>)}
    </g>;
  };
  const dibujoGan = (k: number, x: number, y: number) => {
    if (k === 0) return <g>
      {t >= m('visionario') && <Corona x={x - 30} y={y} s={0.9} op={e1(t, m('visionario'))} />}
      {t >= m('bono') && <g opacity={e1(t, m('bono'))}>{[0, 1, 2].map((j) => <ellipse key={j} cx={x + 40} cy={y + 18 - j * 9} rx={20} ry={7} fill={j === 2 ? '#fbbf24' : AMBAR} />)}</g>}
    </g>;
    if (k === 1) return <g>
      {t >= m('facil') && <Reloj x={x - 34} y={y} r={22} t={t} vel={0.4} aro={AZUL_M} />}
      {t >= m('familia') && <Casa x={x + 34} y={y} s={0.8} op={e1(t, m('familia'))} />}
    </g>;
    return <g>
      {t >= m('reputacion') && <Escudo x={x} y={y} s={0.75} color={VIOLETA} op={e1(t, m('reputacion'))} visto={t >= m('salvo')} />}
    </g>;
  };

  /* ---------- toma 3: posturas ---------- */
  const tPost = m('postura'), tCual = m('cualquiera'), tCoach = m('coach'), tDet = m('detractor'), tRep = m('repiten');
  const salta = t >= tCual + 0.6 && t < tCoach;
  const paso = salta ? (t - tCual - 0.6) / 1.3 : 0;
  const kA = Math.floor(paso), fr = sm(paso - kA, 0.65, 1);
  const posIns = (desfase: number): [number, number] => {
    const a = (kA + desfase) % 3, b = (kA + desfase + 1) % 3;
    const x = lerp(X[a], X[b], fr), y = 590 - 40 * Math.sin(Math.PI * fr);
    return [x, y];
  };
  /* coach (brújula) y detractor (✗): al centro al nombrarse, saltan, y luego se fijan en usuario y técnico */
  const centro = sm(t, tPost, tPost + 0.8) * (1 - sm(t, tCual, tCual + 0.6));
  const [xc0, yc0] = salta ? posIns(0) : [X[1], 590];
  const [xd0, yd0] = salta ? posIns(1) : [X[2], 590];
  const opCoachIns = e1(t, tPost) * (t < tRep ? 1 : 1 - sm(t, tRep, tRep + 0.6));
  const opDetIns = e1(t, tPost) * (1 - ventana(t, tCoach, tDet) * 0.85) * (t < tRep ? 1 : 1 - sm(t, tRep, tRep + 0.6));
  const xc = lerp(xc0, 480, centro), yc = lerp(yc0, 330, centro), xd = lerp(xd0, 720, centro), yd = lerp(yd0, 330, centro);

  const motivo = (x: number, y: number, a: string, txt: string, icono: React.ReactNode, op = 1) => t >= m(a) && (
    <g key={a} opacity={e1(t, m(a)) * op} transform={`translate(0 ${(1 - e1(t, m(a))) * 10})`}>
      <rect x={x - 160} y={y - 34} width={320} height={68} rx={34} fill={c.panel} style={sombra(c.sombra, 3, 8)} />
      <g transform={`translate(${x - 118} ${y})`}>{icono}</g>
      <Txt x={x - 78} y={y + 8} fontSize={22} fill={c.texto}>{txt}</Txt>
    </g>
  );
  const coachMot = 1 - 0.55 * sm(t, tDet, tDet + 0.6);
  const xProp = lerp(lerp(700, 860, sm(t, m('avance'), m('avance') + 0.8)), 760, sm(t, m('avance') + 1.2, m('avance') + 2));
  const unicas = t >= m('unicas');
  const ICONOS_G = [
    (x: number, y: number, op: number) => <Corona x={x} y={y} s={0.75} op={op} />,
    (x: number, y: number, op: number) => <Casa x={x} y={y} s={0.75} op={op} />,
    (x: number, y: number, op: number) => <Escudo x={x} y={y} s={0.6} color={VIOLETA} op={op} />,
  ];

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Resultados y ganancias por perfil">
      <Rotulo t={t} lista={rot} id={ID} />
      <rect x={60} y={SUELO} width={1080} height={10} rx={5} fill={c.apagado} />

      {/* toma 1 */}
      <Toma t={t} a={0} b={t2} cy={520}>
        <g opacity={e1(t, m('resultados'))}>
          <Edificio x={230} y={SUELO} w={150} h={250} color={AZUL_M} />
          <Txt x={230} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>La empresa</Txt>
          <Letrero x={230} y={470} texto={movil ? 'Resultados' : 'Resultados: tangibles'} fondo={AZUL_M} id={ID} tam={22} />
        </g>
        <g opacity={e1(t, m('ganancias')) * (1 - abre)}>
          <Persona id={ID} x={960} y={SUELO} s={0.95} cuerpo={NARANJA} />
          <g transform={`translate(960 ${700 + 3 * Math.sin(t * 4)}) scale(${1 + 0.06 * Math.sin(t * 6)})`}><Corazon x={0} y={0} s={0.5} /></g>
          <Txt x={960} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>La persona</Txt>
          <Letrero x={960} y={470} texto={movil ? 'Ganancias' : 'Ganancias: personales'} fondo={ROSA} id={ID} tam={22} />
        </g>
        {particulas}
        {/* el libro */}
        {t >= m('miller') && <g opacity={e1(t, m('miller'))} transform={`translate(600 ${300 + (1 - e1(t, m('miller'))) * 14})`}>
          <rect x={-70} y={-82} width={140} height={170} rx={10} fill="#1e3a5f" style={sombra(0.3, 4, 10)} />
          <rect x={-70} y={-82} width={16} height={170} rx={6} fill="#0f2740" />
          <rect x={-44} y={-58} width={100} height={6} rx={3} fill={AMBAR} />
          <Txt x={6} y={-20} textAnchor="middle" fontSize={17} fill="#fff">The New</Txt>
          <Txt x={6} y={2} textAnchor="middle" fontSize={17} fill="#fff">Strategic</Txt>
          <Txt x={6} y={24} textAnchor="middle" fontSize={17} fill="#fff">Selling</Txt>
          <rect x={-44} y={52} width={100} height={6} rx={3} fill={AMBAR} />
          <Txt x={0} y={124} textAnchor="middle" fontSize={22} fill={c.texto}>Miller y Heiman</Txt>
        </g>}
        {/* el prisma: un mismo resultado se abre en tres ganancias */}
        {abre > 0.01 && <g opacity={abre}>
          <path d={`M ${PRX - 40} ${PRY + 40} L ${PRX} ${PRY - 40} L ${PRX + 40} ${PRY + 40} Z`} fill="#cfe8ff" opacity={0.85} style={sombra(0.2, 2, 8)} />
          {[0, 1, 2].map((k) => {
            const yb = 400 + k * 150, col = [ROSA, NARANJA, VIOLETA][k];
            const u = sm(t, m('mismo') + 0.4 + 0.3 * k, m('mismo') + 1.4 + 0.3 * k);
            return <g key={k}>
              <path d={`M ${PRX + 20} ${PRY} L ${lerp(PRX + 20, 900, u)} ${lerp(PRY, yb + 30, u)}`} stroke={col} strokeWidth={10} strokeLinecap="round" opacity={0.75} />
              <g opacity={u}><Persona id={ID} x={960} y={yb + 90} s={0.55} cuerpo={col} /><g transform={`translate(1035 ${yb + 30}) scale(${1 + 0.07 * Math.sin(t * 5 + k)})`}><Corazon x={0} y={0} s={0.5} color={col} /></g>{ICONOS_G[k](1100, yb + 30, 1)}</g>
            </g>;
          })}
        </g>}
      </Toma>

      {/* personas de las tomas 2 y 3 */}
      {X.map((x, k) => {
        const tE = t2 + 0.02;
        const op = t < t3 ? e1(t, m(COLS[k].a)) : 1;
        return t >= tE && <g key={k} opacity={op}>
          <Persona id={ID} x={x} y={SUELO} s={0.78} corbata={k === 0} cuerpo={colores[k]} />
          <Txt x={x} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>{nombres[k]}</Txt>
          {/* corazón en el pecho y la segunda capa */}
          {t >= m('capa') && <g transform={`translate(${x} 735)`}>
            {[0, 1].map((r) => <circle key={r} r={(22 + r * 14) * (0.9 + 0.1 * Math.sin(t * 3 + r))} fill="none" stroke={ROSA} strokeWidth={3} opacity={0.5 * sm(t, m('capa') + 0.3 * r, m('capa') + 0.3 * r + 0.8)} />)}
          </g>}
          {t >= t3 && <g transform={`translate(${x} 735) scale(${1 + 0.06 * Math.sin(t * 5 + k)})`} opacity={e1(t, t3)}><Corazon x={0} y={0} s={0.3} color={unicas ? [ROSA, NARANJA, VIOLETA][k] : ROSA} /></g>}
        </g>;
      })}

      {/* toma 2: resultado y ganancia por perfil */}
      <Toma t={t} a={t2} b={t3} cy={420} zi={1.03} zo={0.97}>
        {COLS.map((col, k) => {
          const x = X[k], op = e1(t, m(col.a));
          return t >= m(col.a) && <g key={col.a}>
            {tarjeta(170, 220, x, 'Resultado', <Edificio x={x - 118} y={170 + 44} w={18} h={28} color={AZUL_M} />, activa === k, op,
              <>{dibujoRes(k, x, 248)}{items(col.res, x, 336)}</>)}
            {t >= m(col.gan[0][0]) && tarjeta(410, 220, x, 'Ganancia', <Corazon x={x - 110} y={410 + 28} s={0.3} />, activa === k, e1(t, m(col.gan[0][0])),
              <>{dibujoGan(k, x, 488)}{items(col.gan, x, 576)}</>)}
          </g>;
        })}
      </Toma>

      {/* toma 3: posturas, motivos y cierre */}
      <Toma t={t} a={t3} b={fin + 1} cy={470} zi={1.03}>
        {t >= m('tres') && t < tPost + 0.4 && <g opacity={e1(t, m('tres')) * (1 - sm(t, tPost, tPost + 0.4))}>
          <path d={`M ${X[0] - 60} 600 Q ${X[0] - 60} 570 ${X[0]} 570 L ${X[2]} 570 Q ${X[2] + 60} 570 ${X[2] + 60} 600`} stroke={c.tenue} strokeWidth={5} fill="none" strokeLinecap="round" />
          <Letrero x={600} y={520} texto="3 roles de compra" fondo={`url(#${ID}-marca)`} id={ID} tam={24} />
        </g>}
        {centro > 0.01 && <g opacity={centro}>
          <Txt x={480} y={400} textAnchor="middle" fontSize={24} fill={VERDE}>Coach</Txt>
          <Txt x={720} y={400} textAnchor="middle" fontSize={24} fill={ROJO_M}>Detractor</Txt>
          <Letrero x={600} y={220} texto={movil ? 'Una postura' : 'No es un cargo: es una postura'} id={ID} tam={24} />
        </g>}
        <InsCoach x={xc} y={yc} s={1 + 0.7 * centro} op={opCoachIns} c={c} />
        <InsDetractor x={xd} y={yd} s={1 + 0.7 * centro} op={opDetIns} c={c} />

        {/* coach: motivos sobre el usuario */}
        {t >= tCoach && t < tRep + 0.6 && <g opacity={coachMot * (1 - sm(t, tRep, tRep + 0.6))}>
          <g transform={`translate(${X[1]} 640)`} opacity={e1(t, tCoach)}><circle r={58 + 4 * Math.sin(t * 4)} fill={VERDE} opacity={0.08} /></g>
          {motivo(X[1], 200, 'area', 'Le sirve a su área', <Edificio x={0} y={18} w={26} h={36} color={AZUL_M} />)}
          {motivo(X[1], 290, 'meta', 'Suma a su meta', <Diana x={0} y={0} s={0.7} flecha={sm(t, m('meta') + 0.2, m('meta') + 0.9)} />)}
          {motivo(X[1], 380, 'cierres', 'Que tú cierres', <Visto x={0} y={0} r={20} />)}
          {motivo(X[1], 470, 'reconocimiento', 'Reconocimiento', <Estrella x={0} y={0} t={t} s={0.7} />)}
        </g>}

        {/* detractor: motivos sobre el técnico; frena la propuesta */}
        {t >= tDet && t < tRep + 0.6 && <g opacity={1 - sm(t, tRep, tRep + 0.6)}>
          <g transform={`translate(${X[2]} 640)`} opacity={e1(t, tDet)}><circle r={58 + 4 * Math.sin(t * 6)} fill={ROJO_M} opacity={0.1} /></g>
          {t >= m('avance') - 0.6 && <g>
            <Propuesta x={xProp} y={560} s={0.7} op={e1(t, m('avance') - 0.6)} />
            {t >= m('avance') + 0.9 && <Cruz x={xProp + 26} y={510} r={16} op={e1(t, m('avance') + 0.9)} />}
          </g>}
          {motivo(X[2], 200, 'control', movil ? 'Control' : 'No perder control', <Candado x={0} y={-4} s={0.75} />)}
          {motivo(X[2], 290, 'forma', movil ? 'Lo de siempre' : 'No cambiar su forma', <Ciclo x={0} y={2} t={t} s={0.8} />)}
          {motivo(X[2], 380, 'otra', movil ? 'Otra propuesta' : 'Coach de otra', <Propuesta x={0} y={2} s={0.5} sello={VIOLETA} />)}
        </g>}

        {/* cierre: los resultados se repiten, las ganancias son únicas */}
        {t >= tRep && X.map((x, k) => <g key={k}>
          <g opacity={e1(t, tRep + 0.3 + 0.2 * k)}>
            <rect x={x - 110} y={520} width={220} height={60} rx={30} fill={c.panel2} style={sombra(c.sombra, 2, 6)} />
            <Edificio x={x - 70} y={566} w={22} h={32} color={GRIS} />
            <Txt x={x + 14} y={558} textAnchor="middle" fontSize={22} fill={c.tenue}>Resultado</Txt>
          </g>
          {unicas && <g opacity={e1(t, m('unicas') + 0.2 * k)} transform={`translate(${x} ${360 + 6 * Math.sin(t * 3 + k)})`}>
            <circle r={78} fill={[ROSA, NARANJA, VIOLETA][k]} opacity={0.14} />
            <g transform={`scale(${1 + 0.05 * Math.sin(t * 5 + k)})`}><Corazon x={0} y={0} s={1.25} color={[ROSA, NARANJA, VIOLETA][k]} /></g>
            {ICONOS_G[k](0, -96, 1)}
          </g>}
        </g>)}
        {unicas && <Letrero x={600} y={190} texto={movil ? 'Ganancias únicas' : 'Las ganancias son únicas'} fondo={`url(#${ID}-marca)`} id={ID} op={e1(t, m('unicas'))} tam={26} />}
      </Toma>
    </Lienzo>
  );
};
