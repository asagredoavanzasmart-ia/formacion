import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Persona, Engranaje, Bombilla, Sobre, Reloj, Calendario, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * Procrastinación creativa.
 * Toma 1: una persona aparta a propósito las fichas grises de bajo valor hacia una caja «Después» y se queda con las
 *         importantes; el reloj vuelve a ser suyo.
 * Toma 2: tres puertas en orden: ¿automatizar? (engranaje: el seguimiento se vuelve plantilla que se copia sola),
 *         ¿delegar? (la ficha pasa a otra persona), ¿otra forma? (bombilla: el reporte a mano sale solo de un tablero).
 * Toma 3: un calendario de revisión regular; si no, las fichas grises vuelven a apilarse.
 */

const ID = 'pr05', P = 'pr-creativa';

export const CreativaPR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Todos postergamos algo'], [m('bajo'), 'Posterga lo de bajo valor'], [m('tres'), 'Tres preguntas, en orden'],
    [m('automatizar'), '¿Se puede automatizar?'], [m('delegar'), '¿Se puede delegar?'], [m('alternativa'), '¿Hay otra forma?'], [m('regular'), 'Revisa con regularidad'],
  ];
  const aparta = sm(t, m('bajo') + 0.3, m('bajo') + 2.2);
  const PUERTAS = [{ n: 'Automatizar', x: 250, k: 'automatizar' }, { n: 'Delegar', x: 600, k: 'delegar' }, { n: 'Otra forma', x: 950, k: 'alternativa' }];
  const plantilla = sm(t, m('plantilla'), m('plantilla') + 1.5);
  const pasa = sm(t, m('delegar') + 1, m('delegar') + 2.6);
  const tablero = sm(t, m('tablero'), m('tablero') + 1.2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Procrastinación creativa">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · apartar lo de bajo valor */}
      <Toma t={t} a={0} b={m('tres')}>
        <Persona id={ID} x={600} y={720} s={1} cuerpo={NARANJA} />
        {['Propuesta', 'Seguimientos'].map((n, k) => (
          <Ficha key={n} x={200} y={260 + k * 110} w={280} h={84} texto={n} c={c} color={[NARANJA, AZUL_M][k]} tam={26} op={e1(t, 0.3)} />
        ))}
        {['Ordenar íconos', 'Reunión sin agenda', 'Reenviar memes'].map((n, k) => (
          <Ficha key={n} x={lerp(720, 790, aparta)} y={lerp(260 + k * 110, 470 + k * 40, aparta)} w={300} h={80} texto={n} c={c} gris tam={22} op={e1(t, 0.3) * (1 - 0.4 * aparta)} rot={lerp(0, k * 4 - 4, aparta)} />
        ))}
        <g opacity={e1(t, m('bajo'))}>
          <rect x={760} y={560} width={380} height={170} rx={16} fill={c.panel2} />
          <Txt f="a" x={950} y={705} textAnchor="middle" fontSize={26} fill={c.tenue} peso={700}>Después</Txt>
        </g>
        {t >= m('controlas') && (
          <g opacity={e1(t, m('controlas'))}>
            <Reloj x={340} y={560} r={70} t={t * 0.5} aro={VERDE} />
            <Txt f="a" x={340} y={680} textAnchor="middle" fontSize={26} fill={c.texto}>Tu tiempo</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · las tres preguntas */}
      <Toma t={t} a={m('tres')} b={m('regular')}>
        {PUERTAS.map((pu, k) => (
          <g key={pu.n} opacity={e1(t, m('tres') + 0.4 * k)}>
            <rect x={pu.x - 140} y={200} width={280} height={560} rx={24} fill={c.panel2} opacity={t >= m(pu.k) ? 1 : 0.55} />
            <Txt f="a" x={pu.x} y={250} textAnchor="middle" fontSize={28} fill={t >= m(pu.k) ? c.texto : c.tenue} peso={700}>{pu.n}</Txt>
          </g>
        ))}
        {t >= m('automatizar') && <Engranaje x={250} y={360} r={52} t={t} color={GRIS} hueco={c.panel2} op={e1(t, m('automatizar'))} />}
        {t >= m('automatizar') && <Ficha x={140} y={450} w={220} h={78} texto="Seguimiento" c={c} color={AZUL_M} tam={22} op={e1(t, m('automatizar') + 0.4)} />}
        {t >= m('plantilla') && [0, 1, 2].map((k) => (
          <Sobre key={k} x={lerp(250, 190 + k * 60, plantilla)} y={lerp(560, 640, plantilla)} s={0.45} color={AZUL_M} op={plantilla} />
        ))}
        {t >= m('plantilla') && <Txt f="a" x={250} y={720} textAnchor="middle" fontSize={22} fill={c.tenue} opacity={plantilla}>Plantilla que se repite</Txt>}
        {t >= m('delegar') && (
          <g opacity={e1(t, m('delegar'))}>
            <Persona id={ID} x={540} y={700} s={0.7} cuerpo={NARANJA} />
            <Persona id={ID} x={665} y={700} s={0.7} cuerpo={VERDE} pelo="#5b3a1e" />
            <Ficha x={lerp(470, 560, pasa)} y={lerp(380, 380, pasa)} w={170} h={70} texto="Subir piezas" c={c} color={VERDE} tam={20} />
          </g>
        )}
        {t >= m('alternativa') && <Bombilla x={950} y={360} s={0.9} id={ID} t={t} op={e1(t, m('alternativa'))} />}
        {t >= m('reporte') && <Ficha x={840} y={450} w={220} h={78} texto="Reporte a mano" c={c} gris={t >= m('tablero')} color={ROSA} tam={22} op={e1(t, m('reporte'))} />}
        {t >= m('tablero') && (
          <g opacity={tablero}>
            <rect x={850} y={560} width={200} height={140} rx={14} fill={c.panel} />
            {[0.5, 0.8, 0.35, 0.65].map((v, k) => <rect key={k} x={872 + k * 44} y={680 - 100 * v * tablero} width={30} height={100 * v * tablero} rx={6} fill={[AZUL_M, NARANJA, ROSA, VERDE][k]} />)}
          </g>
        )}
      </Toma>

      {/* 3 · revisión regular */}
      <Toma t={t} a={m('regular')} b={fin + 1}>
        <Calendario x={330} y={440} s={1.3} marcados={Math.round(lerp(0, 4, sm(t, m('regular'), m('regular') + 2)))} op={e1(t, m('regular'))} />
        <Txt f="a" x={330} y={600} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('regular'))}>Revisión cada semana</Txt>
        {t >= m('acumularse') && [0, 1, 2, 3, 4].map((k) => (
          <Ficha key={k} x={720 + (k % 2) * 30} y={lerp(140, 620 - k * 70, sm(t, m('acumularse') + 0.3 * k, m('acumularse') + 0.3 * k + 0.9))} w={300} h={64} texto="Bajo valor" c={c} gris tam={20} rot={k % 2 ? 3 : -3} />
        ))}
        {t >= m('acumularse') && <Letrero x={870} y={760} texto="Vuelven sin avisar" fondo={GRIS} id={ID} op={e1(t, m('acumularse') + 1.2)} tam={24} />}
      </Toma>
    </Lienzo>
  );
};
