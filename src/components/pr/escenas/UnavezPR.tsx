import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Sobre, Calendario, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Maneja cada tarea una sola vez.
 * Toma 1: una ficha que se abre y se cierra sin avanzar (su barra no se mueve) frente a otra que, cada vez que se abre,
 *         suma un tramo real; las acciones reales (borrador, comentario, archivo, detalle) caen en ella.
 * Toma 2: el mismo correo de un cliente abierto tres veces, con tres marcas de reloj; luego las cuatro salidas:
 *         avanzar, delegar, pedir información o cerrar.
 * Toma 3: un bloque en el calendario «resolver tareas» y la mochila de la carga mental que se vacía.
 */

const ID = 'pr19', P = 'pr-unavez';
const SALIDAS = [['Avanzar', VERDE], ['Delegar', AZUL_M], ['Pedir información', NARANJA], ['Cerrar', GRIS]];

export const UnavezPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Una sola vez'], [m('real'), 'Algo real cada vez'], [m('correo'), 'Leer sin decidir'], [m('decide'), 'Decide en el momento'], [m('agenda'), 'Resolver, no mirar'],
  ];
  const aperturas = Math.floor((t - m('real')) / 2.2);
  const avance = Math.min(1, Math.max(0, (aperturas + 1) * 0.22));
  const veces = Math.min(3, Math.max(0, Math.floor((t - m('correo')) / 0.9) + 1));
  const carga = lerp(1, 0.2, sm(t, m('carga'), m('carga') + 1.6));

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Maneja cada tarea una sola vez">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · revisar o avanzar */}
      <Toma t={t} a={0} b={m('correo')}>
        <g opacity={e1(t, m('unavez'))}>
          <Txt f="a" x={330} y={260} textAnchor="middle" fontSize={26} fill={c.tenue} peso={600}>Solo la revisas</Txt>
          <Ficha x={150} y={290} w={360} h={110} texto="Propuesta" c={c} gris avance={0.15} tam={26} rot={2 * Math.sin(t * 3)} />
          <Txt f="a" x={870} y={260} textAnchor="middle" fontSize={26} fill={c.texto} peso={700}>Cada vez, algo real</Txt>
          <Ficha x={690} y={290} w={360} h={110} texto="Propuesta" c={c} color={NARANJA} avance={t >= m('real') ? avance : 0.15} tam={26} />
        </g>
        {t >= m('retrabajo') && t < m('completar') && <Letrero x={600} y={480} texto="Sin retrabajo ni acumulación" fondo={VERDE} id={ID} op={e1(t, m('retrabajo'))} tam={26} />}
        {t >= m('completar') && ['Borrador', 'Comentario', 'Archivo', 'Detalle'].map((n, k) => (
          <Letrero key={n} x={lerp(870 + (k - 1.5) * 130, 870, sm(t, m('completar') + 1 + 1.2 * k, m('completar') + 1.8 + 1.2 * k))} y={lerp(640, 420, sm(t, m('completar') + 1 + 1.2 * k, m('completar') + 1.8 + 1.2 * k))} texto={n} fondo={[AZUL_M, ROSA, VERDE, NARANJA][k]} id={ID} tam={22} op={e1(t, m('completar') + 0.3 * k) * (1 - sm(t, m('completar') + 1.7 + 1.2 * k, m('completar') + 2 + 1.2 * k))} />
        ))}
      </Toma>

      {/* 2 · el correo leído tres veces y las salidas */}
      <Toma t={t} a={m('correo')} b={m('agenda')}>
        <g opacity={e1(t, m('correo'))}>
          <Sobre x={330} y={420} s={1.5} color={AZUL_M} abre={1} />
          {[0, 1, 2].map((k) => k < veces && <Txt key={k} f="u" x={470 + k * 60} y={330} textAnchor="middle" fontSize={40} fill={ROSA} peso={700}>{k + 1}×</Txt>)}
          {t >= m('robando') && <Letrero x={330} y={600} texto="Te está robando tiempo" fondo={ROSA} id={ID} op={e1(t, m('robando'))} tam={24} />}
        </g>
        {t >= m('decide') && SALIDAS.map(([n, col], k) => (
          <Ficha key={n as string} x={700} y={260 + k * 110} w={380} h={88} texto={n as string} c={c} color={col as string} tam={26} op={e1(t, m('opciones') + 0.4 * k)} />
        ))}
      </Toma>

      {/* 3 · agendar para resolver */}
      <Toma t={t} a={m('agenda')} b={fin + 1}>
        <Calendario x={330} y={440} s={1.4} marcados={5} op={e1(t, m('agenda'))} />
        <Letrero x={330} y={620} texto="Bloque: resolver tareas" fondo={NARANJA} id={ID} op={e1(t, m('agenda') + 0.6)} tam={24} />
        {t >= m('carga') && (
          <g opacity={e1(t, m('carga'))}>
            <rect x={760} y={300 + 300 * (1 - carga)} width={240} height={300 * carga} rx={30} fill={GRIS} />
            <rect x={760} y={300} width={240} height={300} rx={30} fill="none" stroke={c.tenue} strokeWidth={6} />
            <Txt f="a" x={880} y={660} textAnchor="middle" fontSize={26} fill={c.texto} peso={600}>Carga mental</Txt>
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
