import React from 'react';
import { useEscena as useEscenaEQ } from '../../equipos/escenas/kitEQ';
import { NARANJA, ROSA, AZUL_M, VERDE, GRIS, tono, sombra, Txt } from '../../ce/escenas/kitCE';
import { PAGINAS } from '../paginas';

/* Kit de «Productividad inteligente»: reexporta el kit de «Correo en frío» (personas, sobres, calendario, reloj,
   letreros, tomas…) y suma los objetos de la clase: el sapo, la ficha de tarea, el tablero de tres columnas,
   el temporizador y la balanza. Sólidos rellenos, tres tonos, sin contornos. */

export * from '../../ce/escenas/kitCE';

type C = ReturnType<typeof tono>;

/* Armazón de la escena de una página: los nombres de las marcas salen de las anclas de la página. */
export function useEscenaPR(id: string, marcas: number[], estatico = false) {
  const nombres = React.useMemo(() => Object.keys(PAGINAS[id]?.anclas ?? {}), [id]);
  const r = useEscenaEQ(nombres, marcas, estatico);
  return { ...r, m: (n: string) => r.M(n) };
}

export const SAPO = '#4caf50', SAPO_C = '#7ccf6a', SAPO_O = '#2e7d32';

/** Sapo sentado; (x, y) es el apoyo. `boca` abre la boca (0 a 1); `t` lo hace respirar y parpadear. */
export const Sapo: React.FC<{ x: number; y: number; s?: number; t?: number; boca?: number; op?: number; triste?: boolean }> = ({ x, y, s = 1, t = 0, boca = 0, op = 1, triste }) => {
  const resp = 1 + 0.03 * Math.sin(t * 3);
  const ojo = (t * 0.7) % 4 < 0.12 ? 0.15 : 1;
  if (op < 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={2} rx={78} ry={11} fill="#000" opacity={0.18} />
      {/* patas traseras */}
      <ellipse cx={-56} cy={-14} rx={30} ry={16} fill={SAPO_O} />
      <ellipse cx={56} cy={-14} rx={30} ry={16} fill={SAPO_O} />
      {/* cuerpo y guata */}
      <g transform={`translate(0 -52) scale(1 ${resp}) translate(0 52)`}>
        <ellipse cx={0} cy={-52} rx={66} ry={52} fill={SAPO} />
        <ellipse cx={0} cy={-34} rx={44} ry={30} fill={SAPO_C} />
        <ellipse cx={-20} cy={-84} rx={22} ry={8} fill="#fff" opacity={0.18} />
      </g>
      {/* patas delanteras */}
      <path d="M -34 -8 q -6 -22 4 -30 q 8 6 6 30 Z" fill={SAPO_O} />
      <path d="M 34 -8 q 6 -22 -4 -30 q -8 6 -6 30 Z" fill={SAPO_O} />
      {/* ojos saltones */}
      {[-30, 30].map((ox) => (
        <g key={ox}>
          <circle cx={ox} cy={-102} r={20} fill={SAPO} />
          <circle cx={ox} cy={-104} r={13} fill="#fff" />
          <ellipse cx={ox + 2} cy={-104} rx={6} ry={6 * ojo} fill="#1f2937" />
        </g>
      ))}
      {/* boca */}
      {boca > 0.05
        ? <ellipse cx={0} cy={-62} rx={34} ry={14 * boca} fill="#7f1d1d" />
        : <path d={triste ? 'M -28 -58 q 28 -14 56 0' : 'M -30 -66 q 30 18 60 0'} stroke={SAPO_O} strokeWidth={5} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** Ficha de tarea de un tablero: (x, y) esquina superior izquierda. `etiqueta` es la franja de color; `avance` (0 a 1)
 *  llena la barra inferior; `listo` pone el visto bueno. */
export const Ficha: React.FC<{ x: number; y: number; w?: number; h?: number; texto: string; c: C; color?: string; avance?: number; listo?: boolean; op?: number; tam?: number; rot?: number; gris?: boolean }> = ({ x, y, w = 260, h = 84, texto, c, color = NARANJA, avance, listo, op = 1, tam = 22, rot = 0, gris }) => {
  if (op < 0.01) return null;
  return (
    <g opacity={op} transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})`}>
      <rect width={w} height={h} rx={14} fill={c.panel} style={sombra(c.sombra, 3, 10)} />
      <rect width={10} height={h} rx={5} fill={gris ? GRIS : color} />
      <Txt f="a" x={26} y={avance !== undefined ? h / 2 - 2 : h / 2 + 8} fontSize={tam} fill={gris ? c.tenue : c.texto} peso={600}>{texto}</Txt>
      {avance !== undefined && (
        <g>
          <rect x={26} y={h - 24} width={w - 52} height={8} rx={4} fill={c.panel2} />
          <rect x={26} y={h - 24} width={(w - 52) * Math.max(0, Math.min(1, avance))} height={8} rx={4} fill={color} />
        </g>
      )}
      {listo && <g transform={`translate(${w - 26} 22)`}><circle r={14} fill={VERDE} /><path d="M -6 0 l 4 5 l 8 -9" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

/** Tablero de tres columnas (Por hacer, En curso, Listo); (x, y) esquina superior izquierda. */
export const Tablero: React.FC<{ x: number; y: number; w: number; h: number; c: C; op?: number; columnas?: string[] }> = ({ x, y, w, h, c, op = 1, columnas = ['Por hacer', 'En curso', 'Listo'] }) => {
  if (op < 0.01) return null;
  const cw = (w - 24 * (columnas.length - 1)) / columnas.length;
  return (
    <g opacity={op}>
      {columnas.map((nombre, k) => (
        <g key={nombre} transform={`translate(${x + k * (cw + 24)} ${y})`}>
          <rect width={cw} height={h} rx={18} fill={c.panel2} />
          <Txt f="a" x={20} y={38} fontSize={22} fill={c.tenue} peso={700}>{nombre}</Txt>
        </g>
      ))}
    </g>
  );
};

/** Centro x de la columna k de un Tablero. */
export const colX = (x: number, w: number, k: number, n = 3) => { const cw = (w - 24 * (n - 1)) / n; return x + k * (cw + 24); };

/** Temporizador redondo: `u` (0 a 1) es la fracción consumida; `rotulo` va al centro. */
export const Temporizador: React.FC<{ x: number; y: number; r?: number; u: number; rotulo?: string; color?: string; c: C; op?: number; tam?: number }> = ({ x, y, r = 70, u, rotulo, color = NARANJA, c, op = 1, tam = 30 }) => {
  if (op < 0.01) return null;
  const a = Math.max(0.0001, Math.min(0.9999, u)) * Math.PI * 2;
  const px = x + r * Math.sin(a), py = y - r * Math.cos(a);
  return (
    <g opacity={op}>
      <rect x={x - 14} y={y - r - 26} width={28} height={16} rx={4} fill={GRIS} />
      <circle cx={x} cy={y} r={r + 10} fill={c.panel} style={sombra(c.sombra, 3, 10)} />
      <circle cx={x} cy={y} r={r} fill={c.panel2} />
      <path d={`M ${x} ${y} L ${x} ${y - r} A ${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${px} ${py} Z`} fill={color} opacity={0.85} />
      <circle cx={x} cy={y} r={r * 0.55} fill={c.panel} />
      {rotulo && <Txt f="a" x={x} y={y + tam * 0.36} textAnchor="middle" fontSize={tam} fill={c.texto} peso={700}>{rotulo}</Txt>}
    </g>
  );
};

/** Balanza de dos platos; `inc` (-1 a 1) inclina el brazo hacia el plato derecho (positivo). Los hijos van fuera. */
export const Balanza: React.FC<{ x: number; y: number; largo?: number; inc: number; c: C; op?: number; colorI?: string; colorD?: string }> = ({ x, y, largo = 520, inc, c, op = 1, colorI = AZUL_M, colorD = ROSA }) => {
  if (op < 0.01) return null;
  const ang = inc * 14, rad = (ang * Math.PI) / 180, l = largo / 2;
  const xi = x - l * Math.cos(rad), yi = y - l * Math.sin(rad), xd = x + l * Math.cos(rad), yd = y + l * Math.sin(rad);
  const plato = (px: number, py: number, col: string) => (
    <g>
      <line x1={px} y1={py} x2={px - 60} y2={py + 90} stroke={GRIS} strokeWidth={3} /><line x1={px} y1={py} x2={px + 60} y2={py + 90} stroke={GRIS} strokeWidth={3} />
      <path d={`M ${px - 90} ${py + 90} h 180 q -10 26 -90 26 q -80 0 -90 -26 Z`} fill={col} />
    </g>
  );
  return (
    <g opacity={op}>
      <rect x={x - 12} y={y} width={24} height={300} rx={8} fill={GRIS} />
      <path d={`M ${x - 90} ${y + 310} h 180 l -20 -22 h -140 Z`} fill={GRIS} />
      <line x1={xi} y1={yi} x2={xd} y2={yd} stroke={c.texto} strokeWidth={10} strokeLinecap="round" />
      <circle cx={x} cy={y} r={16} fill={NARANJA} />
      {plato(xi, yi, colorI)}{plato(xd, yd, colorD)}
    </g>
  );
};

/** Posición del centro de cada plato de una Balanza (para apoyar objetos encima). */
export const platos = (x: number, y: number, largo: number, inc: number) => {
  const rad = (inc * 14 * Math.PI) / 180, l = largo / 2;
  return { i: [x - l * Math.cos(rad), y - l * Math.sin(rad) + 90] as [number, number], d: [x + l * Math.cos(rad), y + l * Math.sin(rad) + 90] as [number, number] };
};

export { NARANJA, ROSA, AZUL_M, VERDE, GRIS };
