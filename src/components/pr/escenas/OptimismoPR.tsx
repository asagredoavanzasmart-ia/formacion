import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Telefono, Cruz, Visto, Ficha, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Optimismo práctico.
 * Toma 1: una persona con su medidor de energía, que sube con la actitud enfocada en soluciones; a su alrededor llueven
 *         los «no» del trabajo comercial.
 * Toma 2: el globo «esto va a ser un problema» se transforma en «voy a avanzar un poco y ver qué sale»; una lista de lo
 *         que sí está claro se marca y la nube de la queja se disuelve.
 * Toma 3: micropasos como escalones chicos (borrador, asunto, idea, nota); después de una llamada fallida, el teléfono
 *         siguiente ya está sonando.
 */

const ID = 'pr15', P = 'pr-optimismo';

export const OptimismoPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Cómo te hablas'], [m('positiva'), 'Enfocada en soluciones'], [m('rechazos'), 'Rechazos todos los días'],
    [m('problema'), 'Cambia la frase'], [m('funciona'), 'Lo que sí funciona'], [m('micropasos'), 'Micropasos'], [m('llamada'), 'La siguiente llamada'],
  ];
  const energia = t < m('positiva') ? 0.35 : lerp(0.35, 0.9, sm(t, m('energia'), m('energia') + 1.6));
  const cambia = sm(t, m('avanzar') - 0.2, m('avanzar') + 0.8);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Optimismo práctico">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la energía y los rechazos */}
      <Toma t={t} a={0} b={m('problema')}>
        <Persona id={ID} x={600} y={720} s={1.05} cuerpo={AZUL_M} />
        <g opacity={e1(t, m('hablas'))}>
          <rect x={780} y={300} width={70} height={300} rx={20} fill={c.panel2} />
          <rect x={790} y={310 + 280 * (1 - energia)} width={50} height={280 * energia} rx={14} fill={energia > 0.6 ? VERDE : NARANJA} />
          <Txt f="a" x={815} y={650} textAnchor="middle" fontSize={22} fill={c.texto} peso={600}>Energía</Txt>
        </g>
        {t >= m('rechazos') && [0, 1, 2, 3].map((k) => {
          const u = ((t - m('rechazos')) * 0.4 + k / 4) % 1;
          return (
            <g key={k} opacity={Math.sin(Math.PI * u)}>
              <rect x={180 + k * 70} y={lerp(200, 640, u)} width={70} height={44} rx={12} fill={GRIS} />
              <Txt f="a" x={215 + k * 70} y={lerp(231, 671, u)} textAnchor="middle" fontSize={22} fill="#fff" peso={700}>No</Txt>
            </g>
          );
        })}
      </Toma>

      {/* 2 · cambiar la frase y mirar lo que sí funciona */}
      <Toma t={t} a={m('problema')} b={m('micropasos')}>
        <Persona id={ID} x={220} y={720} s={0.95} cuerpo={AZUL_M} />
        <g opacity={e1(t, m('problema'))}>
          <rect x={320} y={240} width={600} height={110} rx={30} fill={cambia > 0.5 ? VERDE : GRIS} />
          <path d="M 340 330 l -40 50 l 70 -30 Z" fill={cambia > 0.5 ? VERDE : GRIS} />
          <Txt f="a" x={620} y={307} textAnchor="middle" fontSize={28} fill="#fff" peso={700}>{cambia > 0.5 ? '«Voy a avanzar un poco y ver qué sale»' : '«Esto va a ser un problema»'}</Txt>
        </g>
        {t >= m('funciona') && ['El brief está claro', 'Ya tengo los datos', 'Falta solo el cierre'].map((n, k) => (
          <g key={n} opacity={e1(t, m('funciona') + 0.5 * k)}>
            <Ficha x={420} y={420 + k * 100} w={420} h={80} texto={n} c={c} color={VERDE} tam={24} />
            <Visto x={880} y={460 + k * 100} r={22} op={e1(t, m('funciona') + 0.5 * k + 0.5)} />
          </g>
        ))}
        {t >= m('queja') && (
          <g opacity={e1(t, m('queja')) * (1 - sm(t, m('queja') + 1.5, m('queja') + 2.6))}>
            <ellipse cx={1030} cy={480} rx={110} ry={60} fill={GRIS} opacity={0.5} />
            <Txt f="a" x={1030} y={488} textAnchor="middle" fontSize={22} fill={c.texto}>Queja</Txt>
            <Cruz x={1120} y={430} r={22} />
          </g>
        )}
      </Toma>

      {/* 3 · micropasos y la siguiente llamada */}
      <Toma t={t} a={m('micropasos')} b={fin + 1}>
        {['Borrador', 'Asunto', 'Idea', 'Nota'].map((n, k) => (
          <g key={n} opacity={e1(t, m('borrador') + 0.4 * k)}>
            <rect x={140 + k * 120} y={620 - k * 70} width={120} height={70 + k * 70} rx={10} fill={[AZUL_M, NARANJA, ROSA, VERDE][k]} opacity={0.85} />
            <Txt f="a" x={200 + k * 120} y={605 - k * 70} textAnchor="middle" fontSize={22} fill={c.texto} peso={600}>{n}</Txt>
          </g>
        ))}
        {t >= m('micropasos') && <Persona id={ID} x={lerp(200, 560, sm(t, m('borrador'), m('borrador') + 3))} y={lerp(618, 408, sm(t, m('borrador'), m('borrador') + 3))} s={0.6} cuerpo={AZUL_M} />}
        {t >= m('llamada') && (
          <g opacity={e1(t, m('llamada'))}>
            <Telefono x={820} y={560} s={0.8} widgets={0} />
            <Cruz x={820} y={420} r={28} />
          </g>
        )}
        {t >= m('siguiente') && (
          <g opacity={e1(t, m('siguiente'))} transform={`rotate(${6 * Math.sin(t * 18)} 1010 560)`}>
            <Telefono x={1010} y={560} s={0.8} widgets={2} />
            <Visto x={1010} y={420} r={28} />
          </g>
        )}
        {t >= m('siguiente') && <Letrero x={920} y={770} texto="La siguiente llamada" fondo={VERDE} id={ID} op={e1(t, m('siguiente') + 0.5)} tam={24} />}
      </Toma>
    </Lienzo>
  );
};
