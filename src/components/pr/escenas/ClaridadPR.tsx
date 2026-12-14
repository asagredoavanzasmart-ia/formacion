import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Hoja, Calendario, Reloj, Visto, Cruz, Flecha, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Define qué quieres lograr.
 * Toma 1: una tarea vaga («Campaña de diciembre») se ve borrosa y la persona duda; una lupa la enfoca y se vuelve
 *         «3 anuncios · aprobar el jueves 12:00»: el primer paso aparece solo.
 * Toma 2: los tres movimientos: escribirlo (una hoja que se llena), ponerle fecha y hora (calendario y reloj; si vas
 *         atrasado, el reloj se apura) y bajarlo a pasos numerados que se empiezan de inmediato.
 * Toma 3: en ventas, «cerrar el trimestre» no se hace hoy; «llamar a los prospectos que pidieron cotización», sí.
 */

const ID = 'pr02', P = 'pr-claridad';
const PASOS = ['Revisar el brief', 'Escribir 3 titulares', 'Armar los anuncios', 'Enviar a aprobación'];

export const ClaridadPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Todo empieza por la claridad'], [m('falta'), 'Sin claridad, postergas'], [m('clara'), 'Clara: el primer paso aparece'],
    [m('escribe'), 'Escríbelo'], [m('fecha'), 'Fecha y hora límite'], [m('lista'), 'Pasos en secuencia'], [m('ventas'), 'En ventas, igual'],
  ];
  const foco = sm(t, m('clara') - 0.6, m('clara') + 0.8);
  const blur = lerp(7, 0, foco);
  const lupa = sm(t, m('clara') - 1.4, m('clara') + 0.6);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Define qué quieres lograr">
      <defs><filter id={`${ID}-borroso`} x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation={blur} /></filter></defs>
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · de vago a claro */}
      <Toma t={t} a={0} b={m('escribe')}>
        <Persona id={ID} x={250} y={720} s={1.05} cuerpo={AZUL_M} />
        <g filter={blur > 0.2 ? `url(#${ID}-borroso)` : undefined} opacity={e1(t, m('define'))}>
          <Ficha x={470} y={300} w={560} h={120} texto={foco < 0.5 ? 'Campaña de diciembre' : '3 anuncios · aprobar el jueves 12:00'} c={c} color={foco < 0.5 ? GRIS : NARANJA} tam={30} />
        </g>
        {t >= m('falta') && t < m('clara') && (
          <g opacity={e1(t, m('falta'))}>
            <Txt x={250} y={470} textAnchor="middle" fontSize={80} fill={c.tenue} peso={700}>?</Txt>
            <Letrero x={750} y={520} texto="Sin claridad → postergación" fondo={GRIS} id={ID} tam={28} />
          </g>
        )}
        {t >= m('clara') - 1.4 && (
          <g transform={`translate(${lerp(1080, 760, lupa)} ${lerp(260, 360, lupa)})`} opacity={1 - sm(t, m('clara') + 1.2, m('clara') + 2)}>
            <circle r={62} fill="#cfe8ff" opacity={0.35} /><circle r={62} fill="none" stroke={GRIS} strokeWidth={12} />
            <rect x={40} y={40} width={22} height={80} rx={10} fill={GRIS} transform="rotate(-45 40 40)" />
          </g>
        )}
        {t >= m('paso') && (
          <g opacity={e1(t, m('paso'))}>
            <Flecha x1={750} y1={440} x2={750} y2={560} color={NARANJA} grosor={8} u={sm(t, m('paso'), m('paso') + 0.8)} />
            <Ficha x={560} y={580} w={380} h={84} texto="Paso 1: revisar el brief" c={c} color={VERDE} tam={26} op={e1(t, m('paso') + 0.6)} />
          </g>
        )}
      </Toma>

      {/* 2 · escribir, fecha y hora, pasos */}
      <Toma t={t} a={m('escribe')} b={m('ventas')}>
        <g opacity={e1(t, m('escribe'))}>
          <Hoja x={250} y={420} w={240} h={310} lineas={Math.round(lerp(1, 7, sm(t, m('escribe'), m('escribe') + 3)))} color={GRIS} />
          <Txt f="a" x={250} y={630} textAnchor="middle" fontSize={26} fill={c.tenue}>Escríbelo</Txt>
        </g>
        {t >= m('fecha') && (
          <g opacity={e1(t, m('fecha'))}>
            <Calendario x={560} y={330} s={0.9} marcados={4} />
            <Reloj x={560} y={520} r={60} t={t >= m('atrasado') ? t * 6 : t * 0.5} aro={t >= m('atrasado') ? ROSA : NARANJA} />
            <Txt f="a" x={560} y={630} textAnchor="middle" fontSize={26} fill={c.tenue}>Jueves · 12:00</Txt>
          </g>
        )}
        {t >= m('atrasado') && t < m('lista') && <Letrero x={560} y={220} texto="¿Vas atrasado? Apura" fondo={ROSA} id={ID} op={e1(t, m('atrasado'))} tam={26} />}
        {PASOS.map((p, k) => t >= m('lista') + 0.6 * k && (
          <g key={p}>
            <Ficha x={720} y={240 + k * 105} w={400} h={84} texto={`${k + 1}. ${p}`} c={c} color={AZUL_M} tam={24} op={e1(t, m('lista') + 0.6 * k)} listo={k === 0 && t >= m('actua') + 0.5} />
          </g>
        ))}
        {t >= m('actua') && <Letrero x={920} y={720} texto="Actúa de inmediato" fondo={VERDE} id={ID} op={e1(t, m('actua'))} tam={26} />}
      </Toma>

      {/* 3 · en ventas: lo que no se puede hacer hoy y lo que sí */}
      <Toma t={t} a={m('ventas')} b={fin + 1}>
        <Ficha x={140} y={330} w={420} h={110} texto="Cerrar el trimestre" c={c} gris tam={30} op={e1(t, m('ventas'))} />
        {t >= m('ventas') + 1 && <Cruz x={350} y={500} r={40} op={e1(t, m('ventas') + 1)} />}
        <Txt f="a" x={350} y={590} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('ventas') + 1)}>No se puede hacer hoy</Txt>
        <Ficha x={640} y={330} w={420} h={110} texto="Llamar a los prospectos" c={c} color={NARANJA} tam={30} op={e1(t, m('llamar'))} listo={t >= m('llamar') + 1} />
        {t >= m('llamar') + 1 && <Visto x={850} y={500} r={40} op={e1(t, m('llamar') + 1)} />}
        <Txt f="a" x={850} y={590} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('llamar') + 1)}>que pidieron cotización: hoy</Txt>
        {t >= m('sigo') && <Letrero x={600} y={720} texto="¿Con qué sigo después?" id={ID} op={e1(t, m('sigo'))} tam={32} />}
      </Toma>
    </Lienzo>
  );
};
