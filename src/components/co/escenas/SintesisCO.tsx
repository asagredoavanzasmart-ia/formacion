import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Burbuja, Diana, Calendario, Medidor, Escudo, Grua, Contrato, Visto, Suelo, e1, sm, ventana, lerp, escribe, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, TEAL } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * Síntesis: la oferta en una frase.
 * Toma 1: cinco casilleros con su dibujo (a quién, resultado, plazo, esfuerzo, garantía) que se encienden al nombrarse.
 * Toma 2: la frase del ejemplo de las grúas se escribe; cada tramo enciende su casillero; la grúa trabaja al costado.
 * Toma 3: dolor real, avances rápidos y riesgo compartido: el «lo tengo que pensar» estalla y se firma el trato.
 */

const ID = 'co09', P = 'co-sintesis';

const CAS: [string, string, string][] = [['quien', 'A quién', AZUL_M], ['resultado', 'Resultado', ROSA], ['plazo', 'Plazo', VIOLETA], ['esfuerzo', 'Esfuerzo', TEAL], ['garantia', 'Garantía', VERDE]];
const LINEAS: [string, string, number][] = [
  ['centros', 'Ayudamos a centros de distribución', 0],
  ['centros', 'a despachar a tiempo,', 1],
  ['gruas', 'con el 98 % de sus grúas disponibles en 90 días;', 2],
  ['llevamos', 'llevamos la mantención y los repuestos,', 3],
  ['descontamos', 'y descontamos cada hora bajo la meta.', 4],
];

export const SintesisCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('frase'), 'Cabe en una frase'], [m('quien'), 'Cinco piezas'], [m('ejemplo'), 'Ejemplo: grúas horquilla'], [m('real'), 'Dolor real, avances, riesgo'], [m('desaparece'), 'Y la duda desaparece'],
  ];
  const ini = (k: number) => m(LINEAS[k][0]) + (k === 1 ? 1.4 : 0);
  const enc = (k: number) => (t >= m('ejemplo') ? (LINEAS.some(([, , i], j) => i === k && t >= ini(j) + 0.4) || (k === 2 && t >= m('gruas') + 1) ? 1 : 0.35) : e1(t, m(CAS[k][0])));
  const revienta = sm(t, m('desaparece') - 0.1, m('desaparece') + 0.5);

  const Casillero: React.FC<{ k: number; x: number; y: number; s: number }> = ({ k, x, y, s }) => {
    const [, l, col] = CAS[k];
    const on = enc(k);
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={t >= m(CAS[k][0]) ? 0.35 + 0.65 * on : 0}>
        <rect x={-95} y={-110} width={190} height={220} rx={22} fill={c.panel} style={sombra(c.sombra, 4, 10)} />
        <rect x={-95} y={70} width={190} height={40} rx={20} fill={col} />
        <Txt f="a" x={0} y={100} textAnchor="middle" fontSize={26} fill="#fff">{l}</Txt>
        {k === 0 && <Persona id={ID} x={0} y={40} s={0.5} cuerpo={AZUL_M} corbata />}
        {k === 1 && <Diana x={0} y={-20} r={52} />}
        {k === 2 && <Calendario x={0} y={-20} s={0.55} marcados={9} />}
        {k === 3 && <Medidor x={0} y={10} r={60} v={0.2} color={TEAL} c={c} />}
        {k === 4 && <Escudo x={0} y={-20} s={0.8} />}
      </g>
    );
  };

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Tu oferta en una frase">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 y 2 · los casilleros y la frase del ejemplo */}
      <Toma t={t} a={0} b={m('real')} cy={480}>
        {CAS.map((_, k) => {
          const sube = sm(t, m('ejemplo'), m('ejemplo') + 1);
          return <Casillero key={k} k={k} x={160 + k * 220} y={lerp(450, 250, sube)} s={lerp(1, 0.72, sube)} />;
        })}
        {t >= m('frase') && t < m('quien') + 0.5 && <rect x={60} y={600} width={1080 * sm(t, m('frase'), m('frase') + 0.8)} height={10} rx={5} fill={`url(#${ID}-marca)`} />}
        {t >= m('ejemplo') && (
          <g opacity={e1(t, m('ejemplo'))}>
            <rect x={70} y={410} width={820} height={390} rx={24} fill={c.panel} style={sombra(c.sombra, 6, 14)} />
            <rect x={70} y={410} width={14} height={390} rx={7} fill={`url(#${ID}-marca)`} />
            {LINEAS.map(([, l, k], j) => (
              <Txt key={j} f="a" x={110} y={474 + j * 70} fontSize={29} fill={CAS[k][2]}>{escribe(l, sm(t, ini(j), ini(j) + 1.6))}</Txt>
            ))}
            <Grua x={1020} y={790} s={0.62} alza={0.5 + 0.5 * Math.sin(t * 1.4)} />
          </g>
        )}
      </Toma>

      {/* 3 · la duda desaparece */}
      <Toma t={t} a={m('real')} b={fin + 1} cy={480}>
        <Suelo y={792} isDark={isDark} x0={300} x1={900} />
        {[['Dolor real', ROSA], ['Avances rápidos', VIOLETA], ['Riesgo compartido', VERDE]].map(([l, col], k) => (
          <Letrero key={l} x={240 + k * 360} y={200} texto={l} fondo={col} id={ID} tam={28} op={e1(t, m('real') + 1.2 * k)} />
        ))}
        <Persona id={ID} x={760} y={790} s={0.95} cuerpo={AZUL_M} corbata />
        {revienta < 1 && (
          <g opacity={1 - revienta} transform={`translate(${560} ${500}) scale(${1 + 0.3 * revienta}) translate(-560 -500)`}>
            <Burbuja x={720} y={590} w={420} texto="Lo tengo que pensar…" u={sm(t, m('real'), m('real') + 1)} c={c} lado="der" id={ID} />
          </g>
        )}
        {revienta > 0 && revienta < 1 && [0, 1, 2, 3, 4, 5].map((k) => { const a = (k * Math.PI) / 3; return <circle key={k} cx={560 + Math.cos(a) * 160 * revienta} cy={510 + Math.sin(a) * 90 * revienta} r={10} fill={NARANJA} opacity={1 - revienta} />; })}
        {t >= m('desaparece') && (
          <g opacity={e1(t, m('desaparece') + 0.3)}>
            <Contrato x={420} y={560} s={0.9} firma={sm(t, m('desaparece') + 0.5, m('desaparece') + 1.8)} />
            <Visto x={520} y={430} r={30} op={e1(t, m('desaparece') + 1.6)} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
