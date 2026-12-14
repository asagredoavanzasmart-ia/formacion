import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Moneda3D, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Áreas clave de resultados.
 * Toma 1: un vendedor rodeado de sus seis áreas (prospectar, calificar, presentar, negociar, cerrar, seguimiento) y una
 *         persona de marketing con sus cinco: si tú no las haces, nadie las hará.
 * Toma 2: las barras del uno al diez de cada área del vendedor se llenan; la pregunta por la habilidad de más impacto y
 *         la retroalimentación de un compañero.
 * Toma 3: presentar es un diez y seguimiento un cuatro: por esa barra corta se escapan negocios (monedas que caen);
 *         al trabajarla sube a ocho y la flecha del rendimiento sube.
 */

const ID = 'pr07', P = 'pr-areas';
const VENDEDOR = ['Prospectar', 'Calificar', 'Presentar', 'Negociar', 'Cerrar', 'Seguimiento'];
const MARKETING = ['Campañas', 'Contenido', 'Pauta', 'Contactos', 'Medir'];
const NOTAS = [7, 6, 10, 7, 8, 4];

export const AreasPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Cinco a siete áreas por rol'], [m('lista'), 'Del uno al diez'], [m('feedback'), 'Retroalimentación honesta'],
    [m('debil'), 'Tu límite de crecimiento'], [m('sube'), 'Sube tu rendimiento'],
  ];
  const llena = sm(t, m('evalua'), m('evalua') + 2.5);
  const mejora = sm(t, m('sube'), m('sube') + 1.4);
  const orbita = (n: number, k: number, r: number, cx: number, cy: number) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * 0.72 * Math.sin(a)];
  };

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Áreas clave de resultados">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · las áreas de cada rol */}
      <Toma t={t} a={0} b={m('lista')}>
        <Persona id={ID} x={330} y={560} s={0.85} cuerpo={NARANJA} corbata />
        <Txt f="a" x={330} y={245} textAnchor="middle" fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('vendedor'))}>Ventas</Txt>
        {VENDEDOR.map((a, k) => { const [x, y] = orbita(6, k, 245, 330, 470); return <Letrero key={a} x={x} y={y} texto={a} fondo={NARANJA} id={ID} tam={20} op={e1(t, m('vendedor') + 0.4 * k)} />; })}
        <Persona id={ID} x={880} y={560} s={0.85} cuerpo={AZUL_M} pelo="#5b3a1e" />
        <Txt f="a" x={880} y={245} textAnchor="middle" fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('marketing'))}>Marketing</Txt>
        {MARKETING.map((a, k) => { const [x, y] = orbita(5, k, 225, 880, 470); return <Letrero key={a} x={x} y={y} texto={a} fondo={AZUL_M} id={ID} tam={20} op={e1(t, m('marketing') + 0.4 * k)} />; })}
        {t >= m('nadie') && t < m('vendedor') + 1 && <Letrero x={600} y={800} texto="Si tú no lo haces, nadie lo hará" id={ID} op={e1(t, m('nadie'))} tam={26} />}
      </Toma>

      {/* 2 y 3 · las notas del uno al diez y el punto débil */}
      <Toma t={t} a={m('lista')} b={fin + 1}>
        {VENDEDOR.map((a, k) => {
          const y = 230 + k * 88;
          const nota = k === 5 ? lerp(NOTAS[k], 8, mejora) : NOTAS[k];
          const debil = k === 5 && t >= m('debil');
          const fuerte = k === 2 && t >= m('diez');
          return (
            <g key={a} opacity={e1(t, m('lista') + 0.25 * k)}>
              <Txt f="a" x={360} y={y + 34} textAnchor="end" fontSize={26} fill={c.texto} peso={600}>{a}</Txt>
              <rect x={390} y={y + 8} width={500} height={38} rx={19} fill={c.panel2} />
              <rect x={390} y={y + 8} width={50 * nota * llena} height={38} rx={19} fill={debil ? ROSA : fuerte ? VERDE : AZUL_M} />
              <Txt f="a" x={910} y={y + 36} fontSize={28} fill={debil ? ROSA : c.texto} peso={700} opacity={llena}>{Math.round(nota * llena)}</Txt>
            </g>
          );
        })}
        {t >= m('habilidad') && t < m('feedback') && <Letrero x={1050} y={420} texto="¿Cuál mueve más?" fondo={NARANJA} id={ID} op={e1(t, m('habilidad'))} tam={22} />}
        {t >= m('feedback') && t < m('debil') && (
          <g opacity={e1(t, m('feedback'))}>
            <Persona id={ID} x={1060} y={560} s={0.6} cuerpo={VERDE} />
            <rect x={960} y={300} width={200} height={90} rx={20} fill={c.panel} />
            <Txt f="a" x={1060} y={355} textAnchor="middle" fontSize={22} fill={c.texto}>¿Y el seguimiento?</Txt>
          </g>
        )}
        {t >= m('limite') && <Letrero x={760} y={800} texto="Tu límite de crecimiento" fondo={ROSA} id={ID} op={e1(t, m('limite')) * (1 - mejora)} tam={26} />}
        {t >= m('cuatro') && t < m('sube') && [0, 1, 2].map((k) => {
          const u = ((t - m('cuatro')) * 0.6 + k / 3) % 1;
          return <Moneda3D key={k} x={420 + k * 26} y={lerp(700, 860, u)} r={14} op={1 - u} />;
        })}
        {t >= m('cuatro') && t < m('sube') && <Txt f="a" x={1000} y={710} textAnchor="middle" fontSize={22} fill={ROSA} opacity={e1(t, m('cuatro'))}>Negocios que se escapan</Txt>}
        {t >= m('sube') && (
          <g opacity={mejora}>
            <path d="M 990 700 L 1090 520" stroke={VERDE} strokeWidth={12} strokeLinecap="round" />
            <path d="M 1090 520 l -6 34 l -26 -16 Z" fill={VERDE} />
            <Txt f="a" x={1040} y={760} textAnchor="middle" fontSize={24} fill={VERDE} peso={700}>Rendimiento</Txt>
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
