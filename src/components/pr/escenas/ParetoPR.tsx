import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Moneda3D, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * La ley del 80/20.
 * Toma 1: dos barras: «acciones» con su 20 % naranja y «resultados» con su 80 % naranja, unidas por un abanico que
 *         muestra cómo la parte chica de arriba produce la grande de abajo. Diez fichas: dos se encienden.
 * Toma 2: en ventas, dos clientes grandes con su pila de monedas entre ocho chicos; en marketing, dos canales con
 *         barras altas entre varios bajos.
 * Toma 3: la batería de energía de la mañana: si empiezas por lo pequeño se vacía en el correo y los detalles; un lazo
 *         que gira marca el hábito.
 */

const ID = 'pr08', P = 'pr-pareto';

export const ParetoPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'La ley del 80/20'], [m('pareto'), 'Vilfredo Pareto'], [m('pocas'), 'Pocas tareas, casi todo el avance'],
    [m('clientes'), 'En ventas y marketing'], [m('impacto'), 'Lo de mayor impacto primero'], [m('habito'), 'Se vuelve hábito'],
  ];
  const a20 = sm(t, m('veinte'), m('veinte') + 1.2), a80 = sm(t, m('ochenta'), m('ochenta') + 1.2);
  const X0 = 150, BW = 900;
  const bateria = t < m('pequeno') ? 1 : lerp(1, 0.25, sm(t, m('pequeno') + 0.5, m('energia') + 1.5));

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La ley del 80/20">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · las dos barras */}
      <Toma t={t} a={0} b={m('clientes')}>
        <g opacity={e1(t, m('ley'))}>
          <Txt f="a" x={X0} y={250} fontSize={26} fill={c.texto} peso={700}>Acciones</Txt>
          <rect x={X0} y={265} width={BW} height={60} rx={14} fill={c.panel2} />
          <rect x={X0} y={265} width={BW * 0.2 * a20} height={60} rx={14} fill={NARANJA} />
          <Txt f="a" x={X0 + BW * 0.1} y={306} textAnchor="middle" fontSize={28} fill="#fff" peso={700} opacity={a20}>20 %</Txt>
          <Txt f="a" x={X0} y={500} fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('ochenta'))}>Resultados</Txt>
          <rect x={X0} y={515} width={BW} height={60} rx={14} fill={c.panel2} opacity={e1(t, m('ochenta'))} />
          <rect x={X0} y={515} width={BW * 0.8 * a80} height={60} rx={14} fill={NARANJA} />
          <Txt f="a" x={X0 + BW * 0.4} y={556} textAnchor="middle" fontSize={28} fill="#fff" peso={700} opacity={a80}>80 %</Txt>
          {a80 > 0 && <path d={`M ${X0} 325 L ${X0 + BW * 0.2} 325 L ${X0 + BW * 0.8 * a80} 515 L ${X0} 515 Z`} fill={NARANJA} opacity={0.18 * a80} />}
        </g>
        {t >= m('pareto') && t < m('pocas') && <Letrero x={600} y={420} texto="Vilfredo Pareto · hace más de un siglo" fondo={AZUL_M} id={ID} op={e1(t, m('pareto'))} tam={24} />}
        {t >= m('pocas') && Array.from({ length: 10 }, (_, k) => (
          <rect key={k} x={X0 + k * 92} y={650} width={78} height={110} rx={12} fill={k < 2 ? NARANJA : c.panel2} opacity={e1(t, m('pocas') + 0.08 * k)} />
        ))}
        {t >= m('pocas') && <Txt f="a" x={600} y={810} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('pocas') + 1)}>Dos de cada diez tareas mueven casi todo</Txt>}
      </Toma>

      {/* 2 · clientes y canales */}
      <Toma t={t} a={m('clientes')} b={m('impacto')}>
        <g opacity={e1(t, m('clientes'))}>
          <Txt f="a" x={330} y={230} textAnchor="middle" fontSize={28} fill={c.texto} peso={700}>Ventas · clientes</Txt>
          {Array.from({ length: 10 }, (_, k) => {
            const grande = k === 2 || k === 6;
            const x = 110 + (k % 5) * 110, y = k < 5 ? 430 : 650;
            return (
              <g key={k}>
                <Persona id={ID} x={x} y={y} s={grande ? 0.62 : 0.42} cuerpo={grande ? NARANJA : GRIS} />
                {grande && [0, 1, 2, 3].map((j) => <Moneda3D key={j} x={x + 38} y={y - 12 - j * 14} r={14} />)}
              </g>
            );
          })}
        </g>
        <g opacity={e1(t, m('campanas'))}>
          <Txt f="a" x={900} y={230} textAnchor="middle" fontSize={28} fill={c.texto} peso={700}>Marketing · canales</Txt>
          {[0.15, 0.85, 0.2, 0.1, 0.7, 0.12].map((v, k) => (
            <rect key={k} x={710 + k * 66} y={680 - 380 * v * sm(t, m('campanas'), m('campanas') + 1.4)} width={48} height={380 * v * sm(t, m('campanas'), m('campanas') + 1.4)} rx={8} fill={v > 0.5 ? NARANJA : GRIS} />
          ))}
          <Txt f="a" x={900} y={730} textAnchor="middle" fontSize={22} fill={c.tenue}>Contactos por canal</Txt>
        </g>
      </Toma>

      {/* 3 · la energía de la mañana */}
      <Toma t={t} a={m('impacto')} b={fin + 1}>
        <g opacity={e1(t, m('impacto'))}>
          <rect x={150} y={250} width={150} height={360} rx={22} fill={c.panel2} />
          <rect x={195} y={228} width={60} height={26} rx={8} fill={GRIS} />
          <rect x={164} y={264 + 332 * (1 - bateria)} width={122} height={332 * bateria} rx={14} fill={bateria > 0.5 ? VERDE : ROSA} />
          <Txt f="a" x={225} y={660} textAnchor="middle" fontSize={24} fill={c.texto} peso={600}>Tu mejor energía</Txt>
        </g>
        {t < m('pequeno') && <Ficha x={420} y={360} w={560} h={110} texto="Propuesta de la cuenta grande" c={c} color={NARANJA} tam={28} op={e1(t, m('impacto'))} />}
        {t >= m('pequeno') && ['Ordenar la bandeja', 'Ajustar un detalle visual', 'Responder lo fácil'].map((n, k) => (
          <Ficha key={n} x={420} y={280 + k * 110} w={480} h={88} texto={n} c={c} gris tam={24} op={e1(t, m('pequeno') + 0.6 * k)} />
        ))}
        {t >= m('energia') && t < m('habito') && <Letrero x={660} y={680} texto="Y lo importante no avanza" fondo={ROSA} id={ID} op={e1(t, m('energia'))} tam={26} />}
        {t >= m('habito') && (
          <g opacity={e1(t, m('habito'))} transform={`translate(1000 470) rotate(${t * 60})`}>
            <path d="M 0 -90 A 90 90 0 1 1 -64 -63" stroke={NARANJA} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M -64 -63 l 4 -32 l 26 18 Z" fill={NARANJA} />
          </g>
        )}
        {t >= m('habito') && <Txt f="a" x={1000} y={620} textAnchor="middle" fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('habito'))}>Hábito</Txt>}
      </Toma>
    </Lienzo>
  );
};
