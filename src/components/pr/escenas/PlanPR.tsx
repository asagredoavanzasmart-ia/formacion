import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Sapo, Persona, Hoja, Temporizador, Cruz, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Planifica cada día por adelantado.
 * Toma 1: un temporizador de diez minutos se llena; enfrente, tres bloques de horas perdidas (duda, retrabajo,
 *         distracciones) que se tachan.
 * Toma 2: la lista rápida: entran las tareas que sí o sí avanzan (seguimiento, reporte, contenido); una sube al primer
 *         lugar como tarea número uno y sobre ella aparece el sapo.
 * Toma 3: atardece y queda escrita la primera tarea de mañana en una nota; amanece y la persona llega con ventaja.
 */

const ID = 'pr03', P = 'pr-plan';

export const PlanPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Planifica por adelantado'], [m('diez'), 'Bastan diez minutos'], [m('horas'), 'Ahorran horas'],
    [m('lista'), 'La lista rápida'], [m('numero'), 'Tu tarea número uno'], [m('cierre'), 'Al cerrar el día'], [m('ventaja'), 'Partes con ventaja'],
  ];
  const minutos = sm(t, m('diez'), m('claridad') + 4);
  const sube = sm(t, m('numero'), m('numero') + 1.2);
  const tarde = sm(t, m('cierre'), m('cierre') + 1.5), alba = sm(t, m('ventaja') - 1.5, m('ventaja'));

  // Toma 2: la tarea número uno (el seguimiento) sube del segundo puesto al primero.
  const LISTA = [
    { txt: 'Reporte para la gerencia', col: AZUL_M, k: 'reporte', y0: 240 },
    { txt: 'Seguimiento que vence hoy', col: ROSA, k: 'seguimiento', y0: 350 },
    { txt: 'Contenido que sale mañana', col: VERDE, k: 'contenido', y0: 460 },
  ];
  const yDe = (i: number) => (i === 1 ? lerp(350, 240, sube) : i === 0 ? lerp(240, 350, sube) : 460);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Planifica cada día por adelantado">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · diez minutos que ahorran horas */}
      <Toma t={t} a={0} b={m('lista')}>
        <Temporizador x={330} y={450} r={130} u={minutos} rotulo={`${Math.round(10 * minutos)} min`} c={c} tam={44} op={e1(t, m('diez'))} />
        {t >= m('claridad') && <Letrero x={330} y={680} texto="Decisiones tomadas antes" fondo={AZUL_M} id={ID} op={e1(t, m('claridad'))} tam={26} />}
        {['Duda', 'Retrabajo', 'Distracciones'].map((b, k) => t >= m('horas') + 0.5 * k && (
          <g key={b} opacity={e1(t, m('horas') + 0.5 * k)}>
            <rect x={680} y={280 + k * 130} width={380} height={100} rx={16} fill={c.panel2} />
            <Txt f="a" x={710} y={342 + k * 130} fontSize={30} fill={c.tenue} peso={600}>{b}</Txt>
            <Txt f="a" x={1030} y={342 + k * 130} textAnchor="end" fontSize={26} fill={c.tenue}>1 h</Txt>
            {t >= m('horas') + 2 && <line x1={695} y1={330 + k * 130} x2={1045} y2={330 + k * 130} stroke={ROSA} strokeWidth={6} strokeLinecap="round" strokeDasharray={360} strokeDashoffset={360 * (1 - sm(t, m('horas') + 2 + 0.3 * k, m('horas') + 2.8 + 0.3 * k))} />}
          </g>
        ))}
      </Toma>

      {/* 2 · la lista rápida y la tarea número uno */}
      <Toma t={t} a={m('lista')} b={m('cierre')}>
        <Txt f="a" x={300} y={200} fontSize={28} fill={c.tenue} opacity={e1(t, m('lista'))}>Tareas pendientes</Txt>
        {LISTA.map((l, i) => (
          <Ficha key={l.k} x={300} y={yDe(i)} w={600} h={92} texto={l.txt} c={c} color={l.col} tam={28} op={e1(t, m(l.k))} />
        ))}
        {[['Ordenar carpetas', 570], ['Revisar redes', 680]].map(([txt, y]) => (
          <Ficha key={txt} x={300} y={y as number} w={600} h={80} texto={txt as string} c={c} gris tam={24} op={0.6 * e1(t, m('lista'))} />
        ))}
        {t >= m('numero') && (
          <g opacity={e1(t, m('numero'))}>
            <circle cx={250} cy={286} r={34} fill={NARANJA} />
            <Txt f="u" x={250} y={298} textAnchor="middle" fontSize={34} fill="#fff" peso={700}>#1</Txt>
          </g>
        )}
        {t >= m('sapo') && <Sapo x={980} y={330} s={0.7} t={t} op={e1(t, m('sapo'))} />}
        {t >= m('sapo') && <Letrero x={980} y={400} texto="Tu sapo" fondo={ROSA} id={ID} op={e1(t, m('sapo') + 0.4)} tam={24} />}
      </Toma>

      {/* 3 · cerrar el día dejando escrita la primera tarea de mañana */}
      <Toma t={t} a={m('cierre')} b={fin + 1}>
        <rect x={80} y={170} width={1040} height={600} rx={28} fill={alba > 0 ? '#fde7c4' : '#1e2a4a'} opacity={0.35 * e1(t, m('cierre'))} />
        <circle cx={lerp(960, 900, tarde)} cy={lerp(260, 360, tarde) - 140 * alba} r={56} fill={alba > 0.5 ? '#fbbf24' : '#f1f5f9'} opacity={e1(t, m('cierre'))} />
        <rect x={200} y={640} width={800} height={26} rx={10} fill={GRIS} opacity={e1(t, m('cierre'))} />
        {t >= m('manana') && (
          <g opacity={e1(t, m('manana'))} transform={`rotate(-4 520 520)`}>
            <rect x={380} y={380} width={300} height={240} rx={10} fill="#fde68a" />
            <Txt f="a" x={405} y={430} fontSize={26} fill="#7c5a10" peso={700}>Mañana, primero:</Txt>
            <Txt f="a" x={405} y={480} fontSize={24} fill="#7c5a10">Llamar a la cuenta</Txt>
            <Txt f="a" x={405} y={515} fontSize={24} fill="#7c5a10">que pidió propuesta</Txt>
          </g>
        )}
        {t >= m('ventaja') - 1.5 && <Persona id={ID} x={lerp(1150, 860, alba)} y={636} s={0.9} cuerpo={NARANJA} />}
        {t >= m('ventaja') && <Letrero x={600} y={760} texto="Llegas sabiendo a quién llamar" fondo={VERDE} id={ID} op={e1(t, m('ventaja'))} tam={26} />}
      </Toma>
    </Lienzo>
  );
};
