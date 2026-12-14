import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Contrato, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Mejora tus habilidades clave.
 * Toma 1: frente a «Presentar a la gerencia» la persona retrocede porque no la domina; la barra de dominio sube y,
 *         con ella, la persona da el paso hacia la tarea.
 * Toma 2: una estantería se llena de habilidades (prospección, objeciones, pauta, análisis); en el traslado, audífonos y
 *         ondas de un pódcast.
 * Toma 3: un certificado de curso y la barra de eficiencia que sube.
 */

const ID = 'pr12', P = 'pr-habilidades';
const LIBROS = ['Prospección', 'Objeciones', 'Pauta', 'Análisis'];

export const HabilidadesPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Postergas lo que no dominas'], [m('mejorar'), 'Mejora en esas tareas'], [m('clave'), 'Factor clave'],
    [m('actualizate'), 'Actualízate'], [m('muertos'), 'Tiempos muertos'], [m('cursos'), 'Toma los cursos'],
  ];
  const dominio = t < m('mejorar') ? 0.25 : lerp(0.25, 0.9, sm(t, m('mejorar') + 0.5, m('lanzas')));
  const avanza = sm(t, m('lanzas'), m('lanzas') + 1.5);
  const ef = sm(t, m('eficiente'), m('eficiente') + 1.8);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Mejora tus habilidades clave">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · dominar para lanzarse */}
      <Toma t={t} a={0} b={m('actualizate')}>
        <Ficha x={680} y={360} w={420} h={110} texto="Presentar a la gerencia" c={c} color={ROSA} tam={28} op={e1(t, 0.2)} />
        <Persona id={ID} x={lerp(lerp(330, 270, sm(t, m('dominas'), m('dominas') + 1)), 590, avanza)} y={700} s={0.95} cuerpo={AZUL_M} />
        <g opacity={e1(t, m('mejorar'))}>
          <Txt f="a" x={300} y={250} fontSize={26} fill={c.texto} peso={600}>Dominio</Txt>
          <rect x={300} y={268} width={300} height={34} rx={17} fill={c.panel2} />
          <rect x={300} y={268} width={300 * dominio} height={34} rx={17} fill={dominio > 0.6 ? VERDE : NARANJA} />
        </g>
        {t >= m('dominas') && t < m('mejorar') && <Txt x={300} y={520} textAnchor="middle" fontSize={70} fill={c.tenue} peso={700} opacity={e1(t, m('dominas'))}>?</Txt>}
        {t >= m('clave') && <Letrero x={890} y={560} texto="Un factor clave de la productividad" fondo={NARANJA} id={ID} op={e1(t, m('clave'))} tam={24} />}
      </Toma>

      {/* 2 · la estantería y los tiempos muertos */}
      <Toma t={t} a={m('actualizate')} b={m('cursos')}>
        <g opacity={e1(t, m('actualizate'))}>
          <rect x={130} y={560} width={480} height={22} rx={6} fill={GRIS} />
          {LIBROS.map((n, k) => (
            <g key={n} opacity={e1(t, m('prospeccion') + 0.5 * k)}>
              <rect x={150 + k * 115} y={300} width={100} height={260} rx={10} fill={[AZUL_M, ROSA, NARANJA, VERDE][k]} />
              <Txt f="a" x={200 + k * 115} y={430} textAnchor="middle" fontSize={22} fill="#fff" peso={700} transform={`rotate(-90 ${200 + k * 115} 430)`}>{n}</Txt>
            </g>
          ))}
        </g>
        {t >= m('muertos') && (
          <g opacity={e1(t, m('muertos'))}>
            <rect x={700} y={420} width={380} height={170} rx={40} fill={c.panel2} />
            <rect x={740} y={440} width={110} height={70} rx={12} fill={c.panel} /><rect x={870} y={440} width={110} height={70} rx={12} fill={c.panel} />
            <circle cx={780} cy={600} r={34} fill={GRIS} /><circle cx={1000} cy={600} r={34} fill={GRIS} />
            <Persona id={ID} x={930} y={520} s={0.45} cuerpo={AZUL_M} />
            <path d="M 905 452 q 25 -32 50 0" stroke={c.texto} strokeWidth={6} fill="none" />
            <Txt f="a" x={890} y={680} textAnchor="middle" fontSize={24} fill={c.texto}>En el traslado</Txt>
          </g>
        )}
        {t >= m('podcast') && [0, 1, 2].map((k) => {
          const u = ((t - m('podcast')) * 0.7 + k / 3) % 1;
          return <path key={k} d={`M ${990 + 40 * u} ${400 - 30 * u} q 16 -18 0 -36`} stroke={NARANJA} strokeWidth={5} fill="none" opacity={1 - u} transform={`scale(${1 + u * 0.4})`} transform-origin="990 400" />;
        })}
        {t >= m('podcast') && <Letrero x={890} y={340} texto="Pódcast y audiolibros" fondo={NARANJA} id={ID} op={e1(t, m('podcast'))} tam={24} />}
      </Toma>

      {/* 3 · cursos y eficiencia */}
      <Toma t={t} a={m('cursos')} b={fin + 1}>
        <Contrato x={380} y={470} s={1.4} firma={sm(t, m('cursos') + 0.5, m('cursos') + 2)} titulo="Curso completado" op={e1(t, m('cursos'))} />
        <g opacity={e1(t, m('eficiente'))}>
          <Txt f="a" x={700} y={420} fontSize={28} fill={c.texto} peso={700}>Eficiencia</Txt>
          <rect x={700} y={440} width={380} height={44} rx={22} fill={c.panel2} />
          <rect x={700} y={440} width={380 * lerp(0.4, 0.9, ef)} height={44} rx={22} fill={VERDE} />
          <Txt f="a" x={700} y={560} fontSize={24} fill={c.tenue}>Soluciones más completas</Txt>
        </g>
      </Toma>
    </Lienzo>
  );
};
