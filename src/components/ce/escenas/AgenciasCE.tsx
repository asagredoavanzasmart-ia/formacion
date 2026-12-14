import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Veces, Burbuja, Persona, Engranaje, Flujo, Suelo, useMovil, e1, sm, lerp, azar, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M, num } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Agencias frente a equipos internos (SmartReach).
 * Toma 1: tasa de respuesta por industria, internos frente a agencias, con su ventaja (67–78 %): cerca del doble.
 * Toma 2: Amar G, de Media Matrix: «operamos mejor»; buenos vendedores sobre una máquina rota.
 * Toma 3: las seis disciplinas como engranajes que se encienden uno a uno.
 */

const ID = 'ce15', P = 'ce-agencias';
const IND = [
  { n: 'Profesionales', c: 'Prof.', i: 6.0, a: 10.5, p: 2.3, v: '+75 %', k: 'profesionales' },
  { n: 'Salud', c: 'Salud', i: 5.0, a: 8.5, p: 1.8, v: '+70 %', k: 'salud' },
  { n: 'Financieros', c: 'Finan.', i: 4.0, a: 7.0, p: 1.4, v: '+75 %', k: 'financieros' },
  { n: 'Software', c: 'Soft.', i: 4.5, a: 8.0, p: 1.6, v: '+78 %', k: 'software' },
  { n: 'Comercio', c: 'Com.', i: 4.5, a: 7.5, p: 1.5, v: '+67 %', k: 'comercio' },
];
const DISC = ['Infraestructura de fábrica', 'Verificar y elegir el momento', 'Oferta antes que redacción', 'Medir hasta la reunión', 'Detenerse a propósito', 'Canales coordinados'];

export const AgenciasCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('tabla'), 'Respuesta por industria'], [m('doble'), 'Cerca del doble'], [m('amar') + 1, '«Operamos mejor»'], [m('maquina'), 'Una máquina rota debajo'],
    [m('seis'), 'Seis disciplinas'], [m('truco'), 'Ninguna es un truco'], [m('lider'), '¿Cuál le falta a tu máquina?'],
  ];
  const yb = 600, hM = 330 / 10.5;
  const dAct = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].filter((d) => t >= m(d)).length - 1;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Agencias frente a equipos internos">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · respuesta por industria */}
      <Toma t={t} a={0} b={m('amar') + 1}>
        <g opacity={e1(t, m('tabla'))}>
          <rect x={380} y={146} width={22} height={22} rx={6} fill={GRIS} /><Txt f="a" x={412} y={165} fontSize={24} fill={c.texto}>Equipos internos</Txt>
          <rect x={660} y={146} width={22} height={22} rx={6} fill={NARANJA} /><Txt f="a" x={692} y={165} fontSize={24} fill={c.texto}>Agencias</Txt>
          <rect x={60} y={yb} width={1080} height={5} rx={2} fill={c.apagado} />
        </g>
        {IND.map((d, k) => {
          const x = 160 + k * 220;
          const ui = sm(t, m(d.k), m(d.k) + 0.8), ua = sm(t, m(d.k) + 1.2, m(d.k) + 2);
          if (ui <= 0.01) return null;
          const enFoco = t >= m(d.k) && t < (k < 4 ? m(IND[k + 1].k) : m('doble'));
          return (
            <g key={d.n}>
              <rect x={x - 76} y={yb - d.i * hM * ui} width={66} height={d.i * hM * ui} rx={10} fill={GRIS} />
              <rect x={x + 10} y={yb - d.a * hM * ua} width={66} height={d.a * hM * ua} rx={10} fill={NARANJA} opacity={enFoco ? 0.95 + 0.05 * Math.sin(t * 6.3) : 1} />
              {!movil && <Txt x={x - 43} y={yb - d.i * hM * ui - 12} textAnchor="middle" fontSize={24} fill={c.texto} peso={800}>{num(d.i * ui, 1)}</Txt>}
              {ua > 0.05 && <Txt x={x + 43} y={yb - d.a * hM * ua - 12} textAnchor="middle" fontSize={26} fill={NARANJA} peso={800}>{num(d.a * ua, 1)}</Txt>}
              <Txt f="a" x={x} y={yb + 38} textAnchor="middle" fontSize={24} fill={c.texto}>{movil ? d.c : d.n}</Txt>
              <Txt x={x} y={yb + 84} textAnchor="middle" fontSize={30} fill={VERDE} peso={800} opacity={e1(t, m(d.k) + 2.5)}>{d.v}</Txt>
              {!movil && <Txt f="a" x={x} y={yb + 118} textAnchor="middle" fontSize={22} fill={c.tenue} opacity={e1(t, m(d.k) + 3)}>{num(d.p, 1)} % positivas</Txt>}
            </g>
          );
        })}
        <Veces x={980} y={240} texto="≈2×" u={e1(t, m('doble'))} tam={50} />
      </Toma>

      {/* 2 · operar mejor */}
      <Toma t={t} a={m('amar') + 1} b={m('seis')}>
        <Suelo y={760} isDark={isDark} x0={60} x1={360} />
        <Persona id={ID} x={200} y={758} s={1} cuerpo={ROSA} />
        <Burbuja x={240} y={430} w={700} texto="«No escribimos mejor que nadie, operamos mejor»" u={sm(t, m('amar') + 1, m('amar') + 4)} c={c} id={ID} tam={30} marca />
        <Txt f="a" x={200} y={800} textAnchor="middle" fontSize={24} fill={c.tenue}>Amar G · Media Matrix</Txt>
        {t >= m('maquina') && (
          <g opacity={e1(t, m('maquina'))}>
            <rect x={560} y={560} width={520} height={200} rx={26} fill="#475569" />
            <rect x={820} y={560} width={260} height={200} rx={26} fill="#000" opacity={0.12} />
            <Engranaje x={680} y={660} r={56} t={0} color="#94a3b8" hueco="#475569" />
            <Engranaje x={800} y={670} r={40} t={0} color="#94a3b8" hueco="#475569" />
            <Engranaje x={950} y={655} r={60} t={t * 0.05} color={ROJO_M} hueco="#475569" />
            <path d="M 890 580 L 910 620 L 895 650 L 915 700" stroke="#1f2937" strokeWidth={5} fill="none" />
            {[0, 1, 2].map((k) => { const u = (t * 0.4 + k / 3) % 1; return <circle key={k} cx={1040 + 20 * u + 8 * Math.sin(k + t)} cy={560 - 120 * u} r={14 + 24 * u} fill="#94a3b8" opacity={0.5 * (1 - u)} />; })}
            {[640, 780, 920].map((x, k) => <Persona key={x} id={ID} x={x} y={558} s={0.62} cuerpo={[NARANJA, AZUL_M, VERDE][k]} pelo={['#2b1a12', '#5b3a1e', '#2b1a12'][k]} />)}
            <Txt f="a" x={820} y={800} textAnchor="middle" fontSize={26} fill={c.texto}>Buenos vendedores, máquina rota</Txt>
          </g>
        )}
      </Toma>

      {/* 3 · seis disciplinas */}
      <Toma t={t} a={m('seis')} b={fin + 1}>
        {DISC.map((d, k) => {
          const x = 280 + (k % 3) * 320, y = 290 + Math.floor(k / 3) * 250;
          const on = t >= m(`d${k + 1}`);
          return (
            <g key={d} opacity={e1(t, m('seis') + k * 0.1)}>
              <Engranaje x={x} y={y} r={66} t={on ? t * (k % 2 ? -1 : 1) : 0} color={on ? [NARANJA, ROSA, AZUL_M, VERDE, '#f5b83d', '#7c3aed'][k] : GRIS} hueco={c.panel} />
              <Txt x={x} y={y + 12} textAnchor="middle" fontSize={30} fill="#fff" peso={800}>{k + 1}</Txt>
              <Txt f="a" x={x} y={y + 110} textAnchor="middle" fontSize={22} fill={on ? c.texto : c.tenue}>{d}</Txt>
            </g>
          );
        })}
        {t >= m('d6') + 1 && [0, 1, 3, 4].map((k) => {
          const x = 280 + (k % 3) * 320, y = 290 + Math.floor(k / 3) * 250;
          return <Flujo key={k} x1={x + 70} y1={y} x2={x + 250} y2={y} t={t} n={3} vel={0.6} arco={20} color={NARANJA} r={6} op={e1(t, m('d6') + 1)} />;
        })}
        {dAct >= 0 && t < m('truco') && <Letrero x={600} y={800} texto={DISC[dAct]} id={ID} op={1} tam={28} />}
        {t >= m('truco') && t < m('lider') && <Letrero x={600} y={800} texto="Ninguna es un truco: se aprenden" id={ID} fondo={c.panel} color={c.texto} tam={28} op={e1(t, m('truco'))} />}
        {t >= m('lider') && <Letrero x={600} y={800} texto="¿Cuál le falta a tu máquina?" id={ID} tam={28} op={e1(t, m('lider'))} />}
      </Toma>
    </Lienzo>
  );
};
