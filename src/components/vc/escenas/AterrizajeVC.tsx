import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Moneda3D, Visto, Cruz, Contrato, Escalon, Calendario, Reloj, Cifra, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitVC';
import type { PropsCE } from './kitVC';

/**
 * Aterrizaje y expansión con la Oferta Troya.
 * 1 · La espera que nadie financia: la caja del negocio se vacía mientras se negocia el proyecto grande, cae a rojo
 *     y entra el crédito.
 * 2 · La Oferta Troya: un caballo pequeño cruza el segmento puente hacia la fortaleza del cliente.
 * 3 · Tres propósitos como escalones que el caballo sube: validación, posicionamiento (no la fila barata del Excel)
 *     y expansión como punta de lanza.
 * 4 · La caldera: una entrada de 3 a 8 millones abre un contrato anual de 50 millones o más.
 * 5 · Quién decide: la puerta chica (OPEX, 1 o 2 personas) y la grande (CAPEX, comité); validado, te sientas en la mesa
 *     y las entradas cortas financian la espera.
 * 6 · El error: meter el caballo gigante por la puerta grande el primer día.
 */

const ID = 'vc12', P = 'vc-aterrizaje';
const MADERA = '#c98a52', MADERA_C = '#e0a768', MADERA_O = '#9a6337', MADERA_OO = '#7c4d28', SOGA = '#ecc08a', HIERRO = '#3f4652';

/* Punto y ángulo de una curva cúbica (para repartir la crin a lo largo del cuello). */
const bez = (p: number[][], u: number) => {
  const v = 1 - u;
  const x = v * v * v * p[0][0] + 3 * v * v * u * p[1][0] + 3 * v * u * u * p[2][0] + u * u * u * p[3][0];
  const y = v * v * v * p[0][1] + 3 * v * v * u * p[1][1] + 3 * v * u * u * p[2][1] + u * u * u * p[3][1];
  const dx = 3 * v * v * (p[1][0] - p[0][0]) + 6 * v * u * (p[2][0] - p[1][0]) + 3 * u * u * (p[3][0] - p[2][0]);
  const dy = 3 * v * v * (p[1][1] - p[0][1]) + 6 * v * u * (p[2][1] - p[1][1]) + 3 * u * u * (p[3][1] - p[2][1]);
  return { x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
};
const CRESTA = [[114, 74], [112, 44], [126, 22], [146, 14]];

/**
 * Caballo de Troya de madera (estilo de la referencia del usuario): cuello y cabeza grandes con el hocico hacia
 * abajo, crin oscura, cuerpo de tablones con remaches, asiento con dos herrajes, soga del hocico al lomo,
 * patas gruesas con amarras de soga, cola curva y tarima con dos ruedas.
 * Se dibuja en coordenadas de la referencia (200 × 222) y se lleva a (x, y) = apoyo de las ruedas.
 */
const Caballo: React.FC<{ x: number; y: number; s?: number; op?: number; giro?: number }> = ({ x, y, s = 1, op = 1, giro = 0 }) => {
  const W = '#c9773a', WC = '#e09452', WO = '#a35d27', WOO = '#7a4119', CU = '#e7a868', FE = '#3c4250';
  return (
    <g transform={`translate(${x} ${y}) scale(${s * 1.55}) translate(-100 -222)`} opacity={op}>
      <ellipse cx={100} cy={222} rx={80} ry={6} fill="#000" opacity={0.22} />
      {/* patas del lado lejano */}
      <path d="M 64 140 L 78 140 L 79 196 L 65 196 Z" fill={WO} />
      <path d="M 148 140 L 162 140 L 160 196 L 147 196 Z" fill={WO} />
      {/* cola */}
      <path d="M 40 106 Q 12 110 10 148 Q 9 166 19 172 Q 22 150 27 136 Q 33 121 44 119 Z" fill={W} />
      <path d="M 36 112 Q 20 120 17 150" stroke={WO} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* tarima y ruedas */}
      <rect x={26} y={194} width={148} height={15} rx={4} fill={W} />
      <rect x={26} y={194} width={148} height={4.5} rx={2.2} fill={WC} />
      {[38, 100, 162].map((bx) => <circle key={bx} cx={bx} cy={202} r={1.8} fill={WOO} />)}
      {[52, 148].map((cx) => (
        <g key={cx} transform={`translate(${cx} 211) rotate(${giro})`}>
          <circle r={11} fill="#2f3640" /><circle r={4.2} fill="#9aa3b2" /><rect x={-0.9} y={-8} width={1.8} height={16} fill="#5b6472" />
        </g>
      ))}
      {/* patas cercanas con amarras de soga */}
      {[[40, 60, 62, 44], [122, 144, 140, 124]].map(([a, b, c, d]) => (
        <g key={a}>
          <path d={`M ${a} 138 L ${b} 138 L ${c} 194 L ${d} 194 Z`} fill={W} />
          <path d={`M ${a} 138 L ${a + 5} 138 L ${d + 5} 194 L ${d} 194 Z`} fill={WC} opacity={0.6} />
          {[158, 166].map((ry) => <rect key={ry} x={Math.min(a, d) - 2} y={ry} width={Math.max(b, c) - Math.min(a, d) + 3} height={5} rx={2.5} fill={CU} />)}
        </g>
      ))}
      {/* cuerpo de tablones */}
      <rect x={34} y={94} width={132} height={48} rx={10} fill={W} />
      <rect x={38} y={96} width={124} height={6} rx={3} fill={WC} opacity={0.8} />
      <rect x={82} y={100} width={36} height={42} fill={WO} opacity={0.45} />
      {[112, 127].map((ly) => <line key={ly} x1={36} y1={ly} x2={164} y2={ly} stroke={WOO} strokeWidth={1.4} opacity={0.8} />)}
      {[82, 118].map((lx) => <line key={lx} x1={lx} y1={100} x2={lx} y2={142} stroke={WOO} strokeWidth={1.4} opacity={0.8} />)}
      {[[41, 104], [41, 134], [75, 104], [75, 134], [125, 104], [125, 134], [159, 104], [159, 134]].map(([rx, ry]) => <circle key={`${rx}${ry}`} cx={rx} cy={ry} r={1.8} fill={WOO} />)}
      {/* asiento con herrajes */}
      <rect x={52} y={84} width={48} height={8} rx={2} fill={WC} />
      {[58, 84].map((hx) => <rect key={hx} x={hx} y={89} width={8} height={11} rx={1} fill={FE} />)}
      {/* cuello */}
      <path d="M 110 102 Q 108 62 124 36 Q 136 18 156 14 L 170 28 Q 156 50 154 102 Z" fill={W} />
      <path d="M 154 102 Q 156 50 170 28 L 164 24 Q 150 48 146 102 Z" fill={WO} opacity={0.4} />
      {/* crin oscura */}
      {Array.from({ length: 7 }, (_, k) => {
        const p = bez(CRESTA, 0.06 + k * 0.145);
        return <rect key={k} x={-7} y={-3.5} width={12} height={7} rx={2} fill={k % 2 ? WOO : WO} transform={`translate(${p.x} ${p.y}) rotate(${p.ang - 90}) translate(5 0)`} />;
      })}
      {/* cabeza con hocico hacia abajo */}
      <path d="M 134 22 Q 152 4 174 14 Q 192 28 194 58 Q 196 74 185 76 Q 174 78 170 64 Q 166 48 150 40 Z" fill={W} />
      <path d="M 170 64 Q 174 78 185 76 Q 196 74 194 60 Q 188 70 178 66 Z" fill={WO} />
      <path d="M 150 16 L 157 1 L 164 16 Z" fill={W} />
      <circle cx={170} cy={32} r={2.3} fill="#2b1a10" />
      {/* soga del hocico al lomo */}
      <path d="M 160 40 Q 170 48 180 56" stroke={CU} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d="M 178 60 Q 146 128 58 98" stroke={CU} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* Patrón de piedras para los muros (juntas suaves). */
const Piedras: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <pattern id={`${id}-piedra`} width={96} height={48} patternUnits="userSpaceOnUse">
      <path d="M 0 0.5 H 96 M 0 24 H 96 M 34 0 V 24 M 82 24 V 48" stroke="#000" strokeWidth={2} opacity={0.16} fill="none" />
      <rect x={4} y={4} width={26} height={6} rx={3} fill="#fff" opacity={0.06} />
      <rect x={40} y={28} width={34} height={6} rx={3} fill="#fff" opacity={0.06} />
    </pattern>
  </defs>
);

/** Muro de piedra con almenas; (x, y) es la esquina superior izquierda del paño (las almenas suben 36). */
const Muro: React.FC<{ x: number; y: number; w: number; h: number; color: string; sombra: string }> = ({ x, y, w, h, color, sombra: so }) => {
  const n = Math.max(2, Math.round(w / 74)), paso = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, k) => <rect key={k} x={x + k * paso + paso * 0.18} y={y - 36} width={paso * 0.64} height={40} rx={3} fill={color} />)}
      <rect x={x} y={y} width={w} height={h} fill={color} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${ID}-piedra)`} />
      <rect x={x - 6} y={y} width={w + 12} height={14} rx={3} fill={so} />
      <rect x={x} y={y + h - 16} width={w} height={16} fill={so} opacity={0.6} />
    </g>
  );
};

/** Torre: más alta que el muro, con almenas, ventana en saetera y bandera opcional. (x, y) arriba a la izquierda. */
const Torre: React.FC<{ x: number; y: number; w: number; h: number; color: string; sombra: string; t: number; bandera?: boolean }> = ({ x, y, w, h, color, sombra: so, t, bandera }) => (
  <g>
    {bandera && (
      <g>
        <rect x={x + w / 2 - 2} y={y - 110} width={4} height={76} fill={so} />
        <path d={`M ${x + w / 2 + 2} ${y - 108} q 26 ${-6 + 4 * Math.sin(t * 3)} 52 0 q -26 ${8 + 4 * Math.sin(t * 3 + 1)} -52 22 Z`} fill={ROSA} />
      </g>
    )}
    {[0, 1, 2].map((k) => <rect key={k} x={x + 4 + (k * (w - 8)) / 2.5} y={y - 34} width={(w - 8) / 4} height={38} rx={3} fill={color} />)}
    <rect x={x} y={y} width={w} height={h} fill={color} />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${ID}-piedra)`} />
    <rect x={x + w * 0.62} y={y} width={w * 0.38} height={h} fill="#000" opacity={0.12} />
    <rect x={x - 6} y={y} width={w + 12} height={14} rx={3} fill={so} />
    <rect x={x + w / 2 - 7} y={y + 50} width={14} height={40} rx={7} fill="#1f2937" />
  </g>
);

/**
 * Portón en arco con dovelas y dos hojas de madera con bandas de hierro. (x, yb) es la base izquierda;
 * abierta = 0 cerrado, 1 abierto (las hojas se pliegan a los costados y se ve el interior).
 */
const Porton: React.FC<{ id: string; x: number; yb: number; w: number; h: number; abierta?: number; interior?: string; children?: React.ReactNode }> = ({ id, x, yb, w, h, abierta = 0, interior = '#1f2937', children }) => {
  const r = w / 2, arco = `M ${x} ${yb} V ${yb - h + r} A ${r} ${r} 0 0 1 ${x + w} ${yb - h + r} V ${yb} Z`;
  const hoja = (w / 2) * (1 - 0.82 * abierta);
  const nt = Math.max(1, Math.round(hoja / 22));
  const bandas = [0.22, 0.62].map((fr) => yb - h * fr);
  const marco = `M ${x - 10} ${yb} V ${yb - h + r} A ${r + 10} ${r + 10} 0 0 1 ${x + w + 10} ${yb - h + r} V ${yb}`;
  return (
    <g>
      <path d={arco} fill={interior} />
      {children}
      <clipPath id={id}><path d={arco} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {[[x, 1], [x + w - hoja, -1]].map(([hx, lado]) => (
          <g key={hx}>
            <rect x={hx} y={yb - h} width={hoja} height={h} fill={MADERA_O} />
            {Array.from({ length: nt }, (_, k) => <line key={k} x1={hx + ((k + 1) * hoja) / (nt + 1)} y1={yb - h} x2={hx + ((k + 1) * hoja) / (nt + 1)} y2={yb} stroke={MADERA_OO} strokeWidth={2} />)}
            {bandas.map((by) => <g key={by}><rect x={hx} y={by - 6} width={hoja} height={12} fill={HIERRO} />{hoja > 20 && <circle cx={hx + (lado > 0 ? hoja - 9 : 9)} cy={by} r={3} fill="#9aa3b2" />}</g>)}
          </g>
        ))}
      </g>
      <path d={marco} stroke="#fff" strokeOpacity={0.16} strokeWidth={14} fill="none" />
      <path d={marco} stroke="#000" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="10 18" fill="none" />
    </g>
  );
};

/* Altura del tablero del puente (la misma curva que sigue el caballo). */
const tablero = (x: number) => 690 - (x > 300 && x < 740 ? 60 * Math.sin((Math.PI * (x - 300)) / 440) : 0);

/** Puente de madera en arco entre dos estribos de piedra, con barandas de soga y agua que corre abajo. */
const Puente: React.FC<{ t: number; isDark: boolean }> = ({ t, isDark }) => {
  const xs = Array.from({ length: 23 }, (_, k) => 296 + (k * 448) / 22);
  const linea = (dy: number) => xs.map((x, k) => `${k ? 'L' : 'M'} ${x} ${tablero(x) + dy}`).join(' ');
  const bajo = (x: number) => tablero(x) + 34 + 20 * Math.sin((Math.PI * (x - 296)) / 448);
  const piedra = isDark ? '#64748b' : '#94a3b8';
  return (
    <g>
      {/* agua */}
      <rect x={300} y={744} width={440} height={30} rx={8} fill={AZUL_M} opacity={0.32} />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${320 + ((t * 40 + k * 140) % 380)} ${754 + 6 * k} q 10 -6 20 0 q 10 6 20 0`} stroke="#fff" strokeOpacity={0.5} strokeWidth={3} fill="none" />)}
      {/* arco inferior y tirantes */}
      <path d={xs.map((x, k) => `${k ? 'L' : 'M'} ${x} ${bajo(x)}`).join(' ')} stroke={MADERA_OO} strokeWidth={10} fill="none" strokeLinecap="round" />
      {xs.filter((_, k) => k % 3 === 1).map((x) => <line key={x} x1={x} y1={tablero(x) + 10} x2={x} y2={bajo(x)} stroke={MADERA_O} strokeWidth={5} />)}
      {/* tablero con tablones */}
      <path d={`${linea(0)} ${xs.slice().reverse().map((x) => `L ${x} ${tablero(x) + 14}`).join(' ')} Z`} fill={MADERA} />
      {xs.map((x) => <line key={x} x1={x} y1={tablero(x)} x2={x} y2={tablero(x) + 14} stroke={MADERA_OO} strokeWidth={2} />)}
      <path d={linea(0)} stroke={MADERA_C} strokeWidth={3} fill="none" />
      {/* barandas: postes y soga */}
      {xs.filter((_, k) => k % 4 === 1).map((x) => <rect key={x} x={x - 4} y={tablero(x) - 42} width={8} height={44} rx={3} fill={MADERA_O} />)}
      <path d={linea(-38)} stroke={SOGA} strokeWidth={4} fill="none" />
      <path d={linea(-20)} stroke={SOGA} strokeWidth={3} fill="none" opacity={0.8} />
      {/* estribos de piedra */}
      {[[268, 300], [740, 772]].map(([x0, x1]) => (
        <g key={x0}><rect x={x0} y={684} width={x1 - x0} height={92} rx={6} fill={piedra} /><rect x={x0} y={684} width={x1 - x0} height={92} rx={6} fill={`url(#${ID}-piedra)`} /></g>
      ))}
    </g>
  );
};

/** Estanque de caja: v = 1 lleno, 0 en cero, negativo bajo la línea de cero (en rojo). */
const Caja: React.FC<{ x: number; y: number; w: number; h: number; v: number; c: ReturnType<typeof tono>; t: number; op?: number }> = ({ x, y, w, h, v, c, t, op = 1 }) => {
  const cero = y + h * 0.78; // la línea de $0 queda abajo: bajo ella, la caja en rojo
  const nivel = cero - v * (h * 0.74);
  const ola = (k: number) => 4 * Math.sin(t * 2.4 + k);
  const color = v >= 0.02 ? VERDE : '#e5484d';
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={c.panel2} stroke={c.apagado} strokeWidth={4} />
      <clipPath id={`${ID}-caja`}><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={16} /></clipPath>
      <g clipPath={`url(#${ID}-caja)`}>
        <path d={`M ${x} ${nivel + ola(0)} Q ${x + w / 4} ${nivel - 8 + ola(1)} ${x + w / 2} ${nivel + ola(2)} T ${x + w} ${nivel + ola(3)} V ${y + h} H ${x} Z`} fill={color} opacity={0.85} />
      </g>
      <line x1={x - 10} y1={cero} x2={x + w + 10} y2={cero} stroke={c.texto} strokeWidth={3} strokeDasharray="10 8" />
      <Txt x={x + w + 16} y={cero + 9} fontSize={26} fill={c.tenue}>$0</Txt>
    </g>
  );
};

export const AterrizajeVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('entrada'), 'Estrategia de entrada'], [m('grande'), 'La espera que nadie financia'], [m('troya'), 'La Oferta Troya'],
    [m('propositos'), 'Tres propósitos'], [m('caldera'), 'Un ejemplo: la caldera'], [m('decide'), 'Quién decide'], [m('fracasan'), 'El error'],
  ];
  const muro = isDark ? '#475569' : '#94a3b8', muroO = isDark ? '#334155' : '#64748b';

  // 1 · la caja: cobro del proyecto anterior, se vacía con sueldos y proveedores, cae a rojo; el crédito la sostiene apenas.
  const vCaja = t < m('sueldos') ? 0.85
    : t < m('rojo') ? lerp(0.85, 0.12, sm(t, m('sueldos'), m('rojo')))
      : t < m('credito') ? lerp(0.12, -0.22, sm(t, m('rojo'), m('rojo') + 1.4))
        : lerp(-0.22, -0.02, sm(t, m('credito') + 0.6, m('credito') + 2.4));
  const meses = 3 + 3 * sm(t, m('negocian') + 0.3, m('negocian') + 2.6);

  // 2 · el caballo cruza el puente: aparece en «troya», sube al puente en «puente» y llega a la puerta en «cierre».
  const xc = t < m('puente') ? 170 : t < m('cierre') ? lerp(170, 520, sm(t, m('puente'), m('puente') + 2.4)) : lerp(520, 800, sm(t, m('cierre'), m('cierre') + 2));
  const yc = xc > 740 ? 690 + 50 * sm(xc, 740, 790) : tablero(xc);

  // 3 · escalones: el caballo sube uno por cada propósito.
  const ESC = [{ x: 140, h: 120, k: 'validacion', r: 'Validación' }, { x: 470, h: 220, k: 'posicion', r: 'Posicionamiento' }, { x: 800, h: 320, k: 'expansion', r: 'Expansión' }];
  const paso = ESC.reduce((n, e, i) => (t >= m(e.k) + 0.4 ? i : n), -1);
  const pos = (i: number) => ({ x: ESC[i].x + 130, y: 740 - ESC[i].h });
  const sub = paso < 0 ? 0 : sm(t, m(ESC[paso].k) + 0.4, m(ESC[paso].k) + 1.8);
  const desde = paso <= 0 ? { x: 80, y: 740 } : pos(paso - 1), hacia = paso < 0 ? { x: 80, y: 740 } : pos(paso);
  const hx = lerp(desde.x, hacia.x, sub), hy = lerp(desde.y, hacia.y, sub) - 50 * Math.sin(Math.PI * sub);

  // 5 · la puerta chica, la grande y el asiento en la mesa.
  const sienta = sm(t, m('mesa'), m('mesa') + 1.6);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Aterrizaje y expansión con la Oferta Troya">
      <Piedras id={ID} />
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la espera que nadie financia */}
      <Toma t={t} a={0} b={m('troya')}>
        <g opacity={e1(t, m('entrada'))}>
          <Txt x={180} y={236} textAnchor="middle" fontSize={30} fill={c.texto}>Tu caja</Txt>
          <Caja x={90} y={260} w={180} h={460} v={vCaja} c={c} t={t} />
        </g>
        {t >= m('grande') && (
          <g opacity={e1(t, m('grande'))}>
            <path d="M 1110 740 L 1150 720 L 1150 260 L 1110 280 Z" fill={muroO} />
            <path d="M 930 280 L 1110 280 L 1150 260 L 970 260 Z" fill={muro} /><path d="M 930 280 L 1110 280 L 1150 260 L 970 260 Z" fill="#fff" opacity={0.3} />
            <rect x={930} y={280} width={180} height={460} fill={muro} />
            {Array.from({ length: 6 }, (_, f) => [0, 1].map((k) => <rect key={`${f}${k}`} x={955 + k * 75} y={680 - f * 70} width={55} height={42} rx={6} fill={isDark ? '#1e293b' : '#e2e8f0'} />))}
            <Txt x={1030} y={782} textAnchor="middle" fontSize={26} fill={c.texto}>Proyecto</Txt>
            <Txt x={1030} y={830} textAnchor="middle" fontSize={26} fill={c.texto}>grande</Txt>
          </g>
        )}
        {t >= m('negocian') && (
          <g opacity={e1(t, m('negocian'))}>
            <Calendario x={600} y={300} s={0.8} marcados={Math.round(2 * meses)} />
            <Cifra x={600} y={420} valor={meses} u={1} suf=" meses" tam={40} color={NARANJA} />
          </g>
        )}
        {t >= m('sueldos') && [0, 1, 2, 3].map((k) => {
          const u = ((t - m('sueldos')) * 0.55 + k * 0.25) % 1;
          return t < m('credito') ? <Moneda3D key={k} x={lerp(230, 140 + 140 * (k % 2), u)} y={lerp(640, 780, u) - 40 * Math.sin(Math.PI * u)} r={16} op={Math.sin(Math.PI * u)} /> : null;
        })}
        {t >= m('sueldos') && (
          <g opacity={e1(t, m('sueldos'))}>
            <Letrero x={150} y={820} texto="Sueldos" fondo={GRIS} id={ID} tam={24} />
            <Letrero x={285} y={820} texto="Proveedores" fondo={GRIS} id={ID} tam={24} ancla="start" />
          </g>
        )}
        {t >= m('pago') && (
          <g opacity={e1(t, m('pago'))}>
            <Reloj x={600} y={560} r={48} t={t} vel={3} />
            <Letrero x={600} y={650} texto="Pago a 90–120 días" fondo={AZUL_M} id={ID} tam={26} />
          </g>
        )}
        {t >= m('rojo') && t < m('credito') && <Letrero x={600} y={740} texto="Caja en rojo" fondo={ROSA} id={ID} op={e1(t, m('rojo'))} tam={26} />}
        {t >= m('credito') && (
          <g>
            <Letrero x={600} y={740} texto="Crédito para aguantar" fondo={GRIS} id={ID} op={e1(t, m('credito'))} tam={26} />
            {[0, 1].map((k) => { const u = sm(t, m('credito') + 0.4 * k, m('credito') + 0.4 * k + 1.4); return u > 0 && u < 1 ? <Moneda3D key={k} x={lerp(520, 200, u)} y={lerp(740, 600, u) - 60 * Math.sin(Math.PI * u)} r={18} /> : null; })}
          </g>
        )}
      </Toma>

      {/* 2 · la Oferta Troya cruza el segmento puente */}
      <Toma t={t} a={m('troya')} b={m('propositos')}>
        <rect x={40} y={690} width={270} height={70} rx={14} fill={isDark ? '#3a3f47' : '#cbd5e1'} />
        {/* fortaleza del cliente: muro, dos torres y portón que se abre cuando llega el caballo */}
        <g>
          <Muro x={800} y={440} w={290} h={300} color={muro} sombra={muroO} />
          <Torre x={770} y={370} w={74} h={370} color={muro} sombra={muroO} t={t} />
          <Torre x={1070} y={370} w={74} h={370} color={muro} sombra={muroO} t={t} bandera />
          <Porton id={`${ID}-p2`} x={862} yb={740} w={110} h={150} abierta={sm(t, m('cierre') + 0.4, m('cierre') + 1.6)} />
          <Txt x={957} y={510} textAnchor="middle" fontSize={28} fill="#fff">Tu cliente</Txt>
        </g>
        {t >= m('puente') && (
          <g opacity={e1(t, m('puente'))}>
            <Puente t={t} isDark={isDark} />
            <Letrero x={525} y={392} texto="Segmento puente" id={ID} tam={26} />
          </g>
        )}
        <Caballo x={xc} y={yc} s={0.58} op={e1(t, m('troya'))} giro={xc * 1.4} />
        <Letrero x={300} y={210} texto="Oferta Troya" id={ID} op={e1(t, m('troya'))} tam={30} />
        {t >= m('servicio') && <Letrero x={300} y={290} texto="Servicio de entrada, bajo riesgo" fondo={AZUL_M} id={ID} op={e1(t, m('servicio'))} tam={24} />}
        {t >= m('presupuesto') && <Letrero x={265} y={812} texto="5 a 50 millones" fondo={VERDE} id={ID} op={e1(t, m('presupuesto'))} tam={26} />}
        {t >= m('cierre') && <Letrero x={760} y={812} texto="Cierre en 30–45 días" fondo={NARANJA} id={ID} op={e1(t, m('cierre'))} tam={26} />}
      </Toma>

      {/* 3 · tres propósitos: escalones */}
      <Toma t={t} a={m('propositos')} b={m('caldera')}>
        {ESC.map((e, i) => t >= m(e.k) && (
          <g key={e.k} opacity={e1(t, m(e.k))}>
            <Escalon x={e.x} y={740} w={260} h={e.h} color={[AZUL_M, VERDE, NARANJA][i]} />
            <Txt x={e.x + 130} y={800} textAnchor="middle" fontSize={28} fill={c.texto}>{e.r}</Txt>
          </g>
        ))}
        {t >= m('validacion') + 1 && <Visto x={270} y={680} r={24} op={e1(t, m('validacion') + 1)} />}
        {t >= m('excel') && (
          <g opacity={e1(t, m('excel'))}>
            <rect x={140} y={250} width={270} height={220} rx={12} fill={c.panel} style={{ filter: 'drop-shadow(0 4px 10px rgba(15,23,42,0.25))' }} />
            <rect x={140} y={250} width={270} height={34} rx={12} fill="#1d6f42" /><rect x={140} y={268} width={270} height={16} fill="#1d6f42" />
            {['$ 12,4 M', '$ 11,9 M', '$ 11,7 M'].map((p, k) => (
              <Txt key={p} x={275} y={330 + k * 55} textAnchor="middle" fontSize={24} fill={c.texto}>{p}</Txt>
            ))}
            <line x1={160} y1={432} x2={390} y2={432} stroke="#e5484d" strokeWidth={5} strokeDasharray={230} strokeDashoffset={230 * (1 - sm(t, m('excel') + 0.6, m('excel') + 1.4))} />
          </g>
        )}
        {t >= m('lanza') && (
          <g opacity={e1(t, m('lanza'))}>
            {/* ícono: solo la punta de lanza, al inicio del rótulo */}
            <g transform="translate(762 212) rotate(40)">
              <path d="M 0 -34 Q 15 -10 9 14 L 0 20 L -9 14 Q -15 -10 0 -34 Z" fill="#cbd5e1" />
              <path d="M 0 -34 Q 15 -10 9 14 L 0 20 Z" fill="#94a3b8" />
              <line x1={0} y1={-28} x2={0} y2={16} stroke="#64748b" strokeWidth={2} />
              <rect x={-7} y={19} width={14} height={11} rx={3} fill={MADERA_O} />
            </g>
            <Letrero x={800} y={210} texto="Punta de lanza" fondo={ROSA} id={ID} tam={26} ancla="start" />
          </g>
        )}
        {t >= m('propositos') && <Caballo x={hx} y={hy} s={0.44} />}
      </Toma>

      {/* 4 · la caldera abre el contrato anual */}
      <Toma t={t} a={m('caldera')} b={m('decide')}>
        <g opacity={e1(t, m('caldera'))}>
          <ellipse cx={300} cy={720} rx={150} ry={14} fill="#000" opacity={0.16} />
          <rect x={170} y={470} width={260} height={210} rx={100} fill={isDark ? '#64748b' : '#94a3b8'} />
          <rect x={170} y={470} width={260} height={50} rx={25} fill="#fff" opacity={0.2} />
          <rect x={200} y={680} width={20} height={40} fill={GRIS} /><rect x={380} y={680} width={20} height={40} fill={GRIS} />
          <circle cx={300} cy={575} r={40} fill={c.panel} /><line x1={300} y1={575} x2={300 + 30 * Math.cos(t * 1.5)} y2={575 - 26 * Math.abs(Math.sin(t * 1.5))} stroke="#e5484d" strokeWidth={5} strokeLinecap="round" />
          <rect x={286} y={420} width={28} height={52} fill={GRIS} />
          <Txt x={300} y={400} textAnchor="middle" fontSize={28} fill={c.texto}>Certificar una caldera</Txt>
          <Letrero x={300} y={790} texto="3 a 8 millones" fondo={VERDE} id={ID} tam={26} />
        </g>
        {t >= m('siete') && <Letrero x={605} y={470} texto="7 a 15 días" fondo={NARANJA} id={ID} op={e1(t, m('siete'))} tam={24} />}
        {t >= m('contrato') && (
          <g opacity={e1(t, m('contrato'))}>
            <path d={`M 470 560 L ${lerp(470, 740, sm(t, m('contrato'), m('contrato') + 1))} 560`} stroke={NARANJA} strokeWidth={8} strokeLinecap="round" />
            <path d="M 740 560 l -26 -16 v 32 Z" fill={NARANJA} opacity={sm(t, m('contrato') + 0.8, m('contrato') + 1.2)} />
            <Contrato x={900} y={560} s={1.2} firma={sm(t, m('contrato') + 1, m('contrato') + 2.4)} titulo="Contrato anual" />
            <Letrero x={900} y={790} texto="50 millones o más" fondo={VERDE} id={ID} tam={26} />
          </g>
        )}
      </Toma>

      {/* 5 · quién decide: la puerta chica y la grande */}
      <Toma t={t} a={m('decide')} b={m('fracasan')}>
        <g opacity={e1(t, m('decide'))}>
          <Muro x={170} y={334} w={960} h={406} color={muro} sombra={muroO} />
        </g>
        {t >= m('opex') && (
          <g opacity={e1(t, m('opex'))}>
            <Porton id={`${ID}-p5a`} x={276} yb={740} w={108} h={150} abierta={1} />
            <Letrero x={330} y={200} texto="OPEX" fondo={AZUL_M} id={ID} tam={26} />
            <Txt x={330} y={272} textAnchor="middle" fontSize={24} fill={c.texto}>gasto operativo</Txt>
          </g>
        )}
        {t >= m('personas') && (
          <g opacity={e1(t, m('personas'))}>
            <Persona id={ID} x={312} y={738} s={0.32} cuerpo={AZUL_M} /><Persona id={ID} x={350} y={738} s={0.32} cuerpo={VERDE} />
            <Txt x={330} y={800} textAnchor="middle" fontSize={26} fill={c.texto}>1 o 2 personas</Txt>
          </g>
        )}
        {t >= m('capex') && (
          <g opacity={e1(t, m('capex'))}>
            <Porton id={`${ID}-p5b`} x={680} yb={740} w={280} h={300} abierta={1} />
            <Letrero x={820} y={200} texto="CAPEX" fondo={NARANJA} id={ID} tam={26} />
            <Txt x={820} y={272} textAnchor="middle" fontSize={24} fill={c.texto}>inversión de capital</Txt>
          </g>
        )}
        {t >= m('comites') && (
          <g opacity={e1(t, m('comites'))}>
            <rect x={700} y={690} width={240} height={14} rx={6} fill={MADERA_O} />
            {[0, 1, 2, 3, 4].map((k) => <Persona key={k} id={ID} x={718 + k * 42} y={688} s={0.3} cuerpo={GRIS} corbata />)}
            <Txt x={820} y={800} textAnchor="middle" fontSize={26} fill={c.texto}>Comités y directorios</Txt>
          </g>
        )}
        {t >= m('mesa') && (
          <g>
            <Persona id={ID} x={lerp(380, 928, sienta)} y={lerp(738, 688, sienta)} s={0.3} cuerpo={NARANJA} />
            <Letrero x={820} y={390} texto="Asiento en la mesa" fondo={NARANJA} id={ID} op={e1(t, m('mesa') + 1)} tam={24} />
          </g>
        )}
        {t >= m('financian') && (
          <g>
            {[0, 1, 2].map((k) => { const u = ((t - m('financian')) * 0.6 + k / 3) % 1; return <Moneda3D key={k} x={330} y={lerp(590, 420, u)} r={16} op={Math.sin(Math.PI * u)} />; })}
            <Letrero x={300} y={390} texto="Financia la espera" fondo={VERDE} id={ID} op={e1(t, m('financian'))} tam={24} />
          </g>
        )}
      </Toma>

      {/* 6 · el error: la expansión el primer día */}
      <Toma t={t} a={m('fracasan')} b={fin + 1}>
        <Muro x={620} y={360} w={500} h={380} color={muro} sombra={muroO} />
        <Torre x={570} y={300} w={90} h={440} color={muro} sombra={muroO} t={t} bandera />
        <Porton id={`${ID}-p6`} x={700} yb={740} w={280} h={300} abierta={0} />
        <Caballo x={lerp(130, 362, sm(t, m('fracasan'), m('fracasan') + 2.2))} y={740} s={1.25} />
        {t >= m('fracasan') + 2 && <Cruz x={840} y={590} r={50} op={e1(t, m('fracasan') + 2)} />}
        {t >= m('primerdia') && (
          <g opacity={e1(t, m('primerdia'))}>
            <Calendario x={200} y={250} s={0.75} marcados={1} />
            <Txt x={200} y={360} textAnchor="middle" fontSize={30} fill={c.texto}>Día 1</Txt>
          </g>
        )}
        <Letrero x={600} y={830} texto="La expansión el primer día" fondo={ROSA} id={ID} op={e1(t, m('fracasan') + 1)} tam={26} />
      </Toma>
    </Lienzo>
  );
};
