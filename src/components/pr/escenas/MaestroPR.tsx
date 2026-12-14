import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Portatil, Movil, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * La tecnología es un maestro terrible.
 * Toma 1: la persona como marioneta: de cada mano y de la cabeza sale un hilo hacia una notificación (correo, chat,
 *         redes) que la mueve; arriba, el teléfono que dirige el día.
 * Toma 2: los hilos se cortan al silenciar; el contador de concentración se reinicia con cada interrupción (antes) y
 *         corre seguido después; ventanas de revisión cada una o dos horas en un reloj.
 * Toma 3: un navegador con muchas pestañas que se cierran hasta dejar el brief, los documentos, el editor y el CRM.
 */

const ID = 'pr21', P = 'pr-maestro';
const HILOS = [['Correo', -230, AZUL_M], ['Chat', 0, VERDE], ['Redes', 230, ROSA]];
const PESTANAS = ['Brief', 'Documentos', 'Editor', 'CRM', 'Noticias', 'Redes', 'Tienda', 'Videos', 'Chat'];

export const MaestroPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Notificaciones, chats, redes'], [m('dirigiendo'), 'Dirige tu día'], [m('maestro'), 'Un maestro terrible'],
    [m('silencia'), 'Silencia al trabajar'], [m('horarios'), 'Horarios para revisar'], [m('abiertas'), 'Solo lo necesario'],
  ];
  const tira = Math.sin(t * 3.2);
  const corta = sm(t, m('silencia'), m('silencia') + 1);
  const cierra = sm(t, m('pestanas'), m('pestanas') + 1.6);
  const foco = t < m('reinicia') + 4 ? ((t - m('silencia')) * 1.3) % 3.2 : lerp(0, 25, sm(t, m('reinicia') + 4, m('abiertas')));

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La tecnología, maestro terrible">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la marioneta */}
      <Toma t={t} a={0} b={m('silencia')}>
        <g transform={`rotate(${4 * tira} 600 700)`}>
          <Persona id={ID} x={600} y={720} s={1.1} cuerpo={NARANJA} />
        </g>
        {HILOS.map(([n, dx, col], k) => {
          const x = 600 + (dx as number), y = 230 + 20 * Math.sin(t * 2 + k);
          return (
            <g key={n as string} opacity={e1(t, m('notificaciones') + 0.5 * k)}>
              <line x1={x} y1={y + 24} x2={600 + (dx as number) * 0.25} y2={560 + 10 * tira} stroke={c.tenue} strokeWidth={3} />
              <rect x={x - 80} y={y - 24} width={160} height={48} rx={24} fill={col as string} />
              <Txt f="a" x={x} y={y + 8} textAnchor="middle" fontSize={22} fill="#fff" peso={700}>{n as string}</Txt>
            </g>
          );
        })}
        {t >= m('robarte') && <Letrero x={950} y={520} texto="Te roban el foco" fondo={ROSA} id={ID} op={e1(t, m('robarte'))} tam={24} />}
        {t >= m('tentacion') && <Letrero x={250} y={520} texto="Ventas y marketing: más tentación" fondo={GRIS} id={ID} op={e1(t, m('tentacion'))} tam={22} />}
      </Toma>

      {/* 2 · cortar los hilos, el foco que se reinicia y los horarios */}
      <Toma t={t} a={m('silencia')} b={m('abiertas')}>
        <Persona id={ID} x={300} y={720} s={1} cuerpo={NARANJA} />
        {HILOS.map(([n, dx, col], k) => (
          <g key={n as string} opacity={1 - corta}>
            <rect x={300 + (dx as number) * 0.6 - 70} y={lerp(240, 140, corta)} width={140} height={44} rx={22} fill={col as string} />
          </g>
        ))}
        <g opacity={e1(t, m('reinicia'))}>
          <Txt f="a" x={830} y={250} textAnchor="middle" fontSize={26} fill={c.texto} peso={700}>Minutos de concentración</Txt>
          <rect x={640} y={270} width={380} height={40} rx={20} fill={c.panel2} />
          <rect x={640} y={270} width={380 * Math.min(1, foco / 25)} height={40} rx={20} fill={t < m('reinicia') + 4 ? ROSA : VERDE} />
          <Txt f="a" x={830} y={350} textAnchor="middle" fontSize={22} fill={c.tenue}>{t < m('reinicia') + 4 ? 'Cada interrupción lo reinicia' : 'Sin interrupciones, avanza'}</Txt>
        </g>
        {t >= m('horarios') && (
          <g opacity={e1(t, m('horarios'))}>
            <circle cx={830} cy={560} r={130} fill={c.panel2} />
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const a = -Math.PI / 2 + (k * Math.PI) / 3;
              return <circle key={k} cx={830 + 108 * Math.cos(a)} cy={560 + 108 * Math.sin(a)} r={16} fill={k % 2 ? c.panel : NARANJA} />;
            })}
            <Txt f="a" x={830} y={568} textAnchor="middle" fontSize={24} fill={c.texto} peso={700}>Revisar</Txt>
            {t >= m('cada') && <Txt f="a" x={830} y={740} textAnchor="middle" fontSize={24} fill={c.texto}>Cada una o dos horas</Txt>}
          </g>
        )}
      </Toma>

      {/* 3 · solo lo necesario abierto */}
      <Toma t={t} a={m('abiertas')} b={fin + 1}>
        <rect x={130} y={260} width={940} height={460} rx={20} fill={c.panel2} opacity={e1(t, m('abiertas'))} />
        {PESTANAS.map((n, k) => {
          const util = k < 4;
          const w = util ? lerp(102, 220, cierra) : lerp(102, 0, cierra);
          const x = 140 + PESTANAS.slice(0, k).reduce((a, _, j) => a + (j < 4 ? lerp(102, 220, cierra) : lerp(102, 0, cierra)) + 2, 0);
          return w > 4 && (
            <g key={n} opacity={e1(t, m('abiertas')) * (util ? 1 : 1 - cierra)}>
              <rect x={x} y={270} width={w} height={44} rx={10} fill={util ? [AZUL_M, ROSA, NARANJA, VERDE][k] : GRIS} />
              {w > 70 && <Txt f="a" x={x + w / 2} y={299} textAnchor="middle" fontSize={18} fill="#fff" peso={700}>{n}</Txt>}
            </g>
          );
        })}
        <Portatil x={600} y={640} s={1.1} pantalla="#0b1220" />
        {t >= m('pestanas') && <Letrero x={600} y={780} texto="Cierra lo que no aporta" fondo={VERDE} id={ID} op={e1(t, m('pestanas'))} tam={24} />}
      </Toma>
    </Lienzo>
  );
};
