import React from 'react';
import { useEscena as useEscenaEQ } from '../../equipos/escenas/kitEQ';
import { NARANJA, ROSA, AZUL_M, VERDE, ROJO_M, GRIS, tono, sombra, Txt, cl, lerp, sm, e1 } from '../../ad/escenas/kitAD';
import { PAGINAS } from '../paginas';
import { PisoTexto } from '../../remotion/comun';

/* Kit de «Correo en frío B2B»: reexporta el kit de «Ofertas y adquisición» (sobre, regalo, megáfono, escudo…) y suma
   los objetos del correo: ventana de correo, bandeja de entrada, buzón de envío, candado, semáforo, auricular,
   mensaje de voz, robot de filtro y gráficos de barras con decimales. Sólidos rellenos, tres tonos, sin contornos. */

export * from '../../ad/escenas/kitAD';
export { Grua, CamaraFrio, Clinica, EquipoMedico, Diana, SOMBRA_DOC, Nube } from '../../co/escenas/kitCO';

type C = ReturnType<typeof tono>;

/* Armazón de la escena de una página: los nombres de las marcas salen de las anclas de la página. */
export function useEscenaCE(id: string, marcas: number[], estatico = false) {
  const nombres = React.useMemo(() => Object.keys(PAGINAS[id]?.anclas ?? {}), [id]);
  const r = useEscenaEQ(nombres, marcas, estatico);
  return { ...r, m: (n: string) => r.M(n) };
}

/* Número con coma decimal. */
export const num = (v: number, dec = 0) => v.toFixed(dec).replace('.', ',');

/* Ventana de correo: (x, y) es la esquina superior izquierda. `asunto` se escribe con `u` (0 a 1); `lineas` son los
   anchos (0 a 1) de los renglones del cuerpo, que aparecen con `cuerpo` (0 a 1). `children` va dentro, origen en la esquina. */
export const Correo: React.FC<{ x: number; y: number; w?: number; h?: number; c: C; asunto?: string; u?: number; lineas?: number[]; cuerpo?: number; op?: number; colorLinea?: string; tam?: number; children?: React.ReactNode }> = ({ x, y, w = 420, h = 280, c, asunto, u = 1, lineas = [], cuerpo = 1, op = 1, colorLinea, tam = 26, children }) => {
  const piso = React.useContext(PisoTexto);
  if (op < 0.01) return null;
  const tf = Math.max(tam, piso);
  const vis = asunto ? asunto.slice(0, Math.round(asunto.length * cl(u))) : '';
  return (
    <g transform={`translate(${x} ${y + (1 - op) * 12})`} opacity={op}>
      <rect width={w} height={h} rx={20} fill={c.panel} style={sombra(c.sombra, 6, 16)} />
      <rect width={w} height={40} rx={20} fill={c.panel2} /><rect y={22} width={w} height={18} fill={c.panel2} />
      {[0, 1, 2].map((k) => <circle key={k} cx={24 + k * 20} cy={20} r={6} fill={[ROJO_M, '#f5b83d', VERDE][k]} opacity={0.85} />)}
      {asunto !== undefined && (
        <g>
          <Txt f="a" x={22} y={78} fontSize={tam} fill={c.tenue} peso={400}>Asunto:</Txt>
          <Txt f="a" x={22 + tf * 4.3} y={78} fontSize={tam} fill={c.texto}>{vis}</Txt>
          <rect x={22} y={94} width={w - 44} height={3} rx={1.5} fill={c.apagado} opacity={0.6} />
        </g>
      )}
      {lineas.map((lw, k) => {
        const e = cl(cuerpo * lineas.length - k);
        return e > 0.01 ? <rect key={k} x={22} y={(asunto !== undefined ? 116 : 62) + k * 30} width={(w - 44) * lw * e} height={14} rx={7} fill={colorLinea ?? c.apagado} /> : null;
      })}
      {children}
    </g>
  );
};

/* Bandeja de entrada: (x, y) esquina superior izquierda; cada fila es un correo con remitente y asunto.
   `brilla` destaca una fila; `op` de cada fila permite que entren de a una. */
export const Bandeja: React.FC<{ x: number; y: number; w?: number; filas: { de: string; asunto: string; op?: number; color?: string; gris?: boolean }[]; c: C; titulo?: string; brilla?: number; t?: number; alto?: number; op?: number }> = ({ x, y, w = 520, filas, c, titulo = 'Bandeja de entrada', brilla = -1, t = 0, alto = 64, op = 1 }) => {
  if (op < 0.01) return null;
  const h = 56 + filas.length * alto + 12;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <rect width={w} height={h} rx={20} fill={c.panel} style={sombra(c.sombra, 6, 16)} />
      <Txt f="a" x={22} y={38} fontSize={24} fill={c.tenue} peso={700}>{titulo}</Txt>
      {filas.map((f, k) => {
        const yy = 56 + k * alto;
        const o = f.op ?? 1;
        if (o < 0.01) return null;
        return (
          <g key={k} opacity={o} transform={`translate(0 ${(1 - o) * 10})`}>
            {k === brilla && <rect x={8} y={yy + 2} width={w - 16} height={alto - 4} rx={12} fill={NARANJA} opacity={0.12 + 0.04 * Math.sin(t * 6.3)} />}
            <circle cx={36} cy={yy + alto / 2} r={16} fill={f.gris ? GRIS : f.color ?? AZUL_M} />
            <Txt f="a" x={64} y={yy + alto / 2 - 4} fontSize={22} fill={c.texto} peso={700}>{f.de}</Txt>
            <Txt f="a" x={64} y={yy + alto / 2 + 22} fontSize={22} fill={c.tenue} peso={400}>{f.asunto}</Txt>
          </g>
        );
      })}
    </g>
  );
};

/* Buzón de correo con bandera: (x, y) base del poste. `bandera` 0 abajo a 1 arriba; `n` sobres asomando. */
export const Buzon: React.FC<{ x: number; y: number; s?: number; color?: string; bandera?: number; n?: number; op?: number }> = ({ x, y, s = 1, color = AZUL_M, bandera = 0, n = 0, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={2} rx={46} ry={9} fill="#000" opacity={0.18} />
      <rect x={-8} y={-90} width={16} height={90} rx={4} fill="#64748b" />
      <path d="M -60 -90 L -60 -150 Q -60 -180 -30 -180 L 30 -180 Q 60 -180 60 -150 L 60 -90 Z" fill={color} />
      <path d="M 0 -180 L 30 -180 Q 60 -180 60 -150 L 60 -90 L 0 -90 Z" fill="#000" opacity={0.14} />
      <rect x={-48} y={-132} width={56} height={10} rx={5} fill="#0f172a" opacity={0.5} />
      {Array.from({ length: n }, (_, k) => <rect key={k} x={-42 + k * 6} y={-142 - k * 4} width={44} height={14} rx={3} fill="#fff" opacity={0.95} />)}
      <g transform={`translate(62 -120) rotate(${lerp(0, -90, cl(bandera))})`}>
        <rect x={0} y={-4} width={8} height={44} rx={3} fill="#475569" />
        <rect x={0} y={28} width={30} height={16} rx={3} fill={ROJO_M} />
      </g>
    </g>
  );

/* Candado: (x, y) centro del cuerpo; `cerrado` 0 abierto a 1 cerrado; `rotulo` debajo. */
export const Candado: React.FC<{ x: number; y: number; s?: number; cerrado?: number; color?: string; op?: number; rotulo?: string; c?: C; tam?: number }> = ({ x, y, s = 1, cerrado = 1, color = VERDE, op = 1, rotulo, c, tam = 26 }) =>
  op < 0.01 ? null : (
    <g opacity={op}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={`M -24 ${-20 - 22 * (1 - cl(cerrado))} V -44 Q -24 -72 0 -72 Q 24 -72 24 -44 V ${-20}`} transform={`translate(0 ${-22 * (1 - cl(cerrado))})`} stroke="#94a3b8" strokeWidth={11} fill="none" strokeLinecap="round" />
        <rect x={-40} y={-26} width={80} height={66} rx={14} fill={color} style={sombra(0.2, 3, 6)} />
        <rect x={0} y={-26} width={40} height={66} rx={14} fill="#000" opacity={0.12} />
        <circle cx={0} cy={2} r={8} fill="#0f172a" opacity={0.55} /><rect x={-3} y={4} width={6} height={16} rx={3} fill="#0f172a" opacity={0.55} />
      </g>
      {rotulo && c && <Txt x={x} y={y + 40 * s + 38} textAnchor="middle" fontSize={tam} fill={c.texto} peso={800}>{rotulo}</Txt>}
    </g>
  );

/* Semáforo vertical: (x, y) centro de la caja; `luces` intensidad 0 a 1 de rojo, amarillo y verde. */
export const Semaforo: React.FC<{ x: number; y: number; s?: number; luces: [number, number, number]; t?: number; op?: number }> = ({ x, y, s = 1, luces, t = 0, op = 1 }) => {
  const col = [ROJO_M, '#f5b83d', VERDE];
  return op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <rect x={-10} y={150} width={20} height={190} rx={6} fill="#475569" />
      <ellipse cx={0} cy={340} rx={60} ry={12} fill="#000" opacity={0.18} />
      <rect x={-70} y={-200} width={140} height={360} rx={40} fill="#1f2937" style={sombra(0.3, 6, 14)} />
      <rect x={0} y={-200} width={70} height={360} rx={40} fill="#000" opacity={0.18} />
      {col.map((cc, k) => {
        const v = cl(luces[k]);
        return (
          <g key={k}>
            {v > 0.05 && <circle cx={0} cy={-90 + k * 110} r={70} fill={cc} opacity={0.18 * v * (0.85 + 0.15 * Math.sin(t * 4))} />}
            <circle cx={0} cy={-90 + k * 110} r={42} fill={cc} opacity={0.22 + 0.78 * v} />
            <circle cx={-12} cy={-102 + k * 110} r={12} fill="#fff" opacity={0.12 + 0.3 * v} />
          </g>
        );
      })}
    </g>
  );
};

/* Auricular de teléfono fijo con ondas de llamada (`suena` 0 a 1). (x, y) centro. */
export const Auricular: React.FC<{ x: number; y: number; s?: number; color?: string; suena?: number; t?: number; op?: number }> = ({ x, y, s = 1, color = VERDE, suena = 0, t = 0, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <circle r={62} fill={color} style={sombra(0.2, 4, 10)} />
      <path d="M -30 -26 Q -22 -36 -12 -30 L -4 -18 Q 0 -10 -8 -4 L -12 0 Q -4 14 12 24 L 16 20 Q 22 14 30 18 L 40 26 Q 46 34 36 42 Q 20 54 -4 36 Q -30 16 -40 -10 Q -42 -20 -30 -26 Z" fill="#fff" transform="translate(-4 -6)" />
      {suena > 0.01 && [0, 1, 2].map((k) => { const ph = (t * 1.2 + k / 3) % 1; return <circle key={k} r={62 + ph * 50} fill="none" stroke={color} strokeWidth={5} opacity={(1 - ph) * 0.6 * suena} />; })}
    </g>
  );

/* Mensaje de voz: casete de dos carretes que giran. (x, y) centro. */
export const MensajeVoz: React.FC<{ x: number; y: number; s?: number; color?: string; t?: number; gira?: number; op?: number }> = ({ x, y, s = 1, color = '#7c3aed', t = 0, gira = 0, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <rect x={-70} y={-46} width={140} height={92} rx={16} fill={color} style={sombra(0.2, 4, 10)} />
      <rect x={-52} y={-28} width={104} height={44} rx={10} fill="#fff" opacity={0.92} />
      {[-26, 26].map((cx) => (
        <g key={cx} transform={`translate(${cx} -6) rotate(${t * 140 * gira})`}>
          <circle r={14} fill={color} /><circle r={5} fill="#fff" />
          {[0, 120, 240].map((a) => <rect key={a} x={-2} y={-13} width={4} height={8} fill="#fff" transform={`rotate(${a})`} />)}
        </g>
      ))}
      <rect x={-26} y={-8} width={52} height={4} fill={color} opacity={0.6} />
      <rect x={-40} y={26} width={80} height={10} rx={5} fill="#000" opacity={0.2} />
    </g>
  );

/* Robot de filtro (protección de privacidad o escáner de seguridad): cabeza con antena; `mira` mueve los ojos. */
export const Bot: React.FC<{ x: number; y: number; s?: number; color?: string; t?: number; op?: number }> = ({ x, y, s = 1, color = '#64748b', t = 0, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={58} rx={50} ry={10} fill="#000" opacity={0.18} />
      <rect x={-34} y={10} width={68} height={46} rx={14} fill={color} />
      <rect x={-50} y={-50} width={100} height={70} rx={22} fill={color} style={sombra(0.2, 3, 8)} />
      <rect x={0} y={-50} width={50} height={70} rx={22} fill="#000" opacity={0.12} />
      <rect x={-36} y={-36} width={72} height={40} rx={14} fill="#0f172a" />
      {[-16, 16].map((ex) => <circle key={ex} cx={ex + 5 * Math.sin(t * 2)} cy={-16} r={7} fill="#67e8f9" />)}
      <rect x={-3} y={-74} width={6} height={24} fill={color} /><circle cy={-78} r={8} fill={ROJO_M} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
    </g>
  );

/* Teléfono móvil con un correo dentro: `lineas` renglones; `scroll` (0 a 1) desplaza el texto si no cabe. (x, y) centro. */
export const Movil: React.FC<{ x: number; y: number; s?: number; lineas: number; scroll?: number; color?: string; op?: number; c: C }> = ({ x, y, s = 1, lineas, scroll = 0, color = NARANJA, op = 1, c }) => {
  const cabe = 9;
  const dy = Math.max(0, lineas - cabe) * 24 * scroll;
  const id = `movil-${Math.round(x)}-${Math.round(y)}`;
  return op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <rect x={-90} y={-170} width={180} height={340} rx={30} fill="#1f2937" style={sombra(0.3, 6, 14)} />
      <rect x={-78} y={-150} width={156} height={300} rx={16} fill={c.blanco} />
      <clipPath id={id}><rect x={-78} y={-110} width={156} height={248} /></clipPath>
      <rect x={-78} y={-150} width={156} height={36} rx={16} fill={color} opacity={0.9} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: lineas }, (_, k) => <rect key={k} x={-64} y={-100 + k * 24 - dy} width={k % 4 === 3 ? 80 : 128} height={10} rx={5} fill="#94a3b8" />)}
      </g>
      {lineas > cabe && <rect x={66} y={-104 + 200 * scroll} width={6} height={40} rx={3} fill="#64748b" />}
    </g>
  );
};

/* Columna con valor decimal: (x, y) centro de la base. Crece con `u`; `brillo` (0 a 1) la hace latir ±5 %. */
export const Columna: React.FC<{ x: number; y: number; w?: number; hMax: number; valor: number; max: number; u: number; color: string; rotulo?: string; c: C; dec?: number; suf?: string; brillo?: number; tam?: number; tamV?: number }> = ({ x, y, w = 90, hMax, valor, max, u, color, rotulo, c, dec = 1, suf = ' %', brillo = 0, tam = 24, tamV = 34 }) => {
  if (u <= 0.005) return null;
  const h = (hMax * valor * cl(u)) / max;
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={10} fill={color} opacity={1 - 0.08 * brillo} />
      <rect x={x} y={y - h} width={w / 2} height={h} rx={10} fill="#000" opacity={0.1} />
      <Txt x={x} y={y - h - 12} textAnchor="middle" fontSize={tamV} fill={c.texto} peso={800}>{num(valor * cl(u), dec)}{suf}</Txt>
      {rotulo && <Txt f="a" x={x} y={y + 34} textAnchor="middle" fontSize={tam} fill={c.tenue}>{rotulo}</Txt>}
    </g>
  );
};

/* Barras horizontales divergentes desde una línea de cero en x0: positivas a la derecha (verde), negativas a la
   izquierda (rojo). Cada fila entra en su tiempo `a`; la fila activa (`activa`) late suave. Rótulos a la izquierda en xr. */
export const BarrasDiv: React.FC<{ x0: number; y: number; xr: number; filas: { r: string; v: number; a: number }[]; escala: number; t: number; c: C; alto?: number; activa?: number; dec?: number; tam?: number }> = ({ x0, y, xr, filas, escala, t, c, alto = 70, activa = -1, dec = 0, tam = 26 }) => (
  <g>
    {filas.some((f) => t >= f.a) && <rect x={x0 - 2} y={y - 20} width={4} height={filas.length * alto + 10} rx={2} fill={c.apagado} />}
    {filas.map((f, k) => {
      if (t < f.a) return null;
      const u = sm(t, f.a, f.a + 0.9);
      const largo = Math.abs(f.v) * escala * u;
      const pos = f.v >= 0;
      const yy = y + k * alto;
      const col = pos ? VERDE : ROJO_M;
      const lat = k === activa ? 0.05 * Math.sin(t * 6.3) : 0;
      return (
        <g key={k} opacity={e1(t, f.a)}>
          <Txt f="a" x={xr} y={yy + 9} textAnchor="end" fontSize={tam} fill={c.texto}>{f.r}</Txt>
          <rect x={pos ? x0 : x0 - largo} y={yy - 18} width={Math.max(2, largo)} height={36} rx={10} fill={col} opacity={0.92 + lat} />
          <Txt x={pos ? x0 + largo + 12 : x0 - largo - 12} y={yy + 10} textAnchor={pos ? 'start' : 'end'} fontSize={28} fill={col} peso={800}>{pos ? '+' : '−'}{num(Math.abs(f.v) * u, dec)} %</Txt>
        </g>
      );
    })}
  </g>
);

/* Multiplicador en una píldora («8,1×»), con entrada que rebota. */
export const Veces: React.FC<{ x: number; y: number; texto: string; u: number; color?: string; tam?: number }> = ({ x, y, texto, u, color = NARANJA, tam = 40 }) => {
  if (u <= 0.01) return null;
  const k = 0.6 + 0.4 * Math.min(1, u);
  const w = texto.length * tam * 0.62 + 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, u * 2)}>
      <rect x={-w / 2} y={-tam * 0.85} width={w} height={tam * 1.7} rx={tam * 0.85} fill={color} style={sombra(0.22, 3, 8)} />
      <Txt x={0} y={tam * 0.35} textAnchor="middle" fontSize={tam} fill="#fff" peso={800}>{texto}</Txt>
    </g>
  );
};

/* Tarjeta de red profesional (LinkedIn): dos nodos que se conectan. (x, y) centro. */
export const Red: React.FC<{ x: number; y: number; s?: number; u?: number; op?: number }> = ({ x, y, s = 1, u = 1, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <rect x={-62} y={-62} width={124} height={124} rx={26} fill="#0a66c2" style={sombra(0.2, 4, 10)} />
      <circle cx={-22} cy={-10} r={16} fill="#fff" /><path d="M -46 30 Q -46 6 -22 6 Q 2 6 2 30 Z" fill="#fff" />
      <circle cx={28} cy={-18} r={12} fill="#fff" opacity={0.85} /><path d="M 10 14 Q 10 -4 28 -4 Q 46 -4 46 14 Z" fill="#fff" opacity={0.85} />
      <path d={`M -4 -14 L ${lerp(-4, 14, cl(u))} ${lerp(-14, -18, cl(u))}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </g>
  );

/* Pila de sobres apilados (volumen de correos): n sobres desde (x, y) hacia arriba. */
export const PilaSobres: React.FC<{ x: number; y: number; n: number; w?: number; color?: string; op?: number }> = ({ x, y, n, w = 110, color = AZUL_M, op = 1 }) =>
  op < 0.01 ? null : (
    <g opacity={op}>
      <ellipse cx={x} cy={y + 4} rx={w * 0.6} ry={10} fill="#000" opacity={0.16} />
      {Array.from({ length: n }, (_, k) => (
        <g key={k} transform={`translate(${x + ((k * 7) % 11) - 5} ${y - 12 - k * 16})`}>
          <rect x={-w / 2} y={-8} width={w} height={20} rx={4} fill={color} opacity={0.75 + 0.25 * (k % 2)} />
          <path d={`M ${-w / 2} -8 L 0 6 L ${w / 2} -8`} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} fill="none" />
        </g>
      ))}
    </g>
  );

export { NARANJA, ROSA, AZUL_M, VERDE, ROJO_M, GRIS };
