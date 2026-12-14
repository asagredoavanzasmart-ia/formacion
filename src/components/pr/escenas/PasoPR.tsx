import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Contrato, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Avanza paso a paso.
 * Toma 1: un camino que se pierde en la niebla; la persona solo ve iluminado el tramo siguiente.
 * Toma 2: la campaña completa como un bloque enorme (estrategia, piezas, pauta, medición) que se separa en tramos y se
 *         completan uno tras otro.
 * Toma 3: una venta compleja como piedras sobre un río hasta el contrato: hoy solo se pisa la siguiente reunión; la
 *         barra de avance se va llenando.
 */

const ID = 'pr11', P = 'pr-paso';
const TRAMOS = ['Estrategia', 'Piezas', 'Pauta', 'Medición'];

export const PasoPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Una tarea que intimida'], [m('avanza'), 'Avanza paso a paso'], [m('campana'), 'Una campaña completa'],
    [m('alcanzable'), 'Cada tramo es alcanzable'], [m('venta'), 'En una venta compleja'], [m('acumulando'), 'El avance se acumula'],
  ];
  const separa = sm(t, m('estrategia') - 1, m('estrategia') + 0.6);
  const hecho = (k: number) => t >= m('estrategia') + 1.5 * k + 0.8;
  const pisa = sm(t, m('reunion'), m('reunion') + 1.4);
  const acum = sm(t, m('acumulando'), m('acumulando') + 2.5);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Avanza paso a paso">
      <defs><linearGradient id={`${ID}-niebla`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={c.panel} stopOpacity={0} /><stop offset="0.45" stopColor={c.panel} stopOpacity={0.95} /></linearGradient></defs>
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el camino en la niebla */}
      <Toma t={t} a={0} b={m('campana')}>
        <path d="M 560 820 C 520 700 760 640 680 540 C 600 440 760 380 700 260" stroke={GRIS} strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.55} />
        <path d="M 560 820 C 520 700 760 640 680 540" stroke={NARANJA} strokeWidth={70} fill="none" strokeLinecap="round" opacity={e1(t, m('tramo'))} strokeDasharray={380} strokeDashoffset={380 * (1 - sm(t, m('tramo'), m('tramo') + 1.2))} />
        <rect x={100} y={150} width={1000} height={440} fill={`url(#${ID}-niebla)`} opacity={lerp(0.3, 1, sm(t, m('camino'), m('camino') + 1))} />
        <Persona id={ID} x={470} y={820} s={0.9} cuerpo={AZUL_M} />
        {t >= m('intimidar') && t < m('avanza') && <Letrero x={830} y={760} texto="Todo el camino de una vez" fondo={GRIS} id={ID} op={e1(t, m('intimidar'))} tam={24} />}
        {t >= m('tramo') && <Letrero x={880} y={620} texto="Solo el siguiente tramo" fondo={NARANJA} id={ID} op={e1(t, m('tramo') + 0.6)} tam={26} />}
      </Toma>

      {/* 2 · la campaña en tramos */}
      <Toma t={t} a={m('campana')} b={m('venta')}>
        {TRAMOS.map((n, k) => {
          const x = lerp(300 + k * 150, 130 + k * 245, separa), w = lerp(150, 225, separa);
          return (
            <g key={n} opacity={e1(t, m('campana') + 0.3 * k)}>
              <rect x={x} y={lerp(300, 380, separa)} width={w} height={lerp(400, 200, separa)} rx={18} fill={hecho(k) && separa > 0.9 ? VERDE : [AZUL_M, ROSA, NARANJA, GRIS][k]} opacity={0.9} />
              <Txt f="a" x={x + w / 2} y={lerp(500, 490, separa)} textAnchor="middle" fontSize={24} fill="#fff" peso={700}>{n}</Txt>
            </g>
          );
        })}
        {t >= m('imposible') && t < m('estrategia') - 0.5 && <Letrero x={600} y={760} texto="Todo junto parece imposible" fondo={GRIS} id={ID} op={e1(t, m('imposible'))} tam={26} />}
        {t >= m('alcanzable') && <Letrero x={600} y={680} texto="Un tramo a la vez" fondo={VERDE} id={ID} op={e1(t, m('alcanzable'))} tam={26} />}
      </Toma>

      {/* 3 · la venta compleja como piedras en el río */}
      <Toma t={t} a={m('venta')} b={fin + 1}>
        <rect x={100} y={470} width={1000} height={160} rx={30} fill={AZUL_M} opacity={0.2 * e1(t, m('venta'))} />
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse key={k} cx={220 + k * 175} cy={550} rx={62} ry={24} fill={k < 1 + pisa ? VERDE : GRIS} opacity={e1(t, m('venta') + 0.2 * k)} />
        ))}
        <Contrato x={1060} y={460} s={0.7} firma={0} op={e1(t, m('venta'))} titulo="Contrato" />
        <Persona id={ID} x={lerp(220, 395, pisa)} y={540} s={0.7} cuerpo={NARANJA} />
        {t >= m('reunion') && <Letrero x={395} y={680} texto="La siguiente reunión" fondo={NARANJA} id={ID} op={e1(t, m('reunion'))} tam={24} />}
        {t >= m('acumulando') && (
          <g opacity={e1(t, m('acumulando'))}>
            <rect x={250} y={770} width={700} height={30} rx={15} fill={c.panel2} />
            <rect x={250} y={770} width={700 * lerp(0.2, 0.55, acum)} height={30} rx={15} fill={VERDE} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
