import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Sobre, Auricular, MensajeVoz, Red, Veces, Columna, Burbuja, Persona, Edificio, Arco, Flujo, Suelo, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * El correo no va solo.
 * Toma 1: correo, llamada y mensaje de voz: la llamada duplica la respuesta del correo; con mensajes de voz, la triplica. El guion de voz anuncia el correo.
 * Toma 2: reuniones por cada 1.000 prospectos (SmartReach): 8, 14 y 21; Gartner: el comprador decide 60–90 % antes de contactar.
 * Toma 3: la advertencia de SmartReach y una semana de ejemplo (sistemas hidráulicos): lunes, martes, jueves y la semana siguiente.
 */

const ID = 'ce14', P = 'ce-multicanal';

export const MulticanalCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('llamadas'), 'La llamada duplica'], [m('triplica'), 'Con mensaje de voz, triplica'], [m('guion'), 'Un mensaje de voz que no vende'],
    [m('smart'), 'Reuniones por 1.000 prospectos'], [m('gartner'), 'El comprador ya avanzó'], [m('prepara'), 'Cada contacto prepara el siguiente'],
    [m('advertencia'), 'Una advertencia honesta'], [m('ejemplo'), 'Ejemplo: sistemas hidráulicos'],
  ];
  const viaje = sm(t, m('gartner') + 1, m('gartner') + 6);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El correo no va solo">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · correo, llamada y voz */}
      <Toma t={t} a={0} b={m('smart')}>
        <Sobre x={250} y={250} s={1.2} color={NARANJA} op={e1(t, 0.2)} />
        <Txt f="a" x={250} y={340} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, 0.2)}>Correo</Txt>
        <Auricular x={600} y={250} s={0.85} t={t} suena={t >= m('llamadas') && t < m('guion') ? 1 : 0} op={e1(t, m('llamadas'))} />
        <Txt f="a" x={600} y={340} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('llamadas'))}>Llamada</Txt>
        <MensajeVoz x={950} y={250} s={1} t={t} gira={t >= m('triplica') ? 1 : 0} op={e1(t, m('triplica'))} />
        <Txt f="a" x={950} y={340} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('triplica'))}>Mensaje de voz</Txt>
        <Veces x={425} y={420} texto="2×" u={e1(t, m('llamadas') + 1.5)} tam={44} />
        <Veces x={775} y={420} texto="3×" u={e1(t, m('triplica') + 0.5)} tam={52} color={ROSA} />
        {t >= m('empuja') && t < m('guion') + 2 && <Flujo x1={560} y1={250} x2={320} y2={250} t={t} n={5} vel={0.8} arco={50} color={VERDE} />}
        {t >= m('hola') && (
          <>
            <MensajeVoz x={1060} y={730} s={0.55} t={t} gira={1} />
            <Burbuja x={1000} y={660} w={860} lado="der" texto="«Te voy a enviar un correo después de esto. No hace falta que me devuelvas la llamada: solo responde ahí»" u={sm(t, m('hola') + 4, m('hola') + 12)} c={c} id={ID} tam={26} />
          </>
        )}
        <Letrero x={420} y={800} texto="Anuncia el correo; no vende" id={ID} op={e1(t, m('novende'))} />
      </Toma>

      {/* 2 · reuniones y Gartner */}
      <Toma t={t} a={m('smart')} b={m('advertencia')}>
        <rect x={120} y={640} width={600} height={5} rx={2} fill={c.apagado} opacity={e1(t, m('smart'))} />
        {[
          { v: 8, r: 'Correo', a: 'ocho', col: GRIS }, { v: 14, r: '+ LinkedIn', a: 'catorce', col: '#ffb27a' }, { v: 21, r: '+ Llamadas', a: 'veintiuno', col: NARANJA },
        ].map((b, k) => (
          <Columna key={b.r} x={220 + k * 200} y={640} w={130} hMax={380} valor={b.v} max={21} u={sm(t, m(b.a), m(b.a) + 1)} color={b.col} rotulo={b.r} c={c} dec={0} suf="" tamV={44} tam={26} />
        ))}
        <Txt f="a" x={420} y={720} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('smart'))}>reuniones por cada 1.000 prospectos</Txt>
        <g opacity={e1(t, m('gartner'))}>
          <rect x={780} y={380} width={320} height={22} rx={11} fill={c.apagado} opacity={0.6} />
          <rect x={780 + 320 * 0.6} y={380} width={320 * 0.3} height={22} rx={11} fill={ROSA} opacity={0.5} />
          <rect x={780} y={380} width={320 * lerp(0, 0.75, viaje)} height={22} rx={11} fill={NARANJA} />
          <Persona id={ID} x={780 + 320 * lerp(0, 0.75, viaje)} y={372} s={0.5} cuerpo={AZUL_M} pelo="#5b3a1e" />
          <Edificio x={1120} y={402} w={60} h={100} color="#64748b" />
          <Txt x={940} y={460} textAnchor="middle" fontSize={34} fill={c.texto} peso={800}>60–90 %</Txt>
          <Txt f="a" x={940} y={496} textAnchor="middle" fontSize={24} fill={c.tenue}>decidido antes de contactarte</Txt>
        </g>
        <g opacity={e1(t, m('prepara'))}>
          <Sobre x={810} y={620} s={0.55} color={NARANJA} />
          <Red x={950} y={620} s={0.5} />
          <Auricular x={1090} y={620} s={0.45} t={t} />
          <Arco x1={845} y1={600} x2={915} y2={600} u={sm(t, m('prepara'), m('prepara') + 1)} color={c.tenue} alto={30} grosor={4} />
          <Arco x1={985} y1={600} x2={1060} y2={600} u={sm(t, m('prepara') + 1, m('prepara') + 2)} color={c.tenue} alto={30} grosor={4} />
        </g>
      </Toma>

      {/* 3 · advertencia y semana de ejemplo */}
      <Toma t={t} a={m('advertencia')} b={fin + 1}>
        <Letrero x={600} y={190} texto="Parte del efecto: equipos con más recursos" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('advertencia'))} tam={26} />
        <Txt f="a" x={600} y={290} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('ejemplo'))}>Reparación de sistemas hidráulicos</Txt>
        <Suelo y={560} isDark={isDark} x0={120} x1={1080} op={e1(t, m('ejemplo'))} />
        {[
          { d: 'Lunes', s: 'Correo con oferta', a: 'lunes', x: 230 },
          { d: 'Martes', s: 'Conexión', a: 'martes', x: 480 },
          { d: 'Jueves', s: 'Llamada breve', a: 'jueves', x: 730 },
          { d: 'Semana siguiente', s: 'Empujón', a: 'siguiente', x: 980 },
        ].map((d, k) => (
          <g key={d.d} opacity={e1(t, m(d.a))}>
            <Txt x={d.x} y={380} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>{d.d}</Txt>
            {k === 0 && <Sobre x={d.x} y={480} s={0.9} color={NARANJA} />}
            {k === 1 && <Red x={d.x} y={480} s={0.6} u={sm(t, m(d.a), m(d.a) + 1)} />}
            {k === 2 && <Auricular x={d.x} y={480} s={0.6} t={t} suena={1} />}
            {k === 3 && <Sobre x={d.x} y={490} s={0.6} color={ROSA} />}
            <Txt f="a" x={d.x} y={610} textAnchor="middle" fontSize={22} fill={c.tenue}>{d.s}</Txt>
            {k > 0 && <Arco x1={d.x - 200} y1={430} x2={d.x - 60} y2={430} u={sm(t, m(d.a), m(d.a) + 0.8)} color={c.apagado} alto={30} grosor={4} />}
          </g>
        ))}
      </Toma>
    </Lienzo>
  );
};
