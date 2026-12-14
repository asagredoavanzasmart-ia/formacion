import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * La ley del tres.
 * Toma 1: doce fichas de responsabilidades; al analizarlas, tres se elevan y se encienden mientras las demás bajan.
 * Toma 2: las tres de un vendedor (reuniones, propuestas, cierre) y las tres de marketing (contactos calificados,
 *         campañas, medición), lado a lado.
 * Toma 3: una semana de cinco días, cada uno con sus tres primero y lo demás después; la curva de productividad se dispara.
 */

const ID = 'pr09', P = 'pr-tres';
const TODAS = ['Reuniones', 'Correo', 'Reportes', 'Propuestas', 'Capacitación', 'CRM', 'Cierre', 'Redes', 'Viajes', 'Comités', 'Planillas', 'Llamadas'];
const TOP = [0, 3, 6];

export const TresPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [[0.2, 'La ley del tres'], [m('analiza'), 'Las tres de más impacto'], [m('vendedor'), 'Ventas y marketing'], [m('diario'), 'Todos los días, primero']];
  const sube = sm(t, m('analiza') + 1, m('analiza') + 2.6);
  const curva = sm(t, m('dispara'), m('dispara') + 1.8);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La ley del tres">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · tres de doce */}
      <Toma t={t} a={0} b={m('vendedor')}>
        {TODAS.map((n, k) => {
          const top = TOP.includes(k);
          const x0 = 100 + (k % 4) * 255, y0 = 250 + Math.floor(k / 4) * 130;
          const xt = 160 + TOP.indexOf(k) * 320;
          return (
            <Ficha key={n} x={top ? lerp(x0, xt, sube) : x0} y={top ? lerp(y0, 300, sube) : lerp(y0, y0 + 260, sube)} w={top ? lerp(230, 280, sube) : 230} h={84}
              texto={n} c={c} color={top ? NARANJA : GRIS} gris={!top && sube > 0.5} tam={24} op={e1(t, m('tres') + 0.05 * k) * (top ? 1 : 1 - 0.45 * sube)} />
          );
        })}
        {t >= m('analiza') + 2 && <Letrero x={600} y={460} texto="Las tres que más valor generan" fondo={NARANJA} id={ID} op={e1(t, m('analiza') + 2)} tam={28} />}
      </Toma>

      {/* 2 · las tres de cada rol */}
      <Toma t={t} a={m('vendedor')} b={m('diario')}>
        {[['Ventas', ['Conseguir reuniones', 'Presentar propuestas', 'Cerrar'], 'vendedor', AZUL_M, 150], ['Marketing', ['Contactos calificados', 'Lanzar campañas', 'Medir lo que funciona'], 'marketing', ROSA, 640]].map(([rol, tres, k, col, x]) => (
          <g key={rol as string} opacity={e1(t, m(k as string))}>
            <Txt f="a" x={(x as number) + 205} y={250} textAnchor="middle" fontSize={32} fill={c.texto} peso={700}>{rol as string}</Txt>
            {(tres as string[]).map((n, j) => (
              <Ficha key={n} x={x as number} y={290 + j * 130} w={410} h={100} texto={`${j + 1}. ${n}`} c={c} color={col as string} tam={26} op={e1(t, m(k as string) + 0.5 * j)} />
            ))}
          </g>
        ))}
      </Toma>

      {/* 3 · todos los días, primero esas tres */}
      <Toma t={t} a={m('diario')} b={fin + 1}>
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((d, k) => (
          <g key={d} opacity={e1(t, m('diario') + 0.3 * k)}>
            <rect x={110 + k * 140} y={220} width={120} height={330} rx={18} fill={c.panel2} />
            <Txt f="a" x={170 + k * 140} y={260} textAnchor="middle" fontSize={24} fill={c.texto} peso={700}>{d}</Txt>
            {[0, 1, 2].map((j) => <rect key={j} x={128 + k * 140} y={285 + j * 50} width={84} height={36} rx={10} fill={NARANJA} />)}
            {t >= m('despues') && [0, 1].map((j) => <rect key={j} x={128 + k * 140} y={445 + j * 44} width={84} height={30} rx={10} fill={GRIS} opacity={0.5 * e1(t, m('despues'))} />)}
          </g>
        ))}
        {t >= m('despues') && t < m('dispara') && <Txt f="a" x={460} y={610} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('despues'))}>Lo demás importa, pero va después</Txt>}
        {t >= m('dispara') && (
          <g opacity={e1(t, m('dispara'))}>
            <rect x={850} y={220} width={260} height={330} rx={18} fill={c.panel2} />
            <path d={`M 875 520 Q 960 ${lerp(510, 500, curva)} 1000 ${lerp(500, 420, curva)} T 1090 ${lerp(500, 250, curva)}`} stroke={VERDE} strokeWidth={10} fill="none" strokeLinecap="round" />
            <Txt f="a" x={980} y={600} textAnchor="middle" fontSize={24} fill={VERDE} peso={700}>Productividad</Txt>
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
