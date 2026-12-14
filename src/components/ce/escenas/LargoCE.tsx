import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Columna, Movil, Visto, Correo, Veces, useMovil, e1, sm, escribe, tono, NARANJA, ROSA, VERDE, AZUL_M, GRIS } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Menos de cien palabras, cuatro oraciones (Gong).
 * Toma 1: respuesta por palabras: 2,3 · 2,6 · 2,0 · 1,6 %; +62 % entre 51–100 y 151–200; que no haya que desplazarse en el teléfono.
 * Toma 2: respuesta por oraciones: 1,9 · 2,3 · 2,9 · 2,7 · 2,3 %; zona de tres y cuatro.
 * Toma 3: el correo de cuatro bloques (personalización, problema, solución, llamado) con el ejemplo del software de mantenimiento.
 */

const ID = 'ce08', P = 'ce-largo';
const BLOQUES = [
  { n: 'Personalización', ej: 'Tu nueva línea de envasado', col: NARANJA, a: 'ref' },
  { n: 'Problema', ej: 'Fallas en planillas: nadie ve el patrón', col: ROSA, a: 'problema' },
  { n: 'Solución', ej: 'Historial en un lugar, con aviso', col: AZUL_M, a: 'solucion' },
  { n: 'Llamado a la acción', ej: '¿Te muestro cómo?', col: VERDE, a: 'simple' },
];

export const LargoCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('palabras'), 'Respuesta según las palabras'], [m('optimo'), 'Bajo cien palabras'], [m('telefono'), 'Sin desplazarse en el teléfono'],
    [m('oraciones'), 'Respuesta según las oraciones'], [m('zona'), 'Tres o cuatro oraciones'], [m('orden'), 'Un orden de cuatro pasos'], [m('ejemplo'), 'Ejemplo: software de mantenimiento'],
  ];
  const optimo = t >= m('optimo') && t < m('telefono');
  const or = m('oraciones');

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El largo del correo">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · palabras */}
      <Toma t={t} a={0} b={m('oraciones')}>
        <rect x={110} y={620} width={580} height={5} rx={2} fill={c.apagado} opacity={e1(t, m('palabras'))} />
        {[
          { r: '<50', v: 2.3, a: 'b50' }, { r: '51–100', v: 2.6, a: 'b100' }, { r: '101–150', v: 2.0, a: 'b150' }, { r: '151–200', v: 1.6, a: 'b200' },
        ].map((b, k) => (
          <Columna key={b.r} x={180 + k * 140} y={620} w={100} hMax={330} valor={b.v} max={3} u={sm(t, m(b.a), m(b.a) + 0.9)} color={k === 1 ? VERDE : k === 3 ? GRIS : NARANJA} rotulo={b.r} c={c} brillo={k === 1 && optimo ? 0.5 + 0.5 * Math.sin(t * 6.3) : 0} />
        ))}
        <Txt f="a" x={400} y={700} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('palabras'))}>palabras del correo · tasa de respuesta</Txt>
        {t >= m('diferencia') && (
          <g opacity={e1(t, m('diferencia'))}>
            <path d="M 320 250 H 600" stroke={VERDE} strokeWidth={5} strokeDasharray="10 8" />
            <Txt x={460} y={230} textAnchor="middle" fontSize={34} fill={VERDE} peso={800}>+62 %</Txt>
          </g>
        )}
        <g opacity={e1(t, m('telefono'))}>
          <Movil x={930} y={400} s={1.05} lineas={7} c={c} />
          <Visto x={1040} y={230} r={30} />
          <Txt f="a" x={930} y={630} textAnchor="middle" fontSize={26} fill={c.texto}>Cabe sin desplazarse</Txt>
        </g>
      </Toma>

      {/* 2 · oraciones */}
      <Toma t={t} a={m('oraciones')} b={m('orden')}>
        {t >= m('zona') && <rect x={515} y={200} width={330} height={420} rx={24} fill={VERDE} opacity={0.12 * e1(t, m('zona'))} />}
        <Txt x={680} y={180} textAnchor="middle" fontSize={28} fill={VERDE} peso={800} opacity={e1(t, m('zona'))}>Zona de mayor respuesta</Txt>
        <rect x={210} y={620} width={800} height={5} rx={2} fill={c.apagado} />
        {[
          { r: '1', v: 1.9 }, { r: '2', v: 2.3 }, { r: '3', v: 2.9 }, { r: '4', v: 2.7 }, { r: '5–6', v: 2.3 },
        ].map((b, k) => (
          <Columna key={b.r} x={290 + k * 160} y={620} w={110} hMax={330} valor={b.v} max={3} u={sm(t, or + 2 + k * 2.4, or + 2.9 + k * 2.4)} color={k === 2 || k === 3 ? VERDE : NARANJA} rotulo={b.r} c={c} />
        ))}
        <Txt f="a" x={610} y={700} textAnchor="middle" fontSize={24} fill={c.tenue}>oraciones del correo · tasa de respuesta</Txt>
      </Toma>

      {/* 3 · el correo en cuatro bloques */}
      <Toma t={t} a={m('orden')} b={fin + 1}>
        <Correo x={150} y={160} w={900} h={540} c={c} asunto={t >= m('ref') ? 'tu nueva línea' : ''} u={sm(t, m('ref'), m('ref') + 1)} op={e1(t, m('orden'))} />
        {BLOQUES.map((b, k) => {
          const y = 290 + k * 98;
          return (
            <g key={b.n} opacity={e1(t, m('orden') + k * 1)}>
              <rect x={180} y={y} width={840} height={80} rx={16} fill={b.col} opacity={0.14} />
              <rect x={180} y={y} width={10} height={80} rx={5} fill={b.col} />
              {!movil && <Txt f="a" x={210} y={y + 48} fontSize={24} fill={b.col} peso={800}>{b.n}</Txt>}
              <Txt f="a" x={movil ? 210 : 460} y={y + 50} fontSize={28} fill={c.texto}>{escribe(b.ej, sm(t, m(b.a), m(b.a) + 1.5))}</Txt>
            </g>
          );
        })}
        <Letrero x={400} y={760} texto="Le Plaisir: cinco líneas como máximo" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('plaisir')) * (1 - e1(t, m('ejemplo')))} />
        <Veces x={900} y={760} texto="< 80 palabras" u={e1(t, m('ochenta'))} tam={34} color={VERDE} />
        <Letrero x={400} y={760} texto="O una sola línea" id={ID} op={e1(t, m('linea'))} />
      </Toma>
    </Lienzo>
  );
};
