import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Calendario, Tabla, Sello, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * ¿Cuántos correos enviar? Tres fuentes que no dicen lo mismo.
 * Toma 1: Gong: la respuesta cae del 2 % al 1,5 %, bajo el 1 % desde el tercero y bajo 0,5 % tras el sexto; unos 6 correos en 14 a 28 días.
 * Toma 2: SmartReach: el primero trae 58 % de las respuestas, el segundo 24, el tercero 12 y el resto 6: un solo correo deja 42 % sin reclamar.
 * Toma 3: Le Plaisir: cuatro envíos a 160, 155, 147 y 67 personas; concluye «máximo dos».
 * Toma 4: pesar la evidencia y la síntesis práctica.
 */

const ID = 'ce12', P = 'ce-cuantos';
const GONG = [
  { v: 2, r: '2 %' }, { v: 1.5, r: '1,5 %' }, { v: 0.9, r: '<1 %' }, { v: 0.75 }, { v: 0.6 }, { v: 0.5 }, { v: 0.4, r: '<0,5 %' },
] as { v: number; r?: string }[];
const SEG = [
  { v: 58, n: '1.º', col: NARANJA }, { v: 24, n: '2.º', col: ROSA }, { v: 12, n: '3.º', col: AZUL_M }, { v: 6, n: '4.º+', col: GRIS },
];

export const CuantosCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('tres'), 'Tres fuentes, tres respuestas'], [m('gong'), 'Gong: respuesta por correo'], [m('seis'), 'Unos 6 en 14 a 28 días'], [m('smart'), 'SmartReach: de dónde vienen'],
    [m('reclamar'), '42 % sin reclamar'], [m('agresivas'), 'Lo agresivo daña la reputación'], [m('plaisir'), 'Le Plaisir: máximo dos'], [m('pesar'), 'Pesar la evidencia'], [m('sintesis'), 'La síntesis práctica'],
  ];
  const tG = [m('primero'), m('primero') + 2.5, m('primero') + 5, m('primero') + 6, m('primero') + 6.8, m('primero') + 7.5, m('sexto')];
  const tS = [m('primer58'), m('segundo'), m('segundo') + 2.5, m('segundo') + 4.5];
  let acum = 0;
  const filas = [['Envío', 'Personas', 'Apertura', 'Respuesta']];
  const datos = [['1.º', '160', '60 %', '1,9 % · 3'], ['2.º', '155', '60,6 %', '4,5 % · 7'], ['3.º', '147', '20,4 %', '0'], ['4.º', '67', '50,7 %', '0']];
  ['env1', 'env2', 'env3', 'env4'].forEach((a, k) => { if (t >= m(a)) filas.push(datos[k]); });

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="¿Cuántos correos enviar?">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · Gong */}
      <Toma t={t} a={0} b={m('smart')}>
        {['Gong', 'SmartReach', 'Le Plaisir'].map((s, k) => <Letrero key={s} x={330 + k * 270} y={150} texto={s} id={ID} fondo={k === 0 ? NARANJA : c.panel} color={k === 0 ? '#fff' : c.texto} op={e1(t, m('tres') + k * 0.4) * (k === 0 || t < m('gong') ? 1 : 0.5)} tam={26} />)}
        <rect x={140} y={620} width={720} height={5} rx={2} fill={c.apagado} opacity={e1(t, m('gong'))} />
        {GONG.map((g, k) => {
          const u = sm(t, tG[k], tG[k] + 0.9);
          if (u <= 0.01) return null;
          const h = (g.v / 2.2) * 330 * u, x = 200 + k * 100;
          return (
            <g key={k}>
              <rect x={x - 36} y={620 - h} width={72} height={h} rx={10} fill={k < 2 ? NARANJA : k < 6 ? '#ffb27a' : GRIS} />
              {g.r && <Txt x={x} y={606 - h} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>{g.r}</Txt>}
              <Txt f="a" x={x} y={660} textAnchor="middle" fontSize={26} fill={c.tenue}>{k === 6 ? '7+' : k + 1}</Txt>
            </g>
          );
        })}
        <Txt f="a" x={500} y={700} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('primero'))}>número de correo · tasa de respuesta</Txt>
        <g opacity={e1(t, m('seis'))}>
          <Calendario x={1010} y={400} s={1.05} marcados={6} />
          <Txt x={1010} y={530} textAnchor="middle" fontSize={32} fill={c.texto} peso={800}>≈6 correos</Txt>
          <Txt f="a" x={1010} y={570} textAnchor="middle" fontSize={26} fill={c.tenue}>en 14 a 28 días</Txt>
        </g>
      </Toma>

      {/* 2 · SmartReach */}
      <Toma t={t} a={m('smart')} b={m('plaisir')}>
        <Txt f="a" x={600} y={200} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('smart'))}>De dónde vienen las respuestas</Txt>
        {SEG.map((s, k) => {
          const x0 = 150 + acum * 9; acum += s.v;
          const u = sm(t, tS[k], tS[k] + 0.8);
          if (u <= 0.01) return null;
          const w = s.v * 9 * u;
          return (
            <g key={s.n}>
              <rect x={x0} y={290} width={w} height={90} rx={12} fill={s.col} />
              {s.v >= 20
                ? <Txt x={x0 + w / 2} y={350} textAnchor="middle" fontSize={36} fill="#fff" peso={800}>{s.v} %</Txt>
                : <Txt x={x0 + s.v * 4.5} y={k === 2 ? 430 : 470} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>{s.v} %</Txt>}
              <Txt f="a" x={x0 + s.v * 4.5} y={270} textAnchor="middle" fontSize={24} fill={c.tenue}>{s.n}</Txt>
            </g>
          );
        })}
        {t >= m('reclamar') && (
          <g opacity={e1(t, m('reclamar'))}>
            <path d="M 672 500 V 520 H 1050 V 500" stroke={ROJO_M} strokeWidth={6} fill="none" strokeLinecap="round" />
            <Txt x={861} y={570} textAnchor="middle" fontSize={34} fill={ROJO_M} peso={800}>42 % sin reclamar</Txt>
          </g>
        )}
        <g opacity={e1(t, m('agresivas'))}>
          <path d={`M 160 760 Q 300 640 420 630 T ${lerp(420, 640, sm(t, m('agresivas') + 2, m('agresivas') + 4))} ${lerp(630, 720, sm(t, m('agresivas') + 2, m('agresivas') + 4))}`} stroke={NARANJA} strokeWidth={7} fill="none" strokeLinecap="round" />
          <Txt f="a" x={420} y={610} textAnchor="middle" fontSize={24} fill={c.tenue}>3.º–4.º contacto</Txt>
          <Letrero x={880} y={700} texto="Lo agresivo daña la reputación" id={ID} fondo={ROJO_M} tam={26} />
        </g>
      </Toma>

      {/* 3 · Le Plaisir */}
      <Toma t={t} a={m('plaisir')} b={m('pesar')}>
        <Txt f="a" x={600} y={170} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('plaisir'))}>160 contactos · cuatro correos, uno cada dos días</Txt>
        <Tabla x={170} y={210} cols={[160, 200, 220, 280]} filas={filas} alto={72} c={c} tam={28} soloMovil={[0, 2, 3]} op={e1(t, m('plaisir'))} resaltar={t >= m('env3') && t < m('dos') ? 3 : -1} />
        <Sello x={600} y={640} texto="MÁXIMO DOS" u={sm(t, m('dos'), m('dos') + 0.5)} />
      </Toma>

      {/* 4 · pesar la evidencia y la síntesis */}
      <Toma t={t} a={m('pesar')} b={fin + 1}>
        {['Muestra pequeña', 'Mide aperturas', 'Cada 2 días, no 14 a 28'].map((s, k) => (
          <Letrero key={s} x={600} y={200 + k * 72} texto={s} id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('pesar') + 1 + k * 2)} tam={28} />
        ))}
        {[
          { s: '2.º: obligatorio', col: VERDE }, { s: '3.º y 4.º: con espacio', col: '#f5b83d' }, { s: 'Mide y detente', col: AZUL_M },
        ].map((b, k) => (
          <Letrero key={b.s} x={[250, 600, 950][k]} y={560} texto={b.s} id={ID} fondo={b.col} op={e1(t, m('sintesis') + 1 + k * 2.5)} tam={28} />
        ))}
        {t >= m('sintesis') + 6 && <path d={`M 160 720 Q 400 620 640 650 T ${lerp(640, 1040, sm(t, m('sintesis') + 6, m('sintesis') + 8))} ${lerp(650, 760, sm(t, m('sintesis') + 6, m('sintesis') + 8))}`} stroke={c.apagado} strokeWidth={6} fill="none" />}
        {t >= m('sintesis') + 8 && <path d="M 840 640 V 790" stroke={ROJO_M} strokeWidth={5} strokeDasharray="10 8" opacity={e1(t, m('sintesis') + 8)} />}
        <Txt f="a" x={850} y={820} fontSize={24} fill={ROJO_M} opacity={e1(t, m('sintesis') + 8)}>detente aquí</Txt>
      </Toma>
    </Lienzo>
  );
};
