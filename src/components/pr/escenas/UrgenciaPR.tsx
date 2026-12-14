import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Sobre, Ficha, Temporizador, Visto, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Sentido de urgencia.
 * Toma 1: la persona parte sin esperar a sentirse lista (líneas de velocidad). Una carrera de dos vendedores hacia el
 *         mismo correo de un cliente: llega primero quien responde rápido.
 * Toma 2: una línea de tiempo con el plazo real y, antes, el miniplazo propio; un temporizador corre un bloque corto.
 * Toma 3: microtareas que se cierran una tras otra y una esfera que toma impulso hacia el cierre.
 */

const ID = 'pr16', P = 'pr-urgencia';
const MICRO = ['Un texto', 'Un ajuste', 'Un comentario', 'Responder al cliente'];

export const UrgenciaPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Sentido de urgencia'], [m('listo'), 'Sin esperar a sentirte listo'], [m('rapidez'), 'Quien responde primero'],
    [m('miniplazos'), 'Miniplazos'], [m('bloques'), 'Bloques cortos'], [m('micro'), 'Cierra las microtareas'],
  ];
  const corre = sm(t, m('rapidez') + 0.5, m('rapidez') + 3);
  const bloque = sm(t, m('temporizador'), m('micro') - 0.5);
  const cierra = (k: number) => t >= m('micro') + 1 + 1.4 * k;
  const bola = sm(t, m('impulso'), m('impulso') + 2.5);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Sentido de urgencia">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · partir ya y llegar primero */}
      <Toma t={t} a={0} b={m('miniplazos')}>
        {t < m('rapidez') && (
          <g>
            <Persona id={ID} x={lerp(380, 640, sm(t, m('listo'), m('listo') + 3))} y={640} s={1} cuerpo={NARANJA} />
            {[0, 1, 2].map((k) => <rect key={k} x={lerp(380, 640, sm(t, m('listo'), m('listo') + 3)) - 150 - k * 30} y={470 + k * 50} width={90} height={8} rx={4} fill={GRIS} opacity={e1(t, m('listo'))} />)}
            {t >= m('menos') && <Letrero x={600} y={760} texto="Postergas menos, decides más claro" fondo={NARANJA} id={ID} op={e1(t, m('menos'))} tam={26} />}
          </g>
        )}
        {t >= m('rapidez') && (
          <g opacity={e1(t, m('rapidez'))}>
            <Sobre x={1010} y={420} s={1.1} color={AZUL_M} abre={corre > 0.95 ? 1 : 0} />
            <Txt f="a" x={1010} y={520} textAnchor="middle" fontSize={22} fill={c.texto}>Cliente</Txt>
            <rect x={160} y={360} width={760} height={8} rx={4} fill={c.panel2} /><rect x={160} y={600} width={760} height={8} rx={4} fill={c.panel2} />
            <Persona id={ID} x={lerp(200, 880, corre)} y={350} s={0.7} cuerpo={NARANJA} />
            <Persona id={ID} x={lerp(200, 520, corre)} y={590} s={0.7} cuerpo={GRIS} />
            {corre > 0.95 && <Visto x={900} y={240} r={26} />}
          </g>
        )}
      </Toma>

      {/* 2 · miniplazo y bloque corto */}
      <Toma t={t} a={m('miniplazos')} b={m('micro')}>
        <g opacity={e1(t, m('miniplazos'))}>
          <rect x={130} y={330} width={940} height={10} rx={5} fill={c.panel2} />
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((d, k) => <Txt key={d} f="a" x={150 + k * 225} y={380} textAnchor="middle" fontSize={22} fill={c.tenue}>{d}</Txt>)}
          <path d="M 1050 335 v -110 h 90 l -18 22 l 18 22 h -90" fill={ROSA} />
          <Txt f="a" x={1070} y={260} fontSize={18} fill="#fff" peso={700}>Plazo</Txt>
          <g transform={`translate(0 ${lerp(-120, 0, sm(t, m('miniplazos') + 1, m('miniplazos') + 2))})`}>
            <path d="M 600 335 v -110 h 110 l -18 22 l 18 22 h -110" fill={NARANJA} />
            <Txt f="a" x={612} y={260} fontSize={18} fill="#fff" peso={700}>Mi plazo</Txt>
          </g>
        </g>
        {t >= m('bloques') && (
          <g opacity={e1(t, m('bloques'))}>
            <Temporizador x={420} y={580} r={100} u={bloque} rotulo={`${Math.round(25 * (1 - bloque))} min`} c={c} tam={34} />
            <Ficha x={600} y={540} w={420} h={90} texto="Propuesta: avanzar lo que pueda" c={c} color={AZUL_M} tam={22} avance={bloque * 0.6} />
          </g>
        )}
      </Toma>

      {/* 3 · microtareas e impulso */}
      <Toma t={t} a={m('micro')} b={fin + 1}>
        {MICRO.map((n, k) => (
          <Ficha key={n} x={150} y={240 + k * 105} w={400} h={84} texto={n} c={c} color={cierra(k) ? VERDE : GRIS} listo={cierra(k)} tam={24} op={e1(t, m('micro') + 0.3 * k)} />
        ))}
        {t >= m('impulso') && (
          <g opacity={e1(t, m('impulso'))}>
            <path d="M 640 360 Q 820 380 900 560 T 1100 720" stroke={c.panel2} strokeWidth={14} fill="none" strokeLinecap="round" />
            <circle cx={lerp(640, 1080, bola)} cy={lerp(360, 710, bola * bola)} r={34} fill={NARANJA} />
            <Letrero x={880} y={300} texto="Impulso hacia el cierre" fondo={VERDE} id={ID} tam={24} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
