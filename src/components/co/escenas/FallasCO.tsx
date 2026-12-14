import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Burbuja, Hoja, Diana, Pieza, Monitor, Medidor, Visto, e1, sm, ventana, lerp, escribe, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, TEAL, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * Cada falla, una pieza de la oferta.
 * Toma 1: la lista de por qué fallaría; el puente hacia el resultado con tres huecos (las tres dudas).
 * Toma 2: software de mantenimiento: dos objeciones en burbujas; cada una se vuelve una pieza que tapa un hueco.
 * Toma 3: el formato: por ti, contigo, te enseño; el medidor de esfuerzo baja cuanto más se hace por el cliente.
 */

const ID = 'co05', P = 'co-fallas';

const DUDAS: [string, string, string][] = [['confia', '¿Confío', 'en ti?'], ['implementar', '¿Podremos', 'implementarlo?'], ['metodo', '¿Funciona', 'en mi caso?']];
const PIEZAS: [string, string, string][] = [['historial', 'Historial cargado', AZUL_M], ['capacitas', 'Capacitación en planta', VIOLETA], ['clave', 'Usuario clave', TEAL]];
const FORM: [string, string][] = [['porti', 'Lo hago por ti'], ['contigo', 'Lo hago contigo'], ['ensenas', 'Te enseño']];

export const FallasCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('anotar'), '¿Por qué fallaría?'], [m('resolver'), 'Resuélvelo dentro de la oferta'], [m('tres'), 'Tres dudas de fondo'], [m('escucha'), 'Ejemplo: software de mantenimiento'],
    [m('pieza'), 'Cada objeción, una pieza'], [m('formato'), 'El formato'], [m('esfuerzo'), 'Menos esfuerzo percibido'],
  ];
  const HX = [360, 600, 840];
  // Formato elegido en cada momento (0 por ti, 1 contigo, 2 te enseño) y esfuerzo resultante.
  const esf = [0.18, 0.52, 0.88];
  const EV: [number, number][] = [[m('porti'), 0], [m('contigo'), 1], [m('ensenas'), 2], [m('esfuerzo'), 0]];
  let vEsf = esf[0];
  for (const [tt, k] of EV) vEsf = lerp(vEsf, esf[k], sm(t, tt, tt + 0.8));
  const selN = EV.filter(([tt]) => t >= tt).pop()?.[1] ?? 0;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Cada falla, una pieza de la oferta">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la lista y el puente con tres huecos */}
      <Toma t={t} a={0} b={m('escucha')} cy={480}>
        {ventana(t, m('anotar'), m('tres')) > 0.01 && (
          <g opacity={ventana(t, m('anotar'), m('tres'))}>
            <Hoja x={600} y={430} w={300} h={360} lineas={0} />
            <Txt f="a" x={600} y={300} textAnchor="middle" fontSize={28} fill="#374151">¿Por qué fallaría?</Txt>
            {['Sin tiempo', 'Equipo sin práctica', 'Mala experiencia'].map((l, k) => (
              <Txt key={l} f="a" x={480} y={370 + k * 70} fontSize={26} fill="#64748b">{escribe('· ' + l, sm(t, m('anotar') + 0.6 + k * 0.8, m('anotar') + 1.4 + k * 0.8))}</Txt>
            ))}
            {t >= m('resolver') && <Visto x={740} y={560} r={30} op={e1(t, m('resolver'))} />}
          </g>
        )}
        {t >= m('tres') && (
          <g opacity={e1(t, m('tres'))}>
            <Persona id={ID} x={150} y={540} s={0.62} cuerpo={AZUL_M} corbata />
            <Diana x={1080} y={460} r={56} />
            {[[190, 260], [440, 520], [680, 760], [920, 1040]].map(([a, b]) => <rect key={a} x={a} y={540} width={b - a} height={26} rx={8} fill={c.apagado} />)}
            {DUDAS.map(([n, l1, l2], k) => {
              const op = e1(t, m(n));
              return (
                <g key={n} opacity={op}>
                  <rect x={HX[k] - 100} y={600} width={200} height={10} rx={5} fill={ROSA} opacity={0.35 + 0.25 * Math.sin(t * 3 + k)} />
                  <Txt f="a" x={HX[k]} y={670} textAnchor="middle" fontSize={28} fill={c.texto}>{l1}</Txt>
                  <Txt f="a" x={HX[k]} y={706} textAnchor="middle" fontSize={28} fill={c.texto}>{l2}</Txt>
                </g>
              );
            })}
          </g>
        )}
      </Toma>

      {/* 2 · objeciones que se vuelven piezas */}
      <Toma t={t} a={m('escucha')} b={m('formato')} cy={480}>
        <Monitor x={260} y={500} w={280} h={170} s={1}>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={24} y={28 + k * 34} width={k % 2 ? 150 : 200} height={14} rx={7} fill="#334155" />)}
          <circle cx={240} cy={130} r={18} fill={NARANJA} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
        </Monitor>
        <Txt f="a" x={260} y={550} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('escucha'))}>Software de mantenimiento</Txt>
        <Persona id={ID} x={1040} y={560} s={0.7} cuerpo={AZUL_M} corbata />
        {ventana(t, m('cargar') - 0.5, m('pieza') + 0.5) > 0.01 && (
          <g opacity={ventana(t, m('cargar') - 0.5, m('pieza') + 0.5)}>
            <Burbuja x={480} y={170} w={460} texto="Mi equipo no va a cargar los datos." u={sm(t, m('cargar') - 0.6, m('cargar') + 1)} c={c} lado="der" id={ID} />
            {t >= m('nadie') - 0.8 && <Burbuja x={480} y={320} w={460} texto="Ya tuvimos otro sistema y nadie lo usó." u={sm(t, m('nadie') - 0.8, m('nadie') + 0.8)} c={c} lado="der" id={ID} />}
          </g>
        )}
        {t >= m('pieza') && (
          <g opacity={e1(t, m('pieza'))}>
            <rect x={460} y={590} width={660} height={200} rx={22} fill={c.panel2} />
            {PIEZAS.map(([n, l, col], k) => {
              const u = sm(t, m(n), m(n) + 0.9);
              const x = 570 + k * 220;
              return (
                <g key={n}>
                  <rect x={x - 58} y={612} width={116} height={116} rx={14} fill={c.apagado} opacity={1 - u} />
                  <Pieza x={x} y={lerp(470, 670, u)} w={110} color={col} op={u} rot={lerp(-20, 0, u)} />
                  <Txt f="a" x={x} y={770} textAnchor="middle" fontSize={22} fill={c.texto} opacity={u}>{l}</Txt>
                </g>
              );
            })}
          </g>
        )}
      </Toma>

      {/* 3 · el formato y el esfuerzo */}
      <Toma t={t} a={m('formato')} b={fin + 1} cy={470}>
        {FORM.map(([n, l], k) => {
          const op = e1(t, m(n));
          const on = selN === k && t >= m('porti');
          const x = 260 + k * 340;
          return op < 0.01 ? null : (
            <g key={n} opacity={op} transform={`translate(${x} ${300 - (on ? 14 : 0)})`}>
              <rect x={-150} y={-70} width={300} height={140} rx={22} fill={on ? NARANJA : c.panel} style={sombra(c.sombra, on ? 8 : 4, 14)} />
              <Txt f="a" x={0} y={10} textAnchor="middle" fontSize={30} fill={on ? '#fff' : c.texto}>{l}</Txt>
            </g>
          );
        })}
        <Txt f="a" x={600} y={190} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('formato'))}>Esfuerzo del cliente: menos ← → más</Txt>
        {t >= m('porti') && (
          <g opacity={e1(t, m('porti'))}>
            <Medidor x={600} y={660} r={140} v={vEsf} color={vEsf < 0.4 ? VERDE : vEsf < 0.7 ? NARANJA : ROSA} c={c} />
            <Txt f="a" x={600} y={720} textAnchor="middle" fontSize={28} fill={c.texto}>Esfuerzo que percibe</Txt>
          </g>
        )}
        <Letrero x={600} y={800} texto="Más hecho por ti, menos razones para dudar" id={ID} tam={28} op={e1(t, m('esfuerzo'))} />
      </Toma>
    </Lienzo>
  );
};
