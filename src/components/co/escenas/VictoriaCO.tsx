import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Nube, Pin, EquipoMedico, Escudo, Engranaje, Calendario, Hoja, Cruz, Visto, Suelo, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, AMBAR, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * Victoria rápida y hoja de ruta.
 * Toma 1: un camino hacia un horizonte con niebla («6 a 12 meses»); aparece la bandera cercana y se despeja con hitos.
 * Toma 2: reparación de equipos médicos en tres hitos: semana 1 (diagnóstico con semáforo), día 30 (repuestos), mes 4 (disponibilidad).
 * Toma 3: la reunión de arranque no se vende; se vende lo que el cliente tiene en la mano.
 */

const ID = 'co06', P = 'co-victoria';

export const VictoriaCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('difuso'), 'Un horizonte difuso no se compra'], [m('rapida'), 'Una victoria rápida'], [m('hoja'), 'Una hoja de ruta con hitos'], [m('medicos'), 'Ejemplo: equipos médicos'],
    [m('semana'), 'Semana 1: diagnóstico'], [m('treinta'), 'Día 30: repuestos'], [m('cuarto'), 'Mes 4: disponibilidad'], [m('arranque'), 'Se vende lo que queda en la mano'],
  ];
  const despeja = sm(t, m('hoja'), m('hoja') + 1.5);
  const avance = sm(t, m('semana'), m('disponibilidad') + 1);
  const HX = [220, 600, 980];

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Victoria rápida y hoja de ruta">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el horizonte difuso y los hitos */}
      <Toma t={t} a={0} b={m('medicos')} cy={500}>
        <path d="M 280 830 L 570 300 H 630 L 920 830 Z" fill={c.apagado} opacity={e1(t, m('difuso'))} />
        {[0, 1, 2, 3, 4].map((k) => { const u = ((k / 5) + t * 0.15) % 1; const y = lerp(320, 820, u * u); return <rect key={k} x={596 - u * 4} y={y} width={8 + u * 10} height={10 + 30 * u} rx={4} fill="#fff" opacity={0.7 * e1(t, m('difuso'))} />; })}
        <g opacity={e1(t, m('difuso')) * (1 - 0.85 * despeja)}>
          {[-160, -60, 60, 160].map((dx, k) => <ellipse key={dx} cx={600 + dx + 20 * Math.sin(t + k)} cy={300} rx={170} ry={60} fill={isDark ? '#4b5563' : '#e5e7eb'} opacity={0.9} />)}
          <Txt f="a" x={600} y={312} textAnchor="middle" fontSize={34} fill={c.tenue}>6 a 12 meses</Txt>
        </g>
        {t >= m('rapida') && <g opacity={e1(t, m('rapida'))}><Pin x={420} y={720} s={1.1} color={VERDE} /><Letrero x={260} y={780} texto="Victoria rápida" fondo={VERDE} id={ID} tam={28} /></g>}
        {t >= m('hoja') && [[500, 540, 'Hito'], [560, 420, 'Hito'], [600, 320, 'Meta']].map(([x, y, l], k) => (
          <g key={k} opacity={e1(t, m('hoja') + 0.4 * k)}>
            <Pin x={x as number} y={y as number} s={0.8 - 0.12 * k} color={k === 2 ? NARANJA : AZUL_M} />
            <Txt f="a" x={(x as number) + 70} y={(y as number) - 30} fontSize={26} fill={c.texto}>{l as string}</Txt>
          </g>
        ))}
      </Toma>

      {/* 2 · tres hitos con equipos médicos */}
      <Toma t={t} a={m('medicos')} b={m('arranque')} cy={480}>
        <rect x={120} y={640} width={960} height={14} rx={7} fill={c.apagado} opacity={e1(t, m('medicos'))} />
        <rect x={120} y={640} width={960 * avance} height={14} rx={7} fill={VERDE} />
        {[['semana', 'Semana 1'], ['treinta', 'Día 30'], ['cuarto', 'Mes 4']].map(([n, l], k) => (
          <g key={n} opacity={e1(t, m(n))}>
            <circle cx={HX[k]} cy={647} r={20} fill={t >= m(n) + 0.6 ? VERDE : c.apagado} />
            <Letrero x={HX[k]} y={720} texto={l} fondo={[AZUL_M, VIOLETA, NARANJA][k]} id={ID} tam={28} />
          </g>
        ))}
        {/* semana 1: diagnóstico del parque con el riesgo de cada equipo */}
        {t >= m('medicos') && [0, 1, 2].map((k) => (
          <EquipoMedico key={k} x={HX[0] - 110 + k * 110} y={560} s={0.52} t={t + k} estado={t >= m('riesgo') + 0.3 * k ? k : 0} op={e1(t, m('medicos') + 0.2 * k)} />
        ))}
        {t >= m('diagnostico') && <g opacity={e1(t, m('diagnostico'))}><Hoja x={HX[0]} y={300} w={120} h={150} lineas={5} /><Txt f="a" x={HX[0]} y={410} textAnchor="middle" fontSize={24} fill={c.texto}>Diagnóstico</Txt></g>}
        {/* día 30: repuestos asegurados para los críticos */}
        {t >= m('treinta') && (
          <g opacity={e1(t, m('treinta'))}>
            <EquipoMedico x={HX[1] - 60} y={560} s={0.52} t={t} estado={t >= m('repuestos') + 0.8 ? 0 : 2} />
            <g transform={`translate(${HX[1] + 70} ${560 - 60 * (1 - sm(t, m('repuestos'), m('repuestos') + 0.8))})`} opacity={sm(t, m('repuestos'), m('repuestos') + 0.5)}>
              <rect x={-50} y={-80} width={100} height={80} rx={10} fill={AMBAR} /><rect x={-50} y={-80} width={100} height={20} rx={10} fill="#b45309" />
              <Engranaje x={0} y={-36} r={20} t={t} color="#fff" hueco={AMBAR} />
            </g>
            <Txt f="a" x={HX[1]} y={410} textAnchor="middle" fontSize={24} fill={c.texto} opacity={e1(t, m('repuestos'))}>Repuestos asegurados</Txt>
            <Escudo x={HX[1] - 60} y={300} s={0.5} op={e1(t, m('repuestos') + 0.8)} />
          </g>
        )}
        {/* mes 4: disponibilidad medida y reportada */}
        {t >= m('cuarto') && (
          <g opacity={e1(t, m('cuarto'))}>
            {[0, 1, 2, 3].map((k) => { const h = 50 + k * 40; const u = sm(t, m('disponibilidad') + 0.2 * k, m('disponibilidad') + 0.8 + 0.2 * k); return <rect key={k} x={HX[2] - 100 + k * 52} y={560 - h * u} width={38} height={h * u} rx={8} fill={k === 3 ? VERDE : AZUL_M} />; })}
            <Txt f="a" x={HX[2]} y={410} textAnchor="middle" fontSize={24} fill={c.texto} opacity={e1(t, m('disponibilidad'))}>Disponibilidad medida</Txt>
          </g>
        )}
      </Toma>

      {/* 3 · lo que queda en la mano */}
      <Toma t={t} a={m('arranque')} b={fin + 1} cy={480}>
        <Suelo y={772} isDark={isDark} />
        <g opacity={e1(t, m('arranque'))}>
          <Calendario x={300} y={420} s={1} marcados={1} />
          <Txt f="a" x={300} y={560} textAnchor="middle" fontSize={28} fill={c.texto}>Reunión de arranque</Txt>
          <Cruz x={380} y={340} r={34} op={e1(t, m('arranque') + 0.8)} />
        </g>
        {t >= m('mano') && (
          <g opacity={e1(t, m('mano'))}>
            <Persona id={ID} x={850} y={770} s={1} cuerpo={AZUL_M} corbata />
            <g transform={`translate(${930} ${590 + 6 * Math.sin(t * 2)}) rotate(8)`}><Hoja x={0} y={0} w={100} h={130} lineas={5} color={VERDE} /></g>
            <Visto x={1010} y={480} r={30} op={e1(t, m('mano') + 0.6)} />
            <Letrero x={850} y={820} texto="Lo que tiene en la mano" fondo={VERDE} id={ID} tam={28} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
