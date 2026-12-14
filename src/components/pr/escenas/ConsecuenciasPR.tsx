import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Balanza, platos, Brujula, Candado, Flujo, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Evalúa las consecuencias.
 * Toma 1: una balanza «si lo hago / si no lo hago»: no responder a un cliente la hunde («lo pierdes»); no ordenar las
 *         carpetas no la mueve («no pasa nada»). Esa diferencia es la brújula.
 * Toma 2: la reunión que confirma el presupuesto abre tres candados: diseño, pauta y contenido.
 * Toma 3: la propuesta a la cuenta más grande del mes sube al primer lugar con máxima prioridad.
 */

const ID = 'pr04', P = 'pr-consecuencias';

export const ConsecuenciasPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Evalúa las consecuencias'], [m('preg'), '¿Qué pasa si lo hago y si no?'], [m('brujula'), 'Tu brújula'],
    [m('destraban'), 'Tareas que destraban otras'], [m('positivas'), 'Máxima prioridad'],
  ];
  // La balanza se hunde con el cliente y vuelve a cero con las carpetas.
  const inc = t < m('cliente') ? 0 : t < m('carpetas') ? lerp(0, 0.9, sm(t, m('cliente') + 0.4, m('cliente') + 1.6)) : lerp(0.9, 0, sm(t, m('carpetas') + 0.3, m('carpetas') + 1.6));
  const BX = 600, BY = 330, BL = 600;
  const pl = platos(BX, BY, BL, inc);
  const abre = (k: number) => sm(t, m('libera') + 0.5 * k, m('libera') + 0.5 * k + 0.8);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Evalúa las consecuencias">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la balanza de consecuencias */}
      <Toma t={t} a={0} b={m('impacto') + 1.3}>
        <Balanza x={BX} y={BY} largo={BL} inc={inc} c={c} op={e1(t, m('evaluar'))} colorI={AZUL_M} colorD={ROSA} />
        <g opacity={e1(t, m('preg'))}>
          <Txt f="a" x={pl.i[0]} y={pl.i[1] + 80} textAnchor="middle" fontSize={26} fill={c.texto} peso={700}>Si lo hago</Txt>
          <Txt f="a" x={pl.d[0]} y={pl.d[1] + 80} textAnchor="middle" fontSize={26} fill={c.texto} peso={700}>Si no lo hago</Txt>
        </g>
        {t >= m('cliente') && t < m('carpetas') && (
          <g opacity={e1(t, m('cliente'))}>
            <Ficha x={pl.d[0] - 130} y={pl.d[1] - 100} w={260} h={80} texto="Responder al cliente" c={c} color={ROSA} tam={22} />
            <Letrero x={pl.d[0]} y={pl.d[1] + 140} texto="Puedes perderlo" fondo={ROSA} id={ID} tam={24} op={e1(t, m('cliente') + 1)} />
          </g>
        )}
        {t >= m('carpetas') && t < m('brujula') + 0.5 && (
          <g opacity={e1(t, m('carpetas'))}>
            <Ficha x={pl.d[0] - 130} y={pl.d[1] - 100} w={260} h={80} texto="Ordenar carpetas" c={c} gris tam={22} />
            <Letrero x={pl.d[0]} y={pl.d[1] + 140} texto="No pasa nada" fondo={GRIS} id={ID} tam={24} op={e1(t, m('carpetas') + 1)} />
          </g>
        )}
        {t >= m('brujula') && (
          <g opacity={e1(t, m('brujula'))}>
            <rect x={0} y={150} width={1200} height={700} fill={c.panel} opacity={0.75} />
            <Brujula x={600} y={470} r={150} ang={lerp(-60, 20, sm(t, m('brujula'), m('brujula') + 1.2))} id={ID} />
            <Txt f="a" x={600} y={690} textAnchor="middle" fontSize={30} fill={c.texto} peso={700}>La diferencia de consecuencias</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · la tarea que destraba otras */}
      <Toma t={t} a={m('impacto') + 1.3} b={m('positivas')}>
        <Ficha x={110} y={400} w={360} h={110} texto="Confirmar el presupuesto" c={c} color={NARANJA} tam={26} op={e1(t, m('reunion'))} listo={t >= m('libera')} />
        <Txt f="a" x={290} y={560} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('reunion'))}>Reunión con el cliente</Txt>
        {['Diseño', 'Pauta', 'Contenido'].map((n, k) => (
          <g key={n} opacity={e1(t, m('destraban'))}>
            {t >= m('libera') + 0.5 * k && <Flujo x1={470} y1={455} x2={720} y2={300 + k * 170} t={t} n={4} vel={0.7} arco={30} color={VERDE} r={6} op={0.8} />}
            <Ficha x={760} y={250 + k * 170} w={320} h={96} texto={n} c={c} color={[AZUL_M, ROSA, VERDE][k]} gris={abre(k) < 0.5} tam={28} />
            <Candado x={1110} y={298 + k * 170} s={0.55} cerrado={1 - abre(k)} color={abre(k) < 0.5 ? GRIS : VERDE} />
          </g>
        ))}
        {t < m('reunion') + 1 && <Letrero x={600} y={760} texto="Gran impacto primero" id={ID} op={e1(t, m('impacto') + 1.3)} tam={28} />}
      </Toma>

      {/* 3 · máxima prioridad */}
      <Toma t={t} a={m('positivas')} b={fin + 1}>
        {['Ordenar el correo', 'Ajustar un banner', 'Revisar redes'].map((n, k) => (
          <Ficha key={n} x={350} y={lerp(260 + k * 110, 390 + k * 110, sm(t, m('maxima'), m('maxima') + 1))} w={500} h={84} texto={n} c={c} gris tam={24} op={e1(t, m('positivas'))} />
        ))}
        <g opacity={e1(t, m('cuenta'))} transform={`translate(0 ${lerp(470, 0, sm(t, m('maxima'), m('maxima') + 1))})`}>
          <Ficha x={330} y={240} w={540} h={110} texto="Propuesta a la cuenta más grande" c={c} color={NARANJA} tam={26} />
          <path d="M 900 265 l 12 26 l 28 4 l -20 19 l 5 28 l -25 -13 l -25 13 l 5 -28 l -20 -19 l 28 -4 Z" fill="#fbbf24" />
        </g>
        {t >= m('maxima') && <Letrero x={600} y={770} texto="Máxima prioridad: empieza ya" fondo={NARANJA} id={ID} op={e1(t, m('maxima') + 0.6)} tam={28} />}
      </Toma>
    </Lienzo>
  );
};
