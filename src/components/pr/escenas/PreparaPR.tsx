import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Hoja, Portatil, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Prepárate a fondo antes de empezar.
 * Toma 1: un escritorio desordenado (hojas sueltas, tazas, notas) que al limpiarse deja solo el computador y una tarea.
 * Toma 2: dos carpetas que se arman antes de partir: la de la llamada de venta (ficha del cliente, cotización, historial
 *         en el CRM) y la de la campaña (brief, referencias, accesos).
 * Toma 3: la lista de pasos, con una flecha que se posa en el paso uno.
 */

const ID = 'pr10', P = 'pr-prepara';
const DESORDEN = [[-250, -60, -18], [-150, -40, 14], [190, -70, 22], [260, -30, -10], [-60, -95, 8], [120, -110, -25]];

export const PreparaPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Prepárate a fondo'], [m('limpia'), 'Espacio limpio'], [m('una'), 'Una tarea a la vez'],
    [m('reune'), 'Todo a mano'], [m('pasos'), 'Empieza por el paso uno'],
  ];
  const limpio = sm(t, m('limpia'), m('limpia') + 1.6);
  const carpeta = (x: number, titulo: string, items: [string, string, string][], col: string) => (
    <g>
      <path d={`M ${x - 210} 300 h 120 l 24 -28 h 296 v 470 h -440 Z`} fill={col} opacity={0.22} />
      <Txt f="a" x={x} y={330} textAnchor="middle" fontSize={28} fill={c.texto} peso={700}>{titulo}</Txt>
      {items.map(([n, k, cl], j) => (
        <Ficha key={n} x={x - 180} y={lerp(860, 370 + j * 110, sm(t, m(k) + 0.3 * j, m(k) + 0.3 * j + 1))} w={360} h={90} texto={n} c={c} color={cl} tam={24} op={e1(t, m(k) + 0.3 * j)} />
      ))}
    </g>
  );

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Prepárate a fondo antes de empezar">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · del desorden a una tarea */}
      <Toma t={t} a={0} b={m('reune')}>
        <rect x={160} y={620} width={880} height={36} rx={12} fill={GRIS} />
        <rect x={220} y={656} width={30} height={170} fill={GRIS} /><rect x={950} y={656} width={30} height={170} fill={GRIS} />
        <Portatil x={600} y={620} s={1.4} pantalla="#0b1220" />
        {DESORDEN.map(([dx, dy, r], k) => (
          <Hoja key={k} x={600 + dx * (1 + 2.6 * limpio)} y={620 + dy - 40} w={90} h={110} rot={r} lineas={4} color={GRIS} op={e1(t, m('ordenado')) * (1 - limpio)} />
        ))}
        {[[330, 0], [880, 1]].map(([x, k]) => (
          <g key={k} opacity={e1(t, m('ordenado')) * (1 - limpio)} transform={`translate(${x + (k ? 300 : -300) * limpio} 580)`}>
            <rect x={-28} y={-40} width={56} height={60} rx={8} fill={k ? ROSA : AZUL_M} /><path d="M 28 -26 q 22 0 22 16 q 0 16 -22 16" stroke={k ? ROSA : AZUL_M} strokeWidth={8} fill="none" />
          </g>
        ))}
        {t >= m('ordenado') && t < m('limpia') && <Letrero x={600} y={300} texto="Así cuesta partir" fondo={GRIS} id={ID} op={e1(t, m('ordenado'))} tam={26} />}
        {t >= m('una') && <Ficha x={420} y={300} w={360} h={96} texto="Una tarea" c={c} color={NARANJA} tam={30} op={e1(t, m('una'))} />}
      </Toma>

      {/* 2 · las carpetas */}
      <Toma t={t} a={m('reune')} b={m('pasos')}>
        <g opacity={e1(t, m('llamada'))}>{carpeta(330, 'Llamada de venta', [['Ficha del cliente', 'llamada', AZUL_M], ['Cotización abierta', 'llamada', NARANJA], ['Historial en el CRM', 'crm', VERDE]], AZUL_M)}</g>
        <g opacity={e1(t, m('campana'))}>{carpeta(870, 'Campaña', [['Brief', 'campana', ROSA], ['Referencias', 'campana', NARANJA], ['Accesos', 'campana', GRIS]], ROSA)}</g>
        {t < m('llamada') && <Letrero x={600} y={460} texto="Reúne todo antes" id={ID} op={e1(t, m('reune'))} tam={30} />}
      </Toma>

      {/* 3 · la lista de pasos */}
      <Toma t={t} a={m('pasos')} b={fin + 1}>
        {['Revisar la ficha del cliente', 'Preparar tres preguntas', 'Llamar y agendar', 'Registrar en el CRM'].map((n, k) => (
          <Ficha key={n} x={380} y={230 + k * 120} w={560} h={96} texto={`${k + 1}. ${n}`} c={c} color={k === 0 && t >= m('uno') ? NARANJA : AZUL_M} tam={26} op={e1(t, m('pasos') + 0.4 * k)} />
        ))}
        {t >= m('uno') && (
          <g opacity={e1(t, m('uno'))} transform={`translate(${300 + 10 * Math.sin(t * 5)} 278)`}>
            <path d="M -60 0 h 50" stroke={NARANJA} strokeWidth={12} strokeLinecap="round" /><path d="M 0 0 l -26 -18 v 36 Z" fill={NARANJA} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
