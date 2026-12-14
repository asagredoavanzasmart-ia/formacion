import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Cruz, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Ponte presión a ti mismo.
 * Toma 1: la persona escoge sola las fichas difíciles (llamada difícil, negociación) antes que las cómodas; la vara de sus
 *         estándares sube; los recordatorios del jefe y la urgencia del cliente se tachan: ya no los necesita.
 * Toma 2: una semana con la bandera del cliente el viernes; la bandera propia se clava el jueves.
 * Toma 3: el proyecto en pasos con sus minutos, como barras de una carta Gantt: el plazo se vuelve un plan.
 */

const ID = 'pr14', P = 'pr-presion';
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
const PASOS: [string, number][] = [['Investigar la cuenta', 30], ['Borrador', 60], ['Revisión', 20], ['Envío', 10]];

export const PresionPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Ponte presión a ti mismo'], [m('dificiles'), 'Lo difícil, primero'], [m('estandares'), 'Eleva tus estándares'],
    [m('fecha'), 'Tu propio plazo'], [m('planifica'), 'Minutos por paso'],
  ];
  const escoge = sm(t, m('primero'), m('primero') + 1.4);
  const vara = sm(t, m('estandares'), m('estandares') + 1.6);
  const flag = (x: number, col: string, texto: string, op: number) => (
    <g opacity={op}>
      <rect x={x - 3} y={300} width={6} height={160} fill={c.texto} />
      <path d={`M ${x + 3} 300 h 110 l -22 26 l 22 26 h -110 Z`} fill={col} />
      <Txt f="a" x={x + 14} y={332} fontSize={20} fill="#fff" peso={700}>{texto}</Txt>
    </g>
  );
  const jueves = sm(t, m('jueves'), m('jueves') + 1);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Ponte presión a ti mismo">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · lo difícil primero, sin esperar presión */}
      <Toma t={t} a={0} b={m('fecha')}>
        <Persona id={ID} x={600} y={740} s={0.95} cuerpo={NARANJA} />
        {['Llamada difícil', 'Negociación'].map((n, k) => (
          <Ficha key={n} x={lerp(130, 380 + k * 230, escoge)} y={lerp(250 + k * 110, 300, escoge)} w={210} h={84} texto={n} c={c} color={ROSA} tam={22} op={e1(t, m('dificiles') + 0.4 * k)} />
        ))}
        {['Ordenar el correo', 'Revisar redes'].map((n, k) => (
          <Ficha key={n} x={860} y={lerp(250 + k * 110, 700 + k * 40, escoge)} w={240} h={80} texto={n} c={c} gris tam={22} op={e1(t, m('dificiles') + 0.4 * k) * (1 - 0.85 * escoge)} />
        ))}
        {t >= m('primero') && <Letrero x={600} y={230} texto="Primero, aunque incomode" fondo={NARANJA} id={ID} op={e1(t, m('primero') + 0.8)} tam={26} />}
        {t >= m('estandares') && (
          <g opacity={e1(t, m('estandares'))}>
            <rect x={150} y={lerp(640, 470, vara)} width={260} height={16} rx={8} fill={VERDE} />
            <rect x={150} y={470} width={10} height={250} fill={GRIS} /><rect x={400} y={470} width={10} height={250} fill={GRIS} />
            <Txt f="a" x={280} y={lerp(625, 455, vara)} textAnchor="middle" fontSize={22} fill={VERDE} peso={700}>Tus estándares</Txt>
          </g>
        )}
        {t >= m('jefe') && ['Recordatorio del jefe', 'Urgencia del cliente'].map((n, k) => (
          <g key={n} opacity={e1(t, m('jefe') + 0.4 * k)}>
            <rect x={790} y={410 + k * 110} width={320} height={80} rx={18} fill={c.panel2} />
            <Txt f="a" x={950} y={458 + k * 110} textAnchor="middle" fontSize={22} fill={c.tenue}>{n}</Txt>
            <Cruz x={1105} y={410 + k * 110} r={20} op={e1(t, m('jefe') + 0.8 + 0.4 * k)} />
          </g>
        ))}
      </Toma>

      {/* 2 · la semana y las dos banderas */}
      <Toma t={t} a={m('fecha')} b={m('planifica')}>
        {DIAS.map((d, k) => (
          <g key={d} opacity={e1(t, m('fecha') + 0.15 * k)}>
            <rect x={130 + k * 190} y={460} width={170} height={220} rx={18} fill={c.panel2} />
            <Txt f="a" x={215 + k * 190} y={590} textAnchor="middle" fontSize={30} fill={c.texto} peso={700}>{d}</Txt>
          </g>
        ))}
        {flag(130 + 4 * 190 + 85, ROSA, 'Cliente', e1(t, m('viernes')))}
        {t >= m('jueves') && <g transform={`translate(0 ${lerp(-180, 0, jueves)})`}>{flag(130 + 3 * 190 + 85, NARANJA, 'Mi plazo', jueves)}</g>}
        {t >= m('jueves') && <Letrero x={600} y={760} texto="Un día antes, por tu cuenta" fondo={NARANJA} id={ID} op={e1(t, m('jueves') + 0.5)} tam={26} />}
      </Toma>

      {/* 3 · el plan con minutos */}
      <Toma t={t} a={m('planifica')} b={fin + 1}>
        {PASOS.map(([n, min], k) => {
          const x0 = 420 + PASOS.slice(0, k).reduce((a, [, mm]) => a + mm * 5, 0);
          return (
            <g key={n} opacity={e1(t, m('planifica') + 0.6 * k)}>
              <Txt f="a" x={390} y={302 + k * 110} textAnchor="end" fontSize={26} fill={c.texto} peso={600}>{n}</Txt>
              <rect x={x0} y={270 + k * 110} width={min * 5 * sm(t, m('planifica') + 0.6 * k, m('planifica') + 0.6 * k + 0.9)} height={50} rx={12} fill={[AZUL_M, NARANJA, ROSA, VERDE][k]} />
              <Txt f="a" x={x0 + min * 5 + 14} y={304 + k * 110} fontSize={24} fill={c.tenue}>{min} min</Txt>
            </g>
          );
        })}
        {t >= m('plan') && <Letrero x={600} y={770} texto="El plazo se vuelve un plan" fondo={VERDE} id={ID} op={e1(t, m('plan'))} tam={28} />}
      </Toma>
    </Lienzo>
  );
};
