import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Burbuja, Suelo, Hoja, Cruz, Contrato, Mesa, Diana, Escudo, Calendario, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VIOLETA, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * Portada: «lo tengo que pensar» no es el precio, son dudas. Qué no es una oferta (promoción, descuento, tu
 * servicio) y qué es: el trato que pones sobre la mesa con cuatro piezas (resultado, camino, plazo, riesgo).
 */

const ID = 'co01', P = 'co-portada';

export const PortadaCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0, '«Lo tengo que pensar»'], [m('precio'), 'Casi nunca es el precio'], [m('dudas'), 'Son dudas sin despejar'], [m('construir'), 'Construye tu oferta'],
    [m('promocion'), 'No es promoción ni descuento'], [m('servicio'), 'Tampoco es tu servicio'], [m('ofrecer'), 'Ofrecer: poner delante'],
    [m('mesa'), 'El trato sobre la mesa'], [m('riesgo'), 'Un riesgo que asumes tú'],
  ];
  const pieza = (n: string) => e1(t, m(n));
  const lleva = sm(t, m('ofrecer') + 0.3, m('ofrecer') + 2.2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Crea tu oferta B2B">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el cliente que lo tiene que pensar */}
      <Toma t={t} a={0} b={m('construir')} cy={520}>
        <Suelo y={772} isDark={isDark} />
        <Persona id={ID} x={330} y={770} s={0.95} />
        <Persona id={ID} x={860} y={770} s={0.95} cuerpo={AZUL_M} corbata ojos={1 - 0.6 * sm(t, m('dudas'), m('dudas') + 0.6)} />
        <Burbuja x={600} y={230} w={440} texto="Lo tengo que pensar…" u={sm(t, m('pensar') - 0.4, m('pensar') + 1.2)} c={c} lado="der" id={ID} />
        {t >= m('precio') && (
          <g opacity={e1(t, m('precio'))}>
            <g transform="translate(330 400) rotate(-8)">
              <path d="M -90 -40 H 50 L 90 0 L 50 40 H -90 Q -104 40 -104 26 V -26 Q -104 -40 -90 -40 Z" fill={GRIS} style={sombra(c.sombra, 3, 6)} />
              <circle cx={58} cy={0} r={9} fill="#fff" />
              <Txt x={-26} y={12} textAnchor="middle" fontSize={34} fill="#fff">$ Precio</Txt>
            </g>
            <Cruz x={430} y={350} r={30} op={e1(t, m('precio') + 0.7)} />
          </g>
        )}
        {t >= m('dudas') && [0, 1, 2].map((k) => {
          const a = t * 1.4 + (k * Math.PI * 2) / 3;
          return <Txt key={k} x={860 + Math.cos(a) * 110} y={560 + Math.sin(a) * 40} textAnchor="middle" fontSize={54} fill={ROSA} opacity={e1(t, m('dudas') + 0.2 * k)}>?</Txt>;
        })}
        <Letrero x={860} y={820} texto="Dudas sin despejar" fondo={ROSA} id={ID} tam={28} op={e1(t, m('dudas') + 0.4)} />
      </Toma>

      {/* 2 · lo que no es una oferta */}
      <Toma t={t} a={m('construir')} b={m('mesa')} cy={480}>
        <Letrero x={600} y={190} texto="Tu oferta B2B" id={ID} tam={40} op={e1(t, m('construir'))} />
        {t >= m('promocion') && (
          <g opacity={e1(t, m('promocion'))}>
            <g transform={`translate(330 ${400 + 6 * Math.sin(t * 2)}) rotate(-10)`}>
              <path d="M -100 -50 H 60 L 104 0 L 60 50 H -100 Q -116 50 -116 34 V -34 Q -116 -50 -100 -50 Z" fill={ROSA} style={sombra(c.sombra, 3, 6)} />
              <circle cx={68} cy={0} r={10} fill="#fff" />
              <Txt x={-24} y={16} textAnchor="middle" fontSize={46} fill="#fff">−20 %</Txt>
            </g>
            <Txt f="a" x={330} y={530} textAnchor="middle" fontSize={30} fill={c.texto}>Promoción o descuento</Txt>
            <Cruz x={450} y={330} r={32} op={e1(t, m('promocion') + 0.8)} />
          </g>
        )}
        {t >= m('servicio') && (
          <g opacity={e1(t, m('servicio'))}>
            <Hoja x={870} y={400} w={170} h={210} lineas={7} />
            <Txt f="a" x={870} y={555} textAnchor="middle" fontSize={30} fill={c.texto}>Tu servicio</Txt>
            <Cruz x={970} y={310} r={32} op={e1(t, m('servicio') + 0.8)} />
          </g>
        )}
        {t >= m('ofrecer') && (
          <g opacity={e1(t, m('ofrecer'))}>
            <Letrero x={600} y={630} texto="Ofrecer = poner delante" fondo={VIOLETA} id={ID} tam={30} />
            <Persona id={ID} x={250} y={840} s={0.6} />
            <Persona id={ID} x={950} y={840} s={0.6} cuerpo={AZUL_M} corbata />
            <Contrato x={lerp(320, 860, lleva)} y={745 - 30 * Math.sin(Math.PI * lleva)} s={0.42} rot={lerp(-8, 6, lleva)} />
          </g>
        )}
      </Toma>

      {/* 3 · el trato sobre la mesa */}
      <Toma t={t} a={m('mesa')} b={fin + 1} cy={500}>
        <Suelo y={716} isDark={isDark} x0={100} x1={1100} />
        <Mesa x={600} y={600} w={520} alto={104} isDark={isDark} op={e1(t, m('mesa'))} />
        <Persona id={ID} x={190} y={714} s={1.35} />
        <Persona id={ID} x={1010} y={714} s={1.35} cuerpo={AZUL_M} corbata />
        <Letrero x={600} y={330} texto="El trato" id={ID} tam={34} op={e1(t, m('mesa') + 0.3)} />
        {[['resultado', 'Resultado', 390], ['camino', 'Camino', 530], ['plazo', 'Plazo', 670], ['riesgo', 'Riesgo', 810]].map(([n, r, x]) => (
          <Txt key={n as string} f="a" x={x as number} y={428} textAnchor="middle" fontSize={28} fill={c.texto} opacity={pieza(n as string)}>{r as string}</Txt>
        ))}
        {t >= m('resultado') && <g transform={`translate(0 ${(1 - pieza('resultado')) * -60})`}><Diana x={390} y={520} r={46} u={sm(t, m('resultado') + 0.2, m('resultado') + 0.9)} op={pieza('resultado')} /></g>}
        {t >= m('camino') && (
          <g opacity={pieza('camino')}>
            <path d="M 486 560 C 510 470 550 590 574 488" stroke={VIOLETA} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - sm(t, m('camino'), m('camino') + 0.8))} />
            <circle cx={486} cy={560} r={10} fill={VIOLETA} /><circle cx={574} cy={488} r={12} fill={NARANJA} />
          </g>
        )}
        {t >= m('plazo') && <Calendario x={670} y={520} s={0.46} marcados={Math.min(14, Math.floor((t - m('plazo')) * 6))} op={pieza('plazo')} />}
        {t >= m('riesgo') && <Escudo x={810} y={520} s={0.78} op={pieza('riesgo')} visto={sm(t, m('riesgo') + 0.3, m('riesgo') + 1)} />}
        {t >= m('riesgo') && <Escudo x={190} y={640} s={0.42} op={e1(t, m('riesgo') + 0.8)} visto={1} />}
        <Letrero x={190} y={790} texto="Lo asumes tú" id={ID} tam={26} op={e1(t, m('riesgo') + 1)} />
      </Toma>
    </Lienzo>
  );
};
