import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Correo, Veces, BarrasDiv, Burbuja, Persona, Suelo, useMovil, e1, sm, lerp, cl, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * El empujón, no otra venta (Gong y Le Plaisir).
 * Toma 1: el correo se hunde en la bandeja y el empujón lo reflota; una oración ≈2 % frente a cinco ≈1 %: el doble.
 * Toma 2: cinco estilos de seguimiento: caso de estudio −47 %, llamada rápida −2 %, «¿qué opinas?» +9 %, reformular +27 %, despedida +89 %.
 * Toma 3: la paradoja del caso de estudio (+41 % en el primer correo, −47 % en el seguimiento) y el «olvido» de Le Plaisir.
 * Toma 4: tres ejemplos de seguridad electrónica: empujón, reformulación y despedida; el control vuelve al prospecto.
 */

const ID = 'ce13', P = 'ce-empujon';
const OTROS = [
  { de: 'Proveedor de software', asunto: 'webinar del jueves', color: AZUL_M },
  { de: 'Agencia de eventos', asunto: 'tu stand 2026', color: ROSA },
  { de: 'Consultora', asunto: 'diagnóstico gratuito', color: VERDE },
];

export const EmpujonCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('bump'), 'El empujón reflota el anterior'], [m('una'), 'Una oración, el doble'], [m('estilos'), 'Cinco estilos de seguimiento'], [m('despedida'), 'La despedida: +89 %'],
    [m('recordatorio'), 'Un recordatorio breve'], [m('paradoja'), 'La paradoja del caso'], [m('olvido'), 'El «olvido» de Le Plaisir'], [m('ejemplos'), 'Ejemplos: seguridad electrónica'], [m('control'), 'El control vuelve al prospecto'],
  ];
  // Posición de tu correo en la bandeja: se hunde con los nuevos y el empujón lo sube.
  const hunde = sm(t, 0.5, m('bump') - 0.5) * 3;
  const sube = sm(t, m('bump') + 0.5, m('bump') + 1.6);
  const pos = lerp(hunde, 0, sube);
  const ej = m('ejemplos');
  const ultimo = t >= m('desp') ? 2 : t >= m('reformulacion') ? 1 : 0;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El empujón">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · reflotar el correo */}
      <Toma t={t} a={0} b={m('estilos')}>
        <g opacity={e1(t, 0.2)}>
          <rect x={110} y={170} width={500} height={56 + 4 * 74 + 12} rx={20} fill={c.panel} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />
          <Txt f="a" x={134} y={208} fontSize={24} fill={c.tenue} peso={700}>Bandeja del prospecto</Txt>
          {OTROS.map((o, k) => {
            const y = 226 + (k + cl(k + 1 - pos)) * 74;
            return (
              <g key={o.de}>
                <circle cx={150} cy={y + 37} r={16} fill={o.color} />
                <Txt f="a" x={180} y={y + 32} fontSize={22} fill={c.texto} peso={700}>{o.de}</Txt>
                <Txt f="a" x={180} y={y + 58} fontSize={22} fill={c.tenue} peso={400}>{o.asunto}</Txt>
              </g>
            );
          })}
          <g transform={`translate(0 ${226 + pos * 74})`}>
            <rect x={118} y={4} width={484} height={66} rx={12} fill={NARANJA} opacity={0.16} />
            <circle cx={150} cy={37} r={16} fill={NARANJA} />
            <Txt f="a" x={180} y={32} fontSize={22} fill={c.texto} peso={700}>Tú</Txt>
            <Txt f="a" x={180} y={58} fontSize={22} fill={c.tenue} peso={400}>{t >= m('bump') ? 'RE: accesos de la bodega' : 'accesos de la bodega'}</Txt>
          </g>
        </g>
        {t >= m('bump') && t < m('bump') + 2.5 && <path d={`M 650 ${480 - 200 * sube} v -60 m -16 18 l 16 -18 l 16 18`} stroke={NARANJA} strokeWidth={7} fill="none" strokeLinecap="round" />}
        <Correo x={720} y={190} w={380} h={170} c={c} lineas={[0.95]} op={e1(t, m('una'))} />
        <Txt x={910} y={400} textAnchor="middle" fontSize={34} fill={VERDE} peso={800} opacity={e1(t, m('una'))}>1 oración · ≈2 %</Txt>
        <Correo x={720} y={440} w={380} h={230} c={c} lineas={[1, 0.9, 1, 0.85, 0.7]} op={e1(t, m('cinco'))} />
        <Txt x={910} y={710} textAnchor="middle" fontSize={34} fill={ROJO_M} peso={800} opacity={e1(t, m('cinco'))}>5 oraciones · ≈1 %</Txt>
        <Veces x={360} y={700} texto="El doble de respuestas" u={e1(t, m('doble'))} tam={32} color={VERDE} />
      </Toma>

      {/* 2 · cinco estilos */}
      <Toma t={t} a={m('estilos')} b={m('recordatorio')}>
        <Txt f="a" x={640} y={150} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('estilos'))}>Impacto del seguimiento en la respuesta</Txt>
        <BarrasDiv x0={640} y={220} xr={330} escala={4} t={t} c={c} alto={100} filas={[
          { r: 'Caso de estudio', v: -47, a: m('caso') },
          { r: 'Llamada rápida', v: -2, a: m('llamada') },
          { r: '«¿Qué opinas?»', v: 9, a: m('opinas') },
          { r: 'Reformular', v: 27, a: m('reform') },
          { r: 'Despedida', v: 89, a: m('despedida') },
        ]} activa={t >= m('despedida') ? 4 : -1} />
      </Toma>

      {/* 3 · la paradoja y el olvido */}
      <Toma t={t} a={m('recordatorio')} b={ej}>
        <Letrero x={600} y={180} texto="No es otra venta: es un recordatorio" id={ID} op={e1(t, m('recordatorio'))} />
        <g opacity={e1(t, m('paradoja'))}>
          <Correo x={150} y={260} w={400} h={250} c={c} lineas={[1, 0.8]} />
          <rect x={172} y={390} width={356} height={60} rx={12} fill={VERDE} opacity={0.18} />
          <Txt f="a" x={350} y={430} textAnchor="middle" fontSize={24} fill={c.texto}>Caso de estudio</Txt>
          <Txt x={350} y={560} textAnchor="middle" fontSize={40} fill={VERDE} peso={800}>+41 %</Txt>
          <Txt f="a" x={350} y={600} textAnchor="middle" fontSize={24} fill={c.tenue}>en el primer correo</Txt>
        </g>
        <g opacity={e1(t, m('paradoja') + 2.5)}>
          <Correo x={650} y={260} w={400} h={250} c={c} lineas={[0.7]} />
          <rect x={672} y={390} width={356} height={60} rx={12} fill={ROJO_M} opacity={0.18} />
          <Txt f="a" x={850} y={430} textAnchor="middle" fontSize={24} fill={c.texto}>Caso de estudio</Txt>
          <Txt x={850} y={560} textAnchor="middle" fontSize={40} fill={ROJO_M} peso={800}>−47 %</Txt>
          <Txt f="a" x={850} y={600} textAnchor="middle" fontSize={24} fill={c.tenue}>en el seguimiento</Txt>
        </g>
        <Letrero x={600} y={720} texto="Olvido: «¿alcanzaste a leer el anterior?»" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('olvido'))} tam={26} />
      </Toma>

      {/* 4 · tres ejemplos */}
      <Toma t={t} a={ej} b={fin + 1}>
        <Suelo y={820} isDark={isDark} x0={60} x1={1140} />
        <Persona id={ID} x={150} y={818} s={0.9} cuerpo={NARANJA} />
        <Persona id={ID} x={1050} y={818} s={0.9} cuerpo={AZUL_M} pelo="#5b3a1e" ojos={t >= m('control') ? 0.1 : 1} />
        {[
          { s: 'Empujón: «¿Alcanzaste a ver lo que te mandé sobre los accesos de la bodega?»', a: 'emp', y: 300 },
          { s: 'Reformulación: «¿Tiene sentido que te mande el diagnóstico de puntos ciegos?»', a: 'reformulacion', y: 460 },
          { s: 'Despedida: «Asumo que no es prioridad este trimestre; no te escribo más sobre esto, y si cambia, aquí estoy»', a: 'desp', y: 640 },
        ].map((b, k) => {
          if (t < m(b.a)) return null;
          const visible = !movil || k === ultimo;
          return visible ? (
            <g key={b.a} opacity={e1(t, m(b.a)) * (k < ultimo && !movil ? 0.55 : 1)}>
              <Burbuja x={movil ? 200 : 260} y={movil ? 560 : b.y} w={movil ? 900 : 820} texto={b.s} u={sm(t, m(b.a), m(b.a) + 3)} c={c} id={ID} tam={24} marca={k === 2} />
            </g>
          ) : null;
        })}
        <Txt f="a" x={1050} y={600} textAnchor="middle" fontSize={24} fill={VERDE} opacity={e1(t, m('control'))}>Sin presión</Txt>
      </Toma>
    </Lienzo>
  );
};
