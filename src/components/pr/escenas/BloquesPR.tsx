import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Hoja, Persona, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Crea grandes periodos de tiempo.
 * Toma 1: dos agendas del mismo día: una partida en veinte pedacitos y otra con un bloque largo y protegido (un candado
 *         de escudo alrededor). La calidad, la concentración y la velocidad suben en el bloque profundo.
 * Toma 2: antes de entrar al bloque se arma la mesa: briefs, referencias, archivos, contactos y correcciones vuelan a la
 *         carpeta; el foco no se corta.
 * Toma 3: el bloque se reserva para lo difícil (estrategia de campaña, preparar una negociación) y no para lo pequeño;
 *         una semana con una mañana completa para prospectar.
 */

const ID = 'pr20', P = 'pr-bloques';
const MATERIALES = ['Brief', 'Referencias', 'Archivos', 'Contactos', 'Correcciones'];

export const BloquesPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Bloques largos y protegidos'], [m('fragmentacion'), 'Sin fragmentar'], [m('prepara'), 'Prepara antes'],
    [m('impacto'), 'Para lo de mayor impacto'], [m('manana'), 'Una mañana para prospectar'],
  ];
  const vuela = (k: number) => sm(t, m('prepara') + 0.6 * k, m('prepara') + 0.6 * k + 1);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Crea grandes periodos de tiempo">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · fragmentado frente a bloque */}
      <Toma t={t} a={0} b={m('prepara')}>
        <Txt f="a" x={330} y={230} textAnchor="middle" fontSize={26} fill={c.tenue} peso={700} opacity={e1(t, m('fragmentacion'))}>Fragmentado</Txt>
        {Array.from({ length: 16 }, (_, k) => (
          <rect key={k} x={180 + (k % 4) * 78} y={260 + Math.floor(k / 4) * 110} width={64} height={90} rx={10} fill={[GRIS, AZUL_M, GRIS, ROSA][k % 4]} opacity={0.6 * e1(t, m('fragmentacion'))} />
        ))}
        <Txt f="a" x={870} y={230} textAnchor="middle" fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('bloques'))}>Bloque profundo</Txt>
        <g opacity={e1(t, m('bloques'))}>
          <rect x={720} y={260} width={300} height={420} rx={22} fill={VERDE} opacity={0.85} />
          <Txt f="a" x={870} y={480} textAnchor="middle" fontSize={28} fill="#fff" peso={700}>3 horas</Txt>
          <path d="M 700 250 h 340 v 200 q 0 140 -170 250 q -170 -110 -170 -250 Z" fill="none" stroke={NARANJA} strokeWidth={6} opacity={e1(t, m('profundos'))} />
        </g>
        {t >= m('profundos') && ['Calidad', 'Concentración', 'Velocidad'].map((n, k) => (
          <Letrero key={n} x={870} y={790} texto={n} fondo={VERDE} id={ID} tam={22} op={k === Math.min(2, Math.floor((t - m('profundos')) / 1.6)) ? e1(t, m('profundos') + 1.6 * k) : 0} />
        ))}
      </Toma>

      {/* 2 · preparar la mesa */}
      <Toma t={t} a={m('prepara')} b={m('impacto')}>
        <Persona id={ID} x={300} y={700} s={0.95} cuerpo={AZUL_M} />
        <path d="M 640 520 h 140 l 30 -36 h 330 v 300 h -500 Z" fill={NARANJA} opacity={0.25} />
        {MATERIALES.map((n, k) => (
          <g key={n}>
            <Hoja x={lerp(160 + k * 200, 780 + (k % 3) * 110, vuela(k))} y={lerp(260, 600 + Math.floor(k / 3) * 70, vuela(k))} w={70} h={86} rot={lerp(-10, 0, vuela(k))} lineas={3} color={[AZUL_M, ROSA, NARANJA, VERDE, GRIS][k]} op={e1(t, m('prepara') + 0.3 * k)} />
            <Txt f="a" x={160 + k * 200} y={340} textAnchor="middle" fontSize={20} fill={c.tenue} opacity={e1(t, m('prepara') + 0.3 * k) * (1 - vuela(k))}>{n}</Txt>
          </g>
        ))}
        {t >= m('foco') && <Letrero x={890} y={430} texto="Sin cortar el foco" fondo={VERDE} id={ID} op={e1(t, m('foco'))} tam={24} />}
      </Toma>

      {/* 3 · el bloque para lo difícil */}
      <Toma t={t} a={m('impacto')} b={fin + 1}>
        <g opacity={e1(t, m('impacto'))}>
          <rect x={120} y={240} width={420} height={360} rx={22} fill={VERDE} opacity={0.85} />
          <Txt f="a" x={330} y={290} textAnchor="middle" fontSize={26} fill="#fff" peso={700}>Tu bloque</Txt>
        </g>
        {t >= m('dificil') && ['Estrategia de campaña', 'Preparar la negociación'].map((n, k) => (
          <Ficha key={n} x={150} y={330 + k * 120} w={360} h={90} texto={n} c={c} color={[ROSA, NARANJA][k]} tam={22} op={e1(t, m('dificil') + (k ? m('negociacion') - m('dificil') : 0))} />
        ))}
        {t >= m('pequenas') && ['Ordenar correos', 'Cambiar un color'].map((n, k) => (
          <Ficha key={n} x={620} y={lerp(280 + k * 110, 640 + k * 70, sm(t, m('pequenas') + 0.8, m('pequenas') + 1.8))} w={300} h={78} texto={n} c={c} gris tam={22} op={e1(t, m('pequenas')) * 0.8} />
        ))}
        {t >= m('manana') && ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((d, k) => (
          <g key={d} opacity={e1(t, m('manana') + 0.15 * k)}>
            <rect x={620 + k * 92} y={260} width={80} height={240} rx={12} fill={c.panel2} />
            {k === 1 && <rect x={620 + k * 92} y={260} width={80} height={110} rx={12} fill={NARANJA} />}
            <Txt f="a" x={660 + k * 92} y={530} textAnchor="middle" fontSize={20} fill={c.texto}>{d}</Txt>
          </g>
        ))}
        {t >= m('manana') && <Letrero x={850} y={600} texto="Mañana para prospectar" fondo={NARANJA} id={ID} op={e1(t, m('manana') + 0.8)} tam={22} />}
      </Toma>
    </Lienzo>
  );
};
