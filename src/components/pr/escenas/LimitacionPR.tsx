import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Identifica tu limitación principal.
 * Toma 1: una botella con el cuello estrecho: las tareas (esferas) hacen fila para pasar; alrededor del cuello aparecen
 *         las cuatro posibles causas (habilidad, decisión, recurso, proceso).
 * Toma 2: dos tuberías: en ventas el estrechamiento está en las reuniones; en marketing, en las aprobaciones.
 * Toma 3: las preguntas para encontrarlo y, al resolver esa única restricción, el cuello se ensancha y el flujo se acelera.
 */

const ID = 'pr13', P = 'pr-limitacion';
const CAUSAS = [['Una habilidad', 'habilidad', 310, 330], ['Una decisión', 'decision', 890, 330], ['Un recurso', 'recurso', 310, 560], ['Una parte del proceso', 'proceso', 890, 560]];

export const LimitacionPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Siempre hay un factor'], [m('cuello'), 'El cuello de botella'], [m('ventas'), 'Dónde suele estar'],
    [m('preguntas'), 'Hazte estas preguntas'], [m('rinde'), 'Resuelve esa única restricción'],
  ];
  const abre = sm(t, m('rinde'), m('rinde') + 1.6);
  const cuello = lerp(36, 130, abre);
  const vel = lerp(0.25, 1.1, abre);
  const botella = (cx: number, top: number, op: number, n: number, ancho: number, velo: number) => (
    <g opacity={op}>
      <path d={`M ${cx - 150} ${top + 420} V ${top + 200} Q ${cx - 150} ${top + 140} ${cx - ancho / 2} ${top + 100} V ${top} H ${cx + ancho / 2} V ${top + 100} Q ${cx + 150} ${top + 140} ${cx + 150} ${top + 200} V ${top + 420} Z`} fill={AZUL_M} opacity={0.2} />
      {Array.from({ length: n }, (_, k) => {
        const u = (t * velo * 0.25 + k / n) % 1;
        const y = top + 400 - 420 * u, dentro = y > top + 120;
        const x = dentro ? cx + Math.sin(k * 2.3) * 90 * Math.min(1, (y - top - 120) / 150) : cx;
        return <circle key={k} cx={x} cy={y} r={14} fill={[NARANJA, ROSA, VERDE][k % 3]} opacity={u < 0.95 ? 1 : 0} />;
      })}
    </g>
  );

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Identifica tu limitación principal">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la botella y sus causas */}
      <Toma t={t} a={0} b={m('ventas')}>
        {botella(600, 260, e1(t, m('factor')), 12, 40, 0.3)}
        {t >= m('cuello') && <Letrero x={600} y={220} texto="Cuello de botella" fondo={ROSA} id={ID} op={e1(t, m('cuello'))} tam={26} />}
        {CAUSAS.map(([n, k, x, y]) => <Letrero key={k as string} x={x as number} y={y as number} texto={n as string} fondo={GRIS} id={ID} op={e1(t, m(k as string))} tam={24} />)}
      </Toma>

      {/* 2 · ventas y marketing */}
      <Toma t={t} a={m('ventas')} b={m('clave')}>
        {[['Ventas', ['Prospectos', 'Reuniones', 'Cierres'], 'ventas', 280], ['Marketing', ['Ideas', 'Aprobaciones', 'Publicado'], 'marketing', 560]].map(([rol, etapas, k, y0]) => (
          <g key={rol as string} opacity={e1(t, m(k as string))}>
            <Txt f="a" x={120} y={(y0 as number) - 20} fontSize={28} fill={c.texto} peso={700}>{rol as string}</Txt>
            {(etapas as string[]).map((e, j) => {
              const estrecho = j === 1;
              const h = estrecho ? 46 : 120;
              return (
                <g key={e}>
                  <rect x={120 + j * 330} y={(y0 as number) + (120 - h) / 2} width={300} height={h} rx={estrecho ? 23 : 20} fill={estrecho ? ROSA : AZUL_M} opacity={estrecho ? 0.9 : 0.3} />
                  <Txt f="a" x={270 + j * 330} y={(y0 as number) + (estrecho ? 155 : 70)} textAnchor="middle" fontSize={24} fill={estrecho ? ROSA : c.texto} peso={700}>{e}</Txt>
                </g>
              );
            })}
          </g>
        ))}
      </Toma>

      {/* 3 · las preguntas y la restricción resuelta */}
      <Toma t={t} a={m('clave')} b={fin + 1}>
        {botella(330, 300, e1(t, m('clave')), 14, cuello, vel)}
        {['¿Qué me detiene ahora mismo?', '¿Qué cosa aceleraría todo?', '¿Qué parte siempre se traba?', '¿Qué estoy esperando?'].map((q, k) => (
          <g key={q} opacity={e1(t, m('preguntas') + 0.8 * k) * (t >= m('una') && k !== 1 ? 0.4 : 1)}>
            <rect x={600} y={250 + k * 115} width={510} height={90} rx={18} fill={k === 1 && t >= m('una') ? NARANJA : c.panel2} />
            <Txt f="a" x={630} y={305 + k * 115} fontSize={26} fill={k === 1 && t >= m('una') ? '#fff' : c.texto} peso={600}>{q}</Txt>
          </g>
        ))}
        {t >= m('rinde') && <Letrero x={330} y={800} texto="Fluye todo lo demás" fondo={VERDE} id={ID} op={e1(t, m('rinde') + 0.8)} tam={26} />}
      </Toma>
    </Lienzo>
  );
};
