import React from 'react';
import { useEscena as useEscenaEQ } from '../../equipos/escenas/kitEQ';
import { NARANJA, ROSA, AZUL_M, VERDE, tono, sombra, Txt, cl } from '../../cp/escenas/kitCP';
import { PAGINAS } from '../paginas';

/* Kit de «Crea tu oferta B2B»: reexporta el armazón y los dibujos de las clases anteriores y suma los objetos
   de los casos (grúa horquilla, caldera, equipo médico, cámara de frío, pieza de rompecabezas, escudo, diana,
   factura). Sólidos rellenos con tres tonos y sombras suaves, sin contornos. */

export * from '../../cp/escenas/kitCP';
export { Nube } from '../../ep/escenas/kitEP';

/* Armazón de la escena de una página: los nombres de las marcas salen de las anclas de la página. */
export function useEscenaCO(id: string, marcas: number[], estatico = false) {
  const nombres = React.useMemo(() => Object.keys(PAGINAS[id]?.anclas ?? {}), [id]);
  const r = useEscenaEQ(nombres, marcas, estatico);
  return { ...r, m: (n: string) => r.M(n), c: tono };
}

/* Grúa horquilla de perfil mirando a la derecha. (x, y) es la base; `alza` (0 a 1) sube la horquilla;
   `detenida` la tiñe de gris con un humo de avería. */
export const Grua: React.FC<{ x: number; y: number; s?: number; alza?: number; op?: number; detenida?: boolean; t?: number; carga?: boolean }> = ({ x, y, s = 1, alza = 0, op = 1, detenida = false, t = 0, carga = true }) => {
  if (op < 0.01) return null;
  const cuerpo = detenida ? '#94a3b8' : '#f59e0b', osc = detenida ? '#64748b' : '#d97706';
  const h = -40 - alza * 110;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={110} ry={10} fill="#000" opacity={0.16} />
      <rect x={60} y={-210} width={12} height={206} rx={4} fill="#475569" />
      <rect x={74} y={-210} width={8} height={206} rx={3} fill="#334155" />
      <rect x={70} y={h - 6} width={80} height={10} rx={4} fill="#334155" />
      {carga && <g><rect x={84} y={h - 66} width={64} height={60} rx={6} fill="#b45309" /><rect x={84} y={h - 66} width={64} height={14} rx={6} fill="#92400e" /></g>}
      <path d="M -90 -20 V -90 Q -90 -104 -76 -104 H 40 Q 56 -104 56 -88 V -20 Z" fill={cuerpo} />
      <path d="M -90 -20 V -60 H 56 V -20 Z" fill={osc} />
      <path d="M -60 -104 V -180 H 40 V -104" stroke="#334155" strokeWidth={8} fill="none" strokeLinejoin="round" />
      <rect x={-66} y={-186} width={112} height={10} rx={5} fill="#334155" />
      <circle cx={-14} cy={-128} r={13} fill="#f7c4a0" /><path d="M -32 -104 Q -32 -118 -14 -118 Q 4 -118 4 -104 Z" fill="#1d4ed8" />
      <rect x={-110} y={-80} width={24} height={60} rx={8} fill={osc} />
      {[-56, 30].map((wx) => <g key={wx} transform={`translate(${wx} -16)`}><circle r={20} fill="#1f2937" /><circle r={8} fill="#cbd5e1" /></g>)}
      {detenida && [0, 1, 2].map((k) => { const u = (t * 0.6 + k / 3) % 1; return <circle key={k} cx={-20 + u * 30} cy={-110 - u * 90} r={10 + u * 16} fill="#94a3b8" opacity={0.5 * (1 - u)} />; })}
    </g>
  );
};

/* Caldera industrial: cilindro horizontal con manómetro. (x, y) es la base; `v` (0 a 1) mueve la aguja. */
export const Caldera: React.FC<{ x: number; y: number; s?: number; v?: number; op?: number; t?: number; color?: string }> = ({ x, y, s = 1, v = 0.8, op = 1, t = 0, color = '#64748b' }) => {
  if (op < 0.01) return null;
  const a = Math.PI * (1 - cl(v));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={170} ry={12} fill="#000" opacity={0.15} />
      {[-110, 110].map((px) => <rect key={px} x={px - 16} y={-50} width={32} height={50} rx={4} fill="#334155" />)}
      <rect x={-160} y={-200} width={320} height={160} rx={80} fill={color} />
      <rect x={-160} y={-200} width={320} height={60} rx={30} fill="#ffffff" opacity={0.18} />
      {[-90, -30, 30, 90].map((rx) => <rect key={rx} x={rx - 3} y={-196} width={6} height={152} fill="#000" opacity={0.12} />)}
      <rect x={-20} y={-260} width={40} height={64} rx={6} fill="#475569" />
      {[0, 1, 2].map((k) => { const u = (t * 0.5 + k / 3) % 1; return <circle key={k} cx={-4 + 10 * Math.sin(u * 6)} cy={-266 - u * 70} r={10 + u * 14} fill="#e2e8f0" opacity={0.55 * (1 - u)} />; })}
      <g transform="translate(120 -230)">
        <rect x={-4} y={0} width={8} height={30} fill="#475569" />
        <circle r={36} fill="#ffffff" style={sombra(0.25, 2, 5)} />
        <path d="M -28 0 A 28 28 0 0 1 28 0" stroke="#e2e8f0" strokeWidth={8} fill="none" />
        <path d="M 20 -20 A 28 28 0 0 1 28 0" stroke={VERDE} strokeWidth={8} fill="none" />
        <g transform={`rotate(${(-a * 180) / Math.PI})`}><rect x={0} y={-3} width={26} height={6} rx={3} fill="#1f2937" /></g>
        <circle r={6} fill="#1f2937" />
      </g>
    </g>
  );
};

/* Equipo médico: monitor de signos sobre un carro. (x, y) es la base; `estado` 0 verde, 1 ámbar, 2 rojo. */
export const EquipoMedico: React.FC<{ x: number; y: number; s?: number; estado?: number; t?: number; op?: number }> = ({ x, y, s = 1, estado = 0, t = 0, op = 1 }) => {
  if (op < 0.01) return null;
  const col = ['#10b981', '#f59e0b', '#e5484d'][estado];
  const pts = Array.from({ length: 30 }, (_, k) => { const ph = (k / 29 + t * 0.6) % 1; const pico = ph > 0.45 && ph < 0.55 ? (ph < 0.5 ? -26 : 18) : 0; return `${-60 + k * 4.2},${-152 + pico}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={70} ry={8} fill="#000" opacity={0.15} />
      {[-40, 40].map((wx) => <circle key={wx} cx={wx} cy={-8} r={9} fill="#334155" />)}
      <rect x={-50} y={-30} width={100} height={12} rx={6} fill="#94a3b8" />
      <rect x={-6} y={-100} width={12} height={72} fill="#94a3b8" />
      <rect x={-78} y={-200} width={156} height={104} rx={12} fill="#cbd5e1" />
      <rect x={-68} y={-190} width={136} height={84} rx={6} fill="#0b1220" />
      <polyline points={pts} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={58} cy={-180} r={7} fill={col} />
    </g>
  );
};

/* Cámara de frío industrial con copo y termómetro. (x, y) es la base. `temp` (0 frío a 1 caliente). */
export const CamaraFrio: React.FC<{ x: number; y: number; s?: number; temp?: number; op?: number; t?: number }> = ({ x, y, s = 1, temp = 0, op = 1, t = 0 }) => {
  if (op < 0.01) return null;
  const col = temp > 0.5 ? '#e5484d' : '#2f7bf6';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={130} ry={10} fill="#000" opacity={0.15} />
      <rect x={-120} y={-210} width={240} height={210} rx={14} fill="#e2e8f0" />
      <rect x={-120} y={-210} width={240} height={30} rx={14} fill="#94a3b8" />
      <rect x={-96} y={-166} width={120} height={160} rx={8} fill="#cbd5e1" />
      <rect x={6} y={-96} width={10} height={36} rx={4} fill="#64748b" />
      <g transform={`translate(-36 -96) rotate(${t * 20})`}>
        {[0, 60, 120].map((r) => <rect key={r} x={-3} y={-30} width={6} height={60} rx={3} fill="#7dd3fc" transform={`rotate(${r})`} />)}
      </g>
      <g transform="translate(76 -110)">
        <rect x={-12} y={-70} width={24} height={110} rx={12} fill="#ffffff" />
        <rect x={-6} y={-60 + 90 * (1 - (0.25 + 0.7 * temp))} width={12} height={90 * (0.25 + 0.7 * temp)} rx={6} fill={col} />
        <circle cy={44} r={18} fill={col} />
      </g>
    </g>
  );
};

/* Clínica: edificio claro con cruz. (x, y) es la base. */
export const Clinica: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={120} ry={10} fill="#000" opacity={0.15} />
      <rect x={-110} y={-200} width={220} height={200} rx={10} fill="#e2e8f0" />
      <rect x={-110} y={-200} width={220} height={24} rx={10} fill="#cbd5e1" />
      {[0, 1].map((f) => [-70, 40].map((cx) => <rect key={`${f}${cx}`} x={cx} y={-150 + f * 56} width={30} height={34} rx={5} fill="#93c5fd" />))}
      <rect x={-20} y={-70} width={40} height={70} rx={6} fill="#64748b" />
      <g transform="translate(0 -232)"><circle r={30} fill="#ffffff" style={sombra(0.2, 2, 4)} /><rect x={-7} y={-20} width={14} height={40} rx={3} fill="#e5484d" /><rect x={-20} y={-7} width={40} height={14} rx={3} fill="#e5484d" /></g>
    </g>
  );

/* Pieza de rompecabezas. (x, y) es el centro; `w` el lado. */
export const Pieza: React.FC<{ x: number; y: number; w?: number; color?: string; op?: number; rot?: number; texto?: string; c?: ReturnType<typeof tono> }> = ({ x, y, w = 120, color = NARANJA, op = 1, rot = 0, texto }) => {
  if (op < 0.01) return null;
  const h = w / 2, r = w * 0.14;
  const d = `M ${-h} ${-h} H ${-r} A ${r} ${r} 0 1 1 ${r} ${-h} H ${h} V ${-r} A ${r} ${r} 0 1 1 ${h} ${r} V ${h} H ${-h} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={op}>
      <path d={d} fill={color} style={sombra(0.22, 4, 8)} />
      <path d={`M ${-h} ${-h} H ${-r} A ${r} ${r} 0 1 1 ${r} ${-h} H ${h} V ${-h + 14} H ${-h} Z`} fill="#ffffff" opacity={0.22} />
      {texto && <Txt f="a" x={0} y={10} textAnchor="middle" fontSize={24} fill="#ffffff">{texto}</Txt>}
    </g>
  );
};

/* Escudo con visto. (x, y) es el centro. */
export const Escudo: React.FC<{ x: number; y: number; s?: number; color?: string; op?: number; visto?: number }> = ({ x, y, s = 1, color = VERDE, op = 1, visto = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d="M 0 -60 L 50 -40 V 0 Q 50 44 0 66 Q -50 44 -50 0 V -40 Z" fill={color} style={sombra(0.22, 4, 8)} />
      <path d="M 0 -60 L 50 -40 V 0 Q 50 44 0 66 Z" fill="#000" opacity={0.12} />
      <path d="M -20 2 L -4 18 L 24 -14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - visto)} />
    </g>
  );

/* Diana con flecha clavada. (x, y) es el centro; `u` (0 a 1) hace llegar la flecha. */
export const Diana: React.FC<{ x: number; y: number; r?: number; u?: number; op?: number }> = ({ x, y, r = 60, u = 1, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      {[1, 0.72, 0.44, 0.18].map((k, i) => <circle key={k} r={r * k} fill={i % 2 ? '#ffffff' : ROSA} style={i === 0 ? sombra(0.2, 3, 6) : undefined} />)}
      {u > 0.01 && <g transform={`translate(${(1 - u) * 260} ${-(1 - u) * 120})`}><rect x={0} y={-4} width={r * 1.6} height={8} rx={4} fill="#334155" transform="rotate(-24)" /><path d="M 0 0 l 18 -18 l 6 14 Z" fill="#334155" /></g>}
    </g>
  );

/* Factura con líneas y un total. (x, y) es el centro. `descuento` (0 a 1) muestra una línea verde de descuento. */
export const Factura: React.FC<{ x: number; y: number; s?: number; op?: number; descuento?: number; rot?: number }> = ({ x, y, s = 1, op = 1, descuento = 0, rot = 0 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
      <path d="M -80 -110 H 80 V 100 l -16 10 l -16 -10 l -16 10 l -16 -10 l -16 10 l -16 -10 l -16 10 l -16 -10 l -16 10 l -16 -10 Z" fill="#ffffff" style={SOMBRA_DOC} />
      <rect x={-60} y={-90} width={80} height={14} rx={7} fill={AZUL_M} />
      {[0, 1, 2].map((k) => <g key={k}><rect x={-60} y={-54 + k * 26} width={74} height={8} rx={4} fill="#cbd5e1" /><rect x={30} y={-54 + k * 26} width={30} height={8} rx={4} fill="#94a3b8" /></g>)}
      {descuento > 0.01 && <g opacity={descuento}><rect x={-66} y={22} width={132} height={22} rx={6} fill="#d1fae5" /><rect x={-58} y={29} width={70} height={8} rx={4} fill={VERDE} /><Txt x={58} y={40} textAnchor="end" fontSize={20} fill={VERDE}>−</Txt></g>}
      <rect x={-60} y={62} width={120} height={4} rx={2} fill="#334155" />
      <rect x={20} y={72} width={40} height={10} rx={5} fill="#334155" />
    </g>
  );

/* Sombra de los documentos: un borde de contacto nítido y una sombra amplia y suave, para que el papel blanco
   se separe del fondo claro sin necesidad de contorno. */
export const SOMBRA_DOC: React.CSSProperties = { filter: 'drop-shadow(0 1px 1.5px rgba(15,23,42,0.32)) drop-shadow(0 8px 14px rgba(15,23,42,0.2))' };

/* Hoja de papel con líneas y esquina doblada. (x, y) es el centro. */
export const Hoja: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; lineas?: number; color?: string; op?: number }> = ({ x, y, w = 90, h = 116, rot = 0, lineas = 5, color = '#94a3b8', op = 1 }) => {
  const d = Math.min(w, h) * 0.16;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={op}>
      <path d={`M ${-w / 2 + 8} ${-h / 2} H ${w / 2 - d} L ${w / 2} ${-h / 2 + d} V ${h / 2 - 8} Q ${w / 2} ${h / 2} ${w / 2 - 8} ${h / 2} H ${-w / 2 + 8} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 8} V ${-h / 2 + 8} Q ${-w / 2} ${-h / 2} ${-w / 2 + 8} ${-h / 2} Z`} fill="#ffffff" style={SOMBRA_DOC} />
      <path d={`M ${w / 2 - d} ${-h / 2} V ${-h / 2 + d} H ${w / 2} Z`} fill="#e2e8f0" />
      {Array.from({ length: lineas }, (_, k) => <rect key={k} x={-w / 2 + 12} y={-h / 2 + 18 + k * ((h - 30) / lineas)} width={(w - 24) * (k % 3 === 2 ? 0.6 : k === 0 ? 0.8 : 1)} height={6} rx={3} fill={color} />)}
    </g>
  );
};

/* Contrato de una hoja con esquina doblada y firma que se traza con `firma` (0 a 1). (x, y) es el centro. */
export const Contrato: React.FC<{ x: number; y: number; s?: number; firma?: number; rot?: number; op?: number; titulo?: string }> = ({ x, y, s = 1, firma = 0, rot = 0, op = 1, titulo }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
      <path d="M -70 -104 H 54 L 80 -78 V 94 Q 80 104 70 104 H -70 Q -80 104 -80 94 V -94 Q -80 -104 -70 -104 Z" fill="#ffffff" style={SOMBRA_DOC} />
      <path d="M 54 -104 V -78 H 80 Z" fill="#e2e8f0" />
      <rect x={-56} y={-82} width={96} height={12} rx={6} fill={NARANJA} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-56} y={-52 + k * 22} width={k === 4 ? 70 : 112} height={7} rx={3.5} fill="#94a3b8" />)}
      <path d="M -50 70 q 14 -24 26 -4 q 12 20 24 -6 q 10 -20 22 2 q 8 12 28 -6" stroke="#1d4ed8" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={170} strokeDashoffset={170 * (1 - firma)} />
      <rect x={-56} y={84} width={112} height={4} rx={2} fill="#64748b" />
      {titulo && <Txt x={0} y={-118} textAnchor="middle" fontSize={26} fill="#64748b">{titulo}</Txt>}
    </g>
  );

/* Camión de reparto de perfil: carro de carga gris oscuro metálico (degradado con brillo y nervaduras) y cabina
   del color indicado. (x, y) es la base. */
export const Camion: React.FC<{ x: number; y: number; s?: number; color?: string; op?: number; giro?: number; gris?: boolean }> = ({ x, y, s = 1, color = '#2f7bf6', op = 1, giro = 0, gris = false }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <defs>
        <linearGradient id="co-carro-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b7280" /><stop offset="0.18" stopColor="#9ca3af" /><stop offset="0.32" stopColor="#4b5563" /><stop offset="1" stopColor="#374151" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={122} ry={9} fill="#000" opacity={0.2} />
      <rect x={-120} y={-118} width={156} height={104} rx={8} fill="url(#co-carro-metal)" />
      {[-92, -60, -28, 4].map((rx) => <rect key={rx} x={rx} y={-110} width={4} height={88} rx={2} fill="#1f2937" opacity={0.35} />)}
      <rect x={-120} y={-118} width={156} height={6} rx={3} fill="#d1d5db" opacity={0.7} />
      <rect x={-124} y={-20} width={164} height={8} rx={3} fill="#1f2937" />
      <path d="M 40 -14 V -86 H 84 L 116 -54 V -14 Z" fill={gris ? '#94a3b8' : color} /><path d="M 52 -78 H 80 L 102 -56 H 52 Z" fill="#cfe8ff" />
      <rect x={104} y={-34} width={12} height={8} rx={3} fill="#fde68a" />
      {[-86, -30, 82].map((wx) => <g key={wx} transform={`translate(${wx} -12) rotate(${giro})`}><circle r={18} fill="#111827" /><circle r={8} fill="#9ca3af" /><rect x={-1.5} y={-8} width={3} height={16} fill="#4b5563" /></g>)}
    </g>
  );

/* Mesa de perfil donde se pone el trato. (x, y) es la cubierta. */
export const Mesa: React.FC<{ x: number; y: number; w?: number; alto?: number; op?: number; isDark: boolean }> = ({ x, y, w = 420, alto = 140, op = 1, isDark }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <ellipse cx={0} cy={alto + 10} rx={w / 2} ry={10} fill="#000" opacity={0.14} />
      <rect x={-w / 2 + 30} y={10} width={16} height={alto} rx={6} fill={isDark ? '#7c5a3a' : '#a16207'} />
      <rect x={w / 2 - 46} y={10} width={16} height={alto} rx={6} fill={isDark ? '#7c5a3a' : '#a16207'} />
      <rect x={-w / 2} y={-10} width={w} height={26} rx={10} fill={isDark ? '#a47148' : '#ca8a04'} />
      <rect x={-w / 2} y={-10} width={w} height={8} rx={4} fill="#ffffff" opacity={0.25} />
    </g>
  );

/* Deslizador vertical de un atributo (consola de mezcla). (x, y) es la base del riel; `v` de 0 a 1. */
export const Deslizador: React.FC<{ x: number; y: number; h?: number; v: number; color: string; rotulo: string; activo?: boolean; c: ReturnType<typeof tono>; op?: number }> = ({ x, y, h = 300, v, color, rotulo, activo = true, c, op = 1 }) =>
  op < 0.01 ? null : (
    <g opacity={op}>
      <rect x={x - 6} y={y - h} width={12} height={h} rx={6} fill={c.apagado} />
      <rect x={x - 6} y={y - h * v} width={12} height={h * v} rx={6} fill={activo ? color : c.tenue} />
      <rect x={x - 30} y={y - h * v - 16} width={60} height={32} rx={10} fill={activo ? color : c.tenue} style={sombra(0.25, 3, 6)} />
      <rect x={x - 18} y={y - h * v - 3} width={36} height={6} rx={3} fill="#ffffff" opacity={0.7} />
      <Txt f="a" x={x} y={y + 44} textAnchor="middle" fontSize={24} fill={activo ? c.texto : c.tenue}>{rotulo}</Txt>
    </g>
  );

/* Lazo de colores reutilizable. */
export const COLORES = [NARANJA, ROSA, AZUL_M, VERDE];
