import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Portatil, Temporizador, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Centra tu atención.
 * Toma 1: un foco de luz que barre varias fichas y se queda fijo en una sola, la prioritaria; las demás quedan a oscuras.
 * Toma 2: las notificaciones (correo, WhatsApp, CRM) rebotan alrededor del computador hasta que se silencian; un
 *         temporizador de 25 minutos. Al lado, una hora fragmentada en pedazos.
 * Toma 3: antes de empezar se define el avance real (un borrador, un anuncio, una lista depurada) como meta en la ficha.
 */

const ID = 'pr17', P = 'pr-atencion';
const NOTIS = [['Correo', AZUL_M], ['WhatsApp', VERDE], ['CRM', NARANJA], ['Chat', ROSA]];

export const AtencionPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Una sola tarea a la vez'], [m('prioritaria'), 'La prioritaria'], [m('desactiva'), 'Sin interrupciones'],
    [m('fragmentada'), 'Foco frente a fragmentos'], [m('real'), 'Define el avance real'],
  ];
  const barre = t < m('prioritaria') ? 0.5 + 0.5 * Math.sin(t * 1.4) : lerp(0.5 + 0.5 * Math.sin(m('prioritaria') * 1.4), 0.5, sm(t, m('prioritaria'), m('prioritaria') + 1));
  const silencio = sm(t, m('silencia'), m('silencia') + 1.2);
  const foco = sm(t, m('profundo'), m('fragmentada') - 0.3);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Centra tu atención">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el foco */}
      <Toma t={t} a={0} b={m('desactiva')}>
        {['Correo', 'Reporte', 'Propuesta', 'Redes', 'Pauta'].map((n, k) => {
          const x = 140 + k * 195, centro = k === 2;
          const luz = Math.max(0, 1 - Math.abs(barre * 4 - k) * 0.8);
          return <Ficha key={n} x={x} y={430} w={170} h={84} texto={n} c={c} color={centro ? NARANJA : GRIS} gris={!centro && t >= m('prioritaria')} tam={22} op={lerp(0.35, 1, luz)} />;
        })}
        <path d={`M 600 160 L ${140 + barre * 4 * 195 + 10} 540 L ${140 + barre * 4 * 195 + 160} 540 Z`} fill="#fde68a" opacity={0.35 * e1(t, m('una'))} />
        {t >= m('rapido') && <Letrero x={600} y={660} texto="Más rápido, menos errores, terminas antes" fondo={VERDE} id={ID} op={e1(t, m('rapido'))} tam={24} />}
      </Toma>

      {/* 2 · sin interrupciones */}
      <Toma t={t} a={m('desactiva')} b={m('real')}>
        <Portatil x={400} y={560} s={1.4} pantalla="#0b1220" />
        {NOTIS.map(([n, col], k) => {
          const a = t * 1.3 + k * 1.57;
          const r = lerp(200, 0, silencio);
          return (
            <g key={n} opacity={(1 - silencio) * e1(t, m('desactiva') + 0.3 * k)}>
              <rect x={400 + r * Math.cos(a) - 70} y={420 + r * 0.6 * Math.sin(a) - 22} width={140} height={44} rx={22} fill={col as string} />
              <Txt f="a" x={400 + r * Math.cos(a)} y={428 + r * 0.6 * Math.sin(a)} textAnchor="middle" fontSize={20} fill="#fff" peso={700}>{n}</Txt>
            </g>
          );
        })}
        {t >= m('silencia') && <Temporizador x={400} y={300} r={70} u={foco} rotulo="25 min" c={c} tam={26} op={silencio} />}
        {t >= m('fragmentada') && (
          <g opacity={e1(t, m('fragmentada'))}>
            <Txt f="a" x={880} y={290} textAnchor="middle" fontSize={24} fill={c.texto} peso={700}>Una hora fragmentada</Txt>
            {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={720 + (k % 3) * 110 + (k % 2) * 8} y={320 + Math.floor(k / 3) * 90} width={90} height={70} rx={12} fill={GRIS} opacity={0.6} transform={`rotate(${k * 7 - 15} ${765 + (k % 3) * 110} ${355 + Math.floor(k / 3) * 90})`} />)}
            <Txt f="a" x={880} y={560} textAnchor="middle" fontSize={24} fill={c.texto} peso={700}>Foco profundo</Txt>
            <rect x={720} y={580} width={320} height={70} rx={14} fill={VERDE} />
          </g>
        )}
      </Toma>

      {/* 3 · el avance real */}
      <Toma t={t} a={m('real')} b={fin + 1}>
        <Persona id={ID} x={250} y={700} s={0.95} cuerpo={NARANJA} />
        {['El borrador de la propuesta', 'El texto de un anuncio', 'La lista de prospectos depurada'].map((n, k) => (
          <Ficha key={n} x={420} y={260 + k * 120} w={600} h={96} texto={`Meta: ${n}`} c={c} color={[NARANJA, ROSA, AZUL_M][k]} tam={26} op={e1(t, m('real') + 0.8 * k)} />
        ))}
        {t >= m('disperses') && <Letrero x={720} y={700} texto="Sin dispersarte en la misma tarea" fondo={VERDE} id={ID} op={e1(t, m('disperses'))} tam={24} />}
      </Toma>
    </Lienzo>
  );
};
