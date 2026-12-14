import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Gente, Edificio, Sobre, Bot, Correo, Sello, Cifra, e1, sm, lerp, azar, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Mide el embudo, no la cima.
 * Toma 1: embudo de las agencias de SmartReach por cada 100 prospectos: 10 → 2,2 → 1,2 → 0,6.
 * Toma 2: ejemplo ilustrativo: 1.000 jefes de planta, 100 respuestas en una grilla; solo 22 de interés, 12 reuniones, 6 oportunidades.
 * Toma 3: la apertura (28 %) se infla: la privacidad de Apple Mail y los filtros de seguridad «abren» sin que nadie lea.
 */

const ID = 'ce04', P = 'ce-embudo';
const CAPAS = [
  { v: '10', n: 'responden', ancla: 'responden', color: '#ffb27a' },
  { v: '2,2', n: 'con interés', ancla: 'interes', color: NARANJA },
  { v: '1,2', n: 'agendan reunión', ancla: 'reunion', color: '#f4645a' },
  { v: '0,6', n: 'oportunidad', ancla: 'oport', color: ROSA },
];

const Ojo: React.FC<{ x: number; y: number; s?: number; abre?: number; t: number; op?: number }> = ({ x, y, s = 1, abre = 1, t, op = 1 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d={`M -110 0 Q 0 ${-90 * abre} 110 0 Q 0 ${90 * abre} -110 0 Z`} fill="#fff" style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.2))' }} />
      <circle cx={8 * Math.sin(t)} r={44 * Math.max(0.2, abre)} fill={AZUL_M} /><circle cx={8 * Math.sin(t)} r={20 * Math.max(0.2, abre)} fill="#0f172a" />
      <circle cx={8 * Math.sin(t) - 14} cy={-14} r={9} fill="#fff" opacity={0.8} />
    </g>
  );

export const EmbudoCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('cien'), 'Por cada 100 prospectos'], [m('quinta'), 'Una de cada cinco es positiva'], [m('ejemplo'), 'Ejemplo: mantenimiento industrial'],
    [m('celebra'), '78 eran un «no»'], [m('lideres'), 'Pide positiva y reunión'], [m('borrar'), 'La apertura engaña'], [m('ruido'), 'Automatizar sobre ruido'],
  ];
  const tg = m('cienr');
  const g22 = t >= tg + 2.2, g12 = t >= tg + 3.6, g6 = t >= tg + 5;
  const cele = t >= m('celebra');

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Mide el embudo, no la cima">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · embudo por cada 100 */}
      <Toma t={t} a={0} b={m('ejemplo')}>
        <Gente x={300} y={200} n={10} activos={10} color={AZUL_M} paso={46} s={0.55} op={e1(t, m('cien'))} />
        <Txt f="a" x={830} y={184} fontSize={28} fill={c.texto} opacity={e1(t, m('cien'))}>100 contactados</Txt>
        {CAPAS.map((k, i) => {
          const w0 = 600 - i * 120, w1 = w0 - 120, y0 = 240 + i * 112;
          const u = e1(t, m(k.ancla));
          return (
            <g key={k.v} opacity={u} transform={`translate(0 ${(1 - u) * -16})`}>
              <path d={`M ${510 - w0 / 2} ${y0} H ${510 + w0 / 2} L ${510 + w1 / 2} ${y0 + 98} H ${510 - w1 / 2} Z`} fill={k.color} />
              <path d={`M 510 ${y0} H ${510 + w0 / 2} L ${510 + w1 / 2} ${y0 + 98} H 510 Z`} fill="#000" opacity={0.08} />
              <Txt x={830} y={y0 + 62} fontSize={46} fill={c.texto} peso={800}>{k.v}</Txt>
              <Txt f="a" x={920} y={y0 + 60} fontSize={26} fill={c.tenue}>{k.n}</Txt>
            </g>
          );
        })}
        <Letrero x={600} y={735} texto="1 de cada 5 respuestas es positiva" id={ID} op={e1(t, m('quinta'))} />
        <Letrero x={600} y={805} texto="La mitad de las positivas agenda" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('quinta') + 2.5)} />
      </Toma>

      {/* 2 · ejemplo: 1.000 jefes de planta */}
      <Toma t={t} a={m('ejemplo')} b={m('borrar')}>
        <Edificio x={150} y={560} w={150} h={220} color="#64748b" op={e1(t, m('ejemplo'))} />
        <Txt f="a" x={150} y={600} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('ejemplo'))}>Mantenimiento</Txt>
        <Cifra x={150} y={250} valor={1000} u={sm(t, m('mil'), m('mil') + 1.2)} tam={44} color={c.texto} miles />
        <Txt f="a" x={150} y={284} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m("mil"))}>jefes de planta</Txt>
        {t >= m('mil') && t < tg + 1 && [0, 1, 2].map((k) => { const u = (t * 0.8 + k / 3) % 1; return <Sobre key={k} x={lerp(240, 560, u)} y={420 - 60 * Math.sin(Math.PI * u)} s={0.5} color={AZUL_M} op={Math.min(1, u * 5, (1 - u) * 5)} />; })}
        {Array.from({ length: 100 }, (_, k) => {
          const cx = 400 + (k % 10) * 40, cy = 210 + Math.floor(k / 10) * 40;
          const u = sm(t, tg + k * 0.012, tg + k * 0.012 + 0.4);
          if (u <= 0.01) return null;
          const interes = k < 22, reu = k < 12, op = k < 6;
          const col = g22 ? (interes ? VERDE : cele ? ROJO_M : GRIS) : NARANJA;
          return (
            <g key={k} opacity={u * (g22 && !interes ? 0.55 : 1)}>
              <circle cx={cx} cy={cy} r={14 * u} fill={col} />
              {g12 && reu && <circle cx={cx} cy={cy} r={18} fill="none" stroke={AZUL_M} strokeWidth={4} />}
              {g6 && op && <circle cx={cx} cy={cy} r={6} fill="#fde047" />}
            </g>
          );
        })}
        {[
          { n: '100', r: 'respuestas', a: tg, col: NARANJA },
          { n: '22', r: 'de interés', a: tg + 2.2, col: VERDE },
          { n: '12', r: 'reuniones', a: tg + 3.6, col: AZUL_M },
          { n: '6', r: 'oportunidades', a: tg + 5, col: '#eab308' },
        ].map((f, k) => (
          <g key={f.n} opacity={e1(t, f.a)}>
            <Txt x={900} y={250 + k * 92} textAnchor="end" fontSize={50} fill={f.col} peso={800}>{f.n}</Txt>
            <Txt f="a" x={915} y={248 + k * 92} fontSize={26} fill={c.texto}>{f.r}</Txt>
          </g>
        ))}
        {cele && t < m('celebra') + 2.5 && Array.from({ length: 26 }, (_, k) => {
          const u = (t - m('celebra')) / 2.5; const a = azar(k) * Math.PI * 2;
          return <rect key={k} x={580 + Math.cos(a) * 260 * u} y={380 + Math.sin(a) * 200 * u + 120 * u * u} width={12} height={8} rx={2} fill={[NARANJA, ROSA, VERDE, AZUL_M][k % 4]} opacity={1 - u} transform={`rotate(${k * 37 + t * 200} ${580 + Math.cos(a) * 260 * u} ${380 + Math.sin(a) * 200 * u})`} />;
        })}
        <Txt f="a" x={580} y={640} textAnchor="middle" fontSize={22} fill={ROJO_M} opacity={e1(t, m('celebra') + 1.5)}>«No me interesa» · «No soy la persona» · «Sáquenme de la lista»</Txt>
        <Letrero x={600} y={740} texto="Pide la tasa positiva y la de reunión" id={ID} op={e1(t, m('lideres'))} />
      </Toma>

      {/* 3 · la apertura engaña */}
      <Toma t={t} a={m('borrar')} b={fin + 1}>
        <g opacity={e1(t, m('borrar'))}>
          <ellipse cx={240} cy={360} rx={lerp(120, 175, sm(t, m('inflada'), m('inflada') + 1.5))} ry={lerp(120, 165, sm(t, m('inflada'), m('inflada') + 1.5))} fill={ROSA} opacity={0.14} />
          <Ojo x={240} y={330} s={0.85} t={t} />
          <Txt x={240} y={470} textAnchor="middle" fontSize={56} fill={c.texto} peso={800}>28 %</Txt>
          <Txt f="a" x={240} y={510} textAnchor="middle" fontSize={22} fill={c.tenue}>Apertura</Txt>
        </g>
        <Sello x={240} y={330} texto="INFLADA" u={sm(t, m('inflada'), m('inflada') + 0.5)} rot={-10} />
        <g opacity={e1(t, m('apple'))}>
          <Bot x={630} y={330} s={0.9} t={t} color="#94a3b8" />
          <Txt f="a" x={630} y={430} textAnchor="middle" fontSize={24} fill={c.texto}>Privacidad de Apple Mail</Txt>
          {[0, 1].map((k) => { const u = (t * 0.6 + k / 2) % 1; return <rect key={k} x={lerp(760, 680, u)} y={lerp(250, 300, u)} width={14} height={14} rx={3} fill={NARANJA} opacity={Math.min(1, u * 4, (1 - u) * 4)} />; })}
        </g>
        <g opacity={e1(t, m('filtros'))}>
          <Bot x={930} y={330} s={0.9} t={t + 1} color="#475569" />
          <Txt f="a" x={930} y={430} textAnchor="middle" fontSize={24} fill={c.texto}>Filtro de seguridad</Txt>
          <Correo x={800} y={470} w={260} h={110} c={c} lineas={[0.9, 0.6]} />
          <Txt x={930} y={618} textAnchor="middle" fontSize={24} fill={VERDE} peso={800} opacity={e1(t, m('filtros') + 2)}>«Abierto» · nadie lo leyó</Txt>
        </g>
        {t >= m('ruido') && (
          <g opacity={e1(t, m('ruido'))}>
            <path d="M 560 710 L 600 680 L 640 710 L 600 740 Z" fill={c.panel} style={{ filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.2))' }} />
            <Txt f="a" x={600} y={664} textAnchor="middle" fontSize={26} fill={c.texto}>¿Abrió?</Txt>
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M ${600 + d * 40} 710 H ${600 + d * 170}`} stroke={c.apagado} strokeWidth={5} />
                <path d={Array.from({ length: 12 }, (_, k) => `${k ? 'L' : 'M'} ${600 + d * (175 + k * 10)} ${710 + 14 * Math.sin(t * 20 + k * 2.1 + d)}`).join(' ')} stroke={GRIS} strokeWidth={4} fill="none" />
              </g>
            ))}
          </g>
        )}
        <Letrero x={600} y={800} texto="Respuesta · positiva · reunión" id={ID} op={e1(t, m('agencias'))} />
      </Toma>
    </Lienzo>
  );
};
