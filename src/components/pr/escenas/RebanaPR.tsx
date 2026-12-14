import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Temporizador, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Rebana la tarea.
 * Toma 1: un bloque grande «Entregable» que un cuchillo corta en rebanadas; la resistencia a empezar (una barra roja)
 *         baja con cada corte.
 * Toma 2: las rebanadas de una campaña (titular, concepto, referencias, borrador) y de una propuesta (notas, precios,
 *         resumen), cada una con su reloj de diez a veinte minutos.
 * Toma 3: las microacciones se ordenan en fila y la primera se hace ahora; una flecha muestra que el cerebro quiere seguir.
 */

const ID = 'pr18', P = 'pr-rebana';
const CAMP = ['Titular', 'Concepto', 'Referencias', 'Borrador'];
const PROP = ['Notas de la reunión', 'Tabla de precios', 'Resumen'];

export const RebanaPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Rebana la tarea'], [m('resistencia'), 'Baja la resistencia'], [m('convierte'), 'Pasos pequeños'],
    [m('minutos'), 'De 10 a 20 minutos'], [m('secuencia'), 'En secuencia'], [m('ahora'), 'Hazla ahora mismo'],
  ];
  const cortes = Math.floor(5 * sm(t, m('pequenas'), m('resistencia') + 2));
  const resistencia = lerp(1, 0.25, sm(t, m('resistencia'), m('resistencia') + 3));
  const cuchillo = (t * 1.6) % 1;
  const sigue = sm(t, m('cerebro'), m('cerebro') + 2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Rebana la tarea">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el bloque rebanado */}
      <Toma t={t} a={0} b={m('convierte')}>
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const sep = k <= cortes ? k * 18 * sm(t, m('pequenas'), m('pequenas') + 1) : 0;
          return <rect key={k} x={260 + k * 100 + sep} y={330} width={100} height={260} rx={k === 0 || k === 5 ? 20 : 4} fill={NARANJA} opacity={0.75 + 0.05 * (k % 2)} />;
        })}
        <Txt f="a" x={560} y={470} textAnchor="middle" fontSize={34} fill="#fff" peso={700} opacity={1 - sm(t, m('pequenas'), m('pequenas') + 1)}>Entregable grande</Txt>
        {t >= m('pequenas') && t < m('resistencia') + 2 && (
          <g transform={`translate(${300 + 100 * Math.min(5, cortes + 1)} ${lerp(250, 420, Math.sin(Math.PI * cuchillo))})`}>
            <path d="M 0 0 l 12 0 l 0 140 l -12 20 Z" fill="#cbd5e1" /><rect x={-6} y={-60} width={24} height={64} rx={6} fill={GRIS} />
          </g>
        )}
        {t >= m('resistencia') && (
          <g opacity={e1(t, m('resistencia'))}>
            <Txt f="a" x={260} y={680} fontSize={26} fill={c.texto} peso={600}>Resistencia a empezar</Txt>
            <rect x={260} y={700} width={680} height={30} rx={15} fill={c.panel2} />
            <rect x={260} y={700} width={680 * resistencia} height={30} rx={15} fill={ROSA} />
          </g>
        )}
      </Toma>

      {/* 2 · campaña y propuesta en rebanadas */}
      <Toma t={t} a={m('convierte')} b={m('secuencia')}>
        <Txt f="a" x={330} y={240} textAnchor="middle" fontSize={28} fill={c.texto} peso={700} opacity={e1(t, m('campana'))}>Una campaña</Txt>
        {CAMP.map((n, k) => <Ficha key={n} x={160} y={270 + k * 105} w={340} h={84} texto={n} c={c} color={ROSA} tam={24} op={e1(t, m('campana') + 0.5 * k)} />)}
        <Txt f="a" x={830} y={240} textAnchor="middle" fontSize={28} fill={c.texto} peso={700} opacity={e1(t, m('propuesta'))}>Una propuesta</Txt>
        {PROP.map((n, k) => <Ficha key={n} x={640} y={270 + k * 105} w={380} h={84} texto={n} c={c} color={AZUL_M} tam={24} op={e1(t, m('propuesta') + 0.5 * k)} />)}
        {t >= m('minutos') && (
          <g opacity={e1(t, m('minutos'))}>
            <Temporizador x={1080} y={660} r={60} u={0.3} rotulo="10–20" c={c} tam={24} />
            <Letrero x={760} y={720} texto="Cada una: 10 a 20 minutos" fondo={NARANJA} id={ID} tam={24} />
          </g>
        )}
      </Toma>

      {/* 3 · en secuencia, y la primera ahora */}
      <Toma t={t} a={m('secuencia')} b={fin + 1}>
        {CAMP.map((n, k) => (
          <g key={n} opacity={e1(t, m('secuencia') + 0.3 * k)}>
            <Ficha x={110 + k * 255} y={400} w={230} h={90} texto={`${k + 1}. ${n}`} c={c} color={k === 0 && t >= m('ahora') ? VERDE : ROSA} listo={k === 0 && t >= m('ahora') + 0.8} tam={22} />
            {k < 3 && <path d={`M ${345 + k * 255} 445 h 16`} stroke={GRIS} strokeWidth={5} strokeLinecap="round" />}
          </g>
        ))}
        {t >= m('ahora') && <Letrero x={225} y={560} texto="Ahora mismo" fondo={VERDE} id={ID} op={e1(t, m('ahora'))} tam={24} />}
        {t >= m('cerebro') && (
          <g opacity={e1(t, m('cerebro'))}>
            <path d={`M 230 620 Q 600 ${lerp(620, 740, sigue)} ${lerp(230, 950, sigue)} 620`} stroke={NARANJA} strokeWidth={8} fill="none" strokeLinecap="round" />
            <Txt f="a" x={600} y={790} textAnchor="middle" fontSize={26} fill={c.texto} peso={600}>Una vez que empiezas, quieres seguir</Txt>
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
