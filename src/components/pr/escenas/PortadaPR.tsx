import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Sapo, Ficha, Tablero, colX, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Portada: productividad inteligente.
 * Toma 1: la semana ideal; tres fichas (seguimientos, campaña, propuesta) se marcan listas, y la idea: mover mejor, no hacer más.
 * Toma 2: el tablero de tres columnas; las tareas avanzan… y una se estanca.
 * Toma 3: el libro de Brian Tracy y el sapo sobre la llamada difícil; al comérselo primero, el resto del tablero fluye.
 */

const ID = 'pr01', P = 'pr-portada';
const RUTA = ['Claridad', 'Prioridad', 'Ventaja', 'Impulso', 'Foco', 'Tecnología'];

export const PortadaPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Imagina tu semana'], [m('inteligente'), 'Productividad inteligente'], [m('tablero'), 'Tu trabajo vive en un tablero'],
    [m('tracy'), 'Brian Tracy · 21 técnicas'], [m('sapo'), 'El sapo del día'], [m('tecnicas'), 'El recorrido'],
  ];

  // Toma 2: cuatro fichas que avanzan de columna; la tercera se estanca en «En curso».
  const TX = 110, TW = 980;
  const col = (k: number) => colX(TX, TW, k) + 20;
  const FICHAS = [
    { texto: 'Prospectos', color: AZUL_M, a: m('tablero') + 1, b: m('tablero') + 3.5, hasta: 2 },
    { texto: 'Cotización', color: NARANJA, a: m('tablero') + 2, b: m('tablero') + 4.5, hasta: 2 },
    { texto: 'Campaña', color: ROSA, a: m('tablero') + 3, b: m('estanca') - 1, hasta: 1 },
    { texto: 'Contenido', color: VERDE, a: m('tablero') + 4, b: m('estanca'), hasta: 0 },
  ];

  // Toma 3: el sapo se come en «primero» y las fichas pasan a «Listo» en «facil».
  const comido = sm(t, m('primero') + 0.3, m('primero') + 1.3);
  const fluye = sm(t, m('facil'), m('facil') + 2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Productividad inteligente">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la semana ideal */}
      <Toma t={t} a={0} b={m('tablero')}>
        {[['Seguimientos al día', AZUL_M, 'seguimientos'], ['Campaña a tiempo', ROSA, 'campana'], ['Propuesta enviada', NARANJA, 'propuesta']].map(([txt, col2, k], i) => (
          <Ficha key={k} x={330} y={230 + i * 120} w={540} h={92} texto={txt} c={c} color={col2} tam={30} op={e1(t, m(k))} listo={t >= m(k) + 0.8} />
        ))}
        {t >= m('inteligente') && <Letrero x={600} y={640} texto="Productividad inteligente" id={ID} op={e1(t, m('inteligente'))} tam={32} />}
        {t >= m('mover') && (
          <g opacity={e1(t, m('mover'))}>
            <Txt f="a" x={420} y={745} textAnchor="middle" fontSize={30} fill={c.tenue}>No es hacer más</Txt>
            <path d="M 560 735 h 70" stroke={GRIS} strokeWidth={5} strokeLinecap="round" /><path d="M 630 735 l -14 -10 v 20 Z" fill={GRIS} />
            <Txt f="a" x={790} y={745} textAnchor="middle" fontSize={30} fill={NARANJA} peso={700}>es mover mejor</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · el tablero: unas avanzan, otra se estanca */}
      <Toma t={t} a={m('tablero')} b={m('tracy')}>
        <Tablero x={TX} y={200} w={TW} h={560} c={c} op={e1(t, m('tablero'))} />
        {FICHAS.map((f, i) => {
          const u = sm(t, f.a, f.b);
          const pasos = u * f.hasta;
          const k = Math.min(f.hasta, Math.floor(pasos)), fr = pasos - k;
          const x = lerp(col(k), col(Math.min(f.hasta, k + 1)), sm(fr, 0, 1));
          const atascada = i === 2 && t >= m('estanca');
          return <Ficha key={f.texto} x={x} y={270 + i * 115} w={270} h={88} texto={f.texto} c={c} color={f.color} gris={atascada} op={e1(t, f.a - 0.8)} listo={f.hasta === 2 && u >= 1} rot={atascada ? 2 * Math.sin(t * 6) : 0} />;
        })}
        {t >= m('estanca') && <Letrero x={colX(TX, TW, 1) + 160} y={560} texto="Se estanca" fondo={GRIS} id={ID} op={e1(t, m('estanca'))} tam={26} />}
      </Toma>

      {/* 3 · el libro de Tracy y el sapo */}
      <Toma t={t} a={m('tracy')} b={fin + 1}>
        <g opacity={e1(t, m('tracy')) * (t >= m('sapo') ? 1 - sm(t, m('sapo'), m('sapo') + 0.8) : 1)}>
          <rect x={470} y={210} width={260} height={360} rx={12} fill={SAPO_LIBRO} />
          <rect x={470} y={210} width={26} height={360} rx={8} fill="#000" opacity={0.18} />
          <Txt f="u" x={612} y={300} textAnchor="middle" fontSize={34} fill="#fff" peso={700}>¡Tráguese</Txt>
          <Txt f="u" x={612} y={344} textAnchor="middle" fontSize={34} fill="#fff" peso={700}>ese sapo!</Txt>
          <Sapo x={612} y={500} s={0.62} t={t} />
          <Txt f="a" x={612} y={548} textAnchor="middle" fontSize={22} fill="#fff">Brian Tracy</Txt>
          <Letrero x={600} y={650} texto="21 técnicas contra la postergación" id={ID} op={e1(t, m('veintiuna'))} tam={28} />
        </g>
        {t >= m('sapo') && (
          <g opacity={e1(t, m('sapo'))}>
            <Tablero x={TX} y={200} w={TW} h={560} c={c} />
            <Ficha x={col(0)} y={345} w={270} h={88} texto="Llamada difícil" c={c} color={ROSA} op={1 - comido} />
            <Sapo x={col(0) + 135} y={333} s={0.55 * (1 - 0.9 * comido)} t={t} boca={t >= m('primero') ? sm(t, m('primero') - 0.3, m('primero') + 0.3) : 0} op={1 - sm(comido, 0.7, 1)} />
            {t >= m('llamada') && t < m('primero') && <Letrero x={col(0) + 135} y={480} texto="El sapo: lo más incómodo" fondo={ROSA} id={ID} op={e1(t, m('llamada'))} tam={24} />}
            {[['Prospectos', AZUL_M], ['Cotización', NARANJA], ['Campaña', ROSA], ['Contenido', VERDE]].map(([txt, col2], i) => (
              <Ficha key={txt} x={lerp(col(i % 2), col(2), fluye)} y={lerp(i % 2 ? 470 + i * 70 : 560 + i * 70, 270 + i * 110, fluye)} w={270} h={84} texto={txt} c={c} color={col2} listo={fluye >= 1} />
            ))}
            {t >= m('primero') && <Letrero x={600} y={800} texto="Cómetelo primero" fondo={VERDE} id={ID} op={e1(t, m('primero')) * (t >= m('tecnicas') ? 0 : 1)} tam={28} />}
          </g>
        )}
        {t >= m('tecnicas') && RUTA.map((r, k) => (
          <Letrero key={r} x={150 + k * 180} y={830} texto={r} fondo={k % 2 ? NARANJA : AZUL_M} id={ID} op={e1(t, m('tecnicas') + 0.6 * k)} tam={22} />
        ))}
      </Toma>
    </Lienzo>
  );
};

const SAPO_LIBRO = '#1f6f3f';
