import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Sapo, Tablero, colX, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Síntesis: pequeñas mejoras, grandes resultados.
 * Toma 1: no es presionarse más (una prensa que aprieta, tachada) sino escoger mejor: una mano que toma la ficha correcta.
 * Toma 2: el recorrido completo como seis estaciones que se encienden en orden (claridad y el sapo del día, prioridad,
 *         ventaja, impulso, foco, tecnología).
 * Toma 3: el tablero del equipo, ya sin el sapo, donde todas las fichas fluyen a «Listo»; una escalera de pequeñas
 *         mejoras diarias que sube.
 */

const ID = 'pr23', P = 'pr-sintesis';
const ESTACIONES: [string, string, string][] = [['Claridad', 'sapo', AZUL_M], ['Prioridad', 'priorizar', NARANJA], ['Ventaja', 'ventaja', ROSA], ['Impulso', 'impulso', VERDE], ['Foco', 'foco', AZUL_M], ['Tecnología', 'tecnologia', NARANJA]];

export const SintesisPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Ágiles y estratégicos'], [m('presionarse'), 'Escoger mejor'], [m('sapo'), 'El recorrido'], [m('todas'), 'Con algunas basta'], [m('mejoras'), 'Pequeñas mejoras diarias'],
  ];
  const TX = 110, TW = 980;
  const fluye = sm(t, m('algunas'), m('algunas') + 3);
  const escalera = sm(t, m('mejoras'), m('mejoras') + 2.5);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Pequeñas mejoras, grandes resultados">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · no presionarse: escoger mejor */}
      <Toma t={t} a={0} b={m('sapo')}>
        {['Más ágiles', 'Más estratégicos', 'Mejor calidad'].map((n, k) => (
          <Letrero key={n} x={300 + k * 300} y={250} texto={n} fondo={[AZUL_M, NARANJA, VERDE][k]} id={ID} tam={26} op={e1(t, m('agiles') + 0.5 * k)} />
        ))}
        {t >= m('presionarse') && (
          <g opacity={e1(t, m('presionarse'))}>
            <rect x={200} y={360} width={260} height={40} rx={10} fill={GRIS} transform={`translate(0 ${10 * Math.abs(Math.sin(t * 4))})`} />
            <rect x={240} y={400} width={180} height={180} rx={14} fill={ROSA} opacity={0.5} />
            <Txt f="a" x={330} y={640} textAnchor="middle" fontSize={24} fill={c.tenue}>Presionarse más</Txt>
            <line x1={190} y1={600} x2={470} y2={360} stroke={ROSA} strokeWidth={8} strokeLinecap="round" opacity={e1(t, m('escoger') - 0.4)} />
          </g>
        )}
        {t >= m('escoger') && ['Revisar redes', 'Propuesta clave', 'Ordenar carpetas'].map((n, k) => (
          <Ficha key={n} x={640} y={lerp(380 + k * 100, k === 1 ? 270 : 380 + k * 100 + (k === 2 ? 60 : 0), sm(t, m('escoger') + 1, m('escoger') + 2))} w={380} h={84} texto={n} c={c} color={k === 1 ? NARANJA : GRIS} gris={k !== 1} tam={24} op={e1(t, m('escoger') + 0.3 * k) * (k === 1 ? 1 : 0.6)} />
        ))}
      </Toma>

      {/* 2 · las seis estaciones */}
      <Toma t={t} a={m('sapo')} b={m('todas')}>
        <path d="M 160 520 C 360 380 480 660 640 520 S 920 380 1060 520" stroke={c.panel2} strokeWidth={22} fill="none" strokeLinecap="round" opacity={e1(t, m('sapo'))} />
        {ESTACIONES.map(([n, k, col], i) => {
          const x = 160 + i * 180, y = 520 + (i % 2 ? 50 : -50);
          return (
            <g key={n} opacity={e1(t, m(k))}>
              <circle cx={x} cy={y} r={54} fill={col} />
              <Txt f="a" x={x} y={y + 100} textAnchor="middle" fontSize={24} fill={c.texto} peso={700}>{n}</Txt>
            </g>
          );
        })}
        {t >= m('sapo') && <Sapo x={160} y={500} s={0.45} t={t} op={1 - sm(t, m('priorizar'), m('priorizar') + 1)} />}
      </Toma>

      {/* 3 · el tablero fluye y la escalera de mejoras */}
      <Toma t={t} a={m('todas')} b={fin + 1}>
        <Tablero x={TX} y={200} w={TW} h={380} c={c} op={e1(t, m('todas')) * (1 - escalera)} />
        {['Seguimientos', 'Campaña', 'Propuesta', 'Reporte'].map((n, k) => (
          <Ficha key={n} x={lerp(colX(TX, TW, k % 2) + 20, colX(TX, TW, 2) + 20, sm(fluye, k * 0.15, k * 0.15 + 0.5))} y={260 + k * 78} w={270} h={66} texto={n} c={c} color={[AZUL_M, ROSA, NARANJA, VERDE][k]} listo={fluye > k * 0.15 + 0.5} tam={22} op={e1(t, m('todas')) * (1 - escalera)} />
        ))}
        {t >= m('mejoras') && [0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={260 + k * 120} y={760 - 40 * (k + 1) * escalera} width={110} height={40 * (k + 1) * escalera} rx={10} fill={NARANJA} opacity={0.5 + 0.08 * k} />
        ))}
        {t >= m('mejoras') && <Letrero x={600} y={820} texto="Pequeñas mejoras diarias" fondo={VERDE} id={ID} op={e1(t, m('mejoras') + 0.8)} tam={26} />}
      </Toma>
    </Lienzo>
  );
};
