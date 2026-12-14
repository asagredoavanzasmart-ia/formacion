import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Bot, Sobre, Columna, Veces, Cifra, e1, sm, lerp, cl, tono, NARANJA, ROSA, GRIS, AZUL_M, num } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * El promedio frente a los mejores (Gong, por cada mil correos).
 * Toma 1: tabla de esferas: aperturas, respuestas y reuniones del promedio, el 25 % y el 10 % superior; la brecha crece: 2,1× → 4,2× → 8,1×.
 * Toma 2: de respuesta a reunión: 15,3 % frente a 29,6 %.
 * Toma 3: el mercado según SmartReach: la respuesta media cae de 8,5 % a 3–5 %; la IA llena la bandeja de textos iguales; el techo sigue en 10 %.
 */

const ID = 'ce03', P = 'ce-brecha';
const COLS = [
  { n: 'Promedio', x: 430, color: GRIS, v: [273, 19, 3], ancla: 'prom' },
  { n: 'Top 25 %', x: 660, color: '#ffb27a', v: [465, 46, 13], ancla: 'top25' },
  { n: 'Top 10 %', x: 890, color: NARANJA, v: [579, 79, 23], ancla: 'top10' },
];
const FILAS = [
  { n: 'Aperturas', y: 290, max: 579, veces: '2,1×', tasas: '27 % → 58 %', ancla: 'apertura', tam: 34 },
  { n: 'Respuestas', y: 450, max: 79, veces: '4,2×', tasas: '2 % → 8 %', ancla: 'resp', tam: 42 },
  { n: 'Reuniones', y: 610, max: 23, veces: '8,1×', tasas: '0,3 % → 2,3 %', ancla: 'reunion', tam: 52 },
];

const Dona: React.FC<{ x: number; y: number; r: number; v: number; color: string; c: ReturnType<typeof tono>; op: number }> = ({ x, y, r, v, color, c, op }) => {
  const a = 2 * Math.PI * cl(v) - Math.PI / 2;
  const grande = v > 0.5 ? 1 : 0;
  return op < 0.01 ? null : (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={c.apagado} strokeWidth={42} opacity={0.5} />
      {v > 0.002 && <path d={`M ${x} ${y - r} A ${r} ${r} 0 ${grande} 1 ${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`} fill="none" stroke={color} strokeWidth={42} strokeLinecap="round" />}
    </g>
  );
};

export const BrechaCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('grupos'), 'Tres grupos de vendedores'], [m('mil'), 'Por cada mil correos'], [m('apertura'), 'Apertura: 2,1 veces'], [m('resp'), 'Respuesta: 4,2 veces'],
    [m('reunion'), 'Reunión: 8,1 veces'], [m('crece'), 'La brecha crece hacia abajo'], [m('convierten'), 'De respuesta a reunión'],
    [m('mercado'), 'El mercado: de 8,5 % a 3–5 %'], [m('ia'), 'Textos iguales, filtros atentos'], [m('techo'), 'El techo no bajó'],
  ];
  const uConv = sm(t, m('convierten'), m('convierten') + 1.6);
  const yv = (v: number) => 700 - v * 38;
  const uLinea = sm(t, m('mercado'), m('mercado') + 2.2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El promedio frente a los mejores">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · tabla de esferas */}
      <Toma t={t} a={0} b={m('convierten')}>
        {COLS.map((cc) => (
          <Txt key={cc.n} x={cc.x} y={170} textAnchor="middle" fontSize={28} fill={cc.color === GRIS ? c.texto : NARANJA} opacity={e1(t, m('grupos') + COLS.indexOf(cc) * 0.6)}>{cc.n}</Txt>
        ))}
        {FILAS.map((f, i) => (
          <g key={f.n}>
            <Txt f="a" x={110} y={f.y + 10} fontSize={28} fill={c.texto} opacity={e1(t, m('mil'))}>{f.n}</Txt>
            {COLS.map((cc) => {
              const u = sm(t, m(cc.ancla) + i * 0.8, m(cc.ancla) + i * 0.8 + 1);
              if (u <= 0.01) return null;
              const r = (18 + 40 * Math.sqrt(cc.v[i] / f.max)) * u;
              const enFoco = t >= m(f.ancla) && t < m(f.ancla) + 6;
              return (
                <g key={cc.n}>
                  <circle cx={cc.x} cy={f.y} r={r} fill={cc.color} opacity={enFoco ? 0.95 + 0.05 * Math.sin(t * 6.3) : 0.9} />
                  <circle cx={cc.x - r * 0.3} cy={f.y - r * 0.3} r={r * 0.35} fill="#fff" opacity={0.18} />
                  <Cifra x={cc.x} y={f.y + 72} valor={cc.v[i]} u={u} tam={32} color={c.texto} />
                </g>
              );
            })}
            <Veces x={1075} y={f.y - 8} texto={f.veces} u={e1(t, m(f.ancla))} tam={f.tam} color={i === 2 ? ROSA : NARANJA} />
            <Txt f="a" x={1075} y={f.y + 62} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m(f.ancla) + 0.5)}>{f.tasas}</Txt>
          </g>
        ))}
        {t >= m('crece') && (
          <path d={`M 1170 250 V ${lerp(250, 640, sm(t, m('crece'), m('crece') + 1.2))}`} stroke={ROSA} strokeWidth={6} strokeLinecap="round" opacity={e1(t, m('crece'))} />
        )}
      </Toma>

      {/* 2 · de respuesta a reunión */}
      <Toma t={t} a={m('convierten')} b={m('mercado')}>
        <Dona x={380} y={430} r={140} v={0.153 * uConv} color={GRIS} c={c} op={e1(t, m('convierten'))} />
        <Dona x={820} y={430} r={140} v={0.296 * uConv} color={NARANJA} c={c} op={e1(t, m('convierten') + 0.4)} />
        <Txt x={380} y={448} textAnchor="middle" fontSize={50} fill={c.texto} peso={800} opacity={e1(t, m('convierten'))}>{num(15.3 * uConv, 1)} %</Txt>
        <Txt x={820} y={448} textAnchor="middle" fontSize={50} fill={NARANJA} peso={800} opacity={e1(t, m('convierten') + 0.4)}>{num(29.6 * uConv, 1)} %</Txt>
        <Txt f="a" x={380} y={640} textAnchor="middle" fontSize={28} fill={c.texto} opacity={e1(t, m('convierten'))}>Promedio</Txt>
        <Txt f="a" x={820} y={640} textAnchor="middle" fontSize={28} fill={c.texto} opacity={e1(t, m('convierten') + 0.4)}>Top 10 %</Txt>
        <Txt f="a" x={600} y={730} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('convierten') + 1)}>Respuestas que terminan en reunión</Txt>
        <Veces x={600} y={430} texto="≈2×" u={e1(t, m('convierten') + 2.5)} tam={40} />
      </Toma>

      {/* 3 · el mercado */}
      <Toma t={t} a={m('mercado')} b={fin + 1}>
        <g opacity={e1(t, m('mercado'))}>
          <rect x={150} y={700} width={420} height={5} rx={2} fill={c.apagado} />
          <path d={`M 220 ${yv(8.5)} L ${lerp(220, 500, uLinea)} ${lerp(yv(8.5), yv(4), uLinea)}`} stroke={NARANJA} strokeWidth={8} strokeLinecap="round" fill="none" />
          <circle cx={220} cy={yv(8.5)} r={11} fill={NARANJA} />
          <Txt x={220} y={yv(8.5) - 26} textAnchor="middle" fontSize={32} fill={c.texto} peso={800}>8,5 %</Txt>
          <Txt f="a" x={220} y={740} textAnchor="middle" fontSize={26} fill={c.tenue}>2019</Txt>
          {uLinea > 0.95 && <rect x={470} y={yv(5)} width={60} height={yv(3) - yv(5)} rx={10} fill={ROSA} opacity={0.75} />}
          <Txt x={500} y={yv(5) - 20} textAnchor="middle" fontSize={32} fill={c.texto} peso={800} opacity={uLinea}>3–5 %</Txt>
          <Txt f="a" x={500} y={740} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={uLinea}>Hoy</Txt>
        </g>
        <g opacity={e1(t, m('ia')) * (1 - e1(t, m('techo')))}>
          <Bot x={760} y={420} s={1.1} t={t} color="#64748b" />
          {[0, 1, 2, 3].map((k) => { const u = (t * 0.5 + k / 4) % 1; return <Sobre key={k} x={lerp(830, 1080, u)} y={lerp(400, 300 + k * 40, u)} s={0.6} color={GRIS} op={Math.min(1, u * 5, (1 - u) * 5)} />; })}
          <Txt f="a" x={900} y={560} textAnchor="middle" fontSize={22} fill={c.tenue}>Textos estadísticamente parecidos</Txt>
        </g>
        {t >= m('techo') && (
          <g opacity={e1(t, m('techo'))}>
            <path d={`M 150 ${yv(10)} H 1100`} stroke={AZUL_M} strokeWidth={4} strokeDasharray="12 10" />
            <Txt f="a" x={640} y={yv(10) - 14} textAnchor="middle" fontSize={26} fill={AZUL_M}>Techo · 10 %</Txt>
            <Columna x={800} y={700} hMax={380} valor={5} max={10} u={sm(t, m('techo'), m('techo') + 1)} color={GRIS} rotulo="Promedio" c={c} dec={0} />
            <Columna x={980} y={700} hMax={380} valor={10} max={10} u={sm(t, m('techo') + 0.6, m('techo') + 1.6)} color={NARANJA} rotulo="Agencias" c={c} dec={0} />
          </g>
        )}
        <Letrero x={890} y={790} texto="Subió la exigencia" id={ID} op={e1(t, m('exigencia'))} />
      </Toma>
    </Lienzo>
  );
};
