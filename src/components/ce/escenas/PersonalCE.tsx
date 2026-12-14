import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Columna, Veces, BarrasDiv, Tabla, Clinica, Gente, Sobre, Visto, Cruz, Suelo, enArco, e1, sm, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Personalizar por actividad (Gong y Le Plaisir).
 * Toma 1: reuniones agendadas: sin personalizar 2 %, individual 10 %: 5×.
 * Toma 2: respuesta por tipo: actividad 24 %, empresa 9 %, individual 6 %, industria 6 %, sin personalizar 2 %; la universidad no importa.
 * Toma 3: el método de Le Plaisir: una planilla con un campo «personalización».
 * Toma 4: ejemplo de reparación de equipos médicos: la clínica que abrió su unidad (actividad) frente a «trabajas en salud» (industria).
 */

const ID = 'ce09', P = 'ce-personal';

const Birrete: React.FC<{ x: number; y: number; op: number }> = ({ x, y, op }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <path d="M -80 0 L 0 -36 L 80 0 L 0 36 Z" fill="#334155" />
      <path d="M -46 18 V 50 Q 0 74 46 50 V 18 L 0 36 Z" fill="#1f2937" />
      <path d="M 60 8 V 56" stroke="#f5b83d" strokeWidth={5} /><circle cx={60} cy={60} r={8} fill="#f5b83d" />
    </g>
  );

export const PersonalCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('reuniones'), 'Reuniones agendadas'], [m('tipos'), 'Cinco tipos de personalización'], [m('lectura'), 'La actividad rinde más'],
    [m('universidad'), 'Problemas del negocio, no curiosidades'], [m('plaisir'), 'El método de Le Plaisir'], [m('ejemplo'), 'Ejemplo: equipos médicos'], [m('filtros'), 'Menos riesgo de filtro'],
  ];
  const act = m('actividad');

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Personalizar por actividad">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · 2 % frente a 10 % */}
      <Toma t={t} a={0} b={m('tipos')}>
        <rect x={240} y={640} width={680} height={5} rx={2} fill={c.apagado} opacity={e1(t, m('reuniones'))} />
        <Columna x={400} y={640} w={150} hMax={380} valor={2} max={10} u={sm(t, m('sin'), m('sin') + 1)} color={GRIS} rotulo="Sin personalizar" c={c} dec={0} tamV={44} tam={28} />
        <Columna x={760} y={640} w={150} hMax={380} valor={10} max={10} u={sm(t, m('diez'), m('diez') + 1.2)} color={NARANJA} rotulo="Personalizado" c={c} dec={0} tamV={44} tam={28} />
        <Txt f="a" x={580} y={730} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('reuniones'))}>tasa de reuniones agendadas</Txt>
        <Veces x={580} y={420} texto="5×" u={e1(t, m('diez') + 1.5)} tam={50} />
      </Toma>

      {/* 2 · cinco tipos */}
      <Toma t={t} a={m('tipos')} b={m('plaisir')}>
        <Txt f="a" x={420} y={160} fontSize={24} fill={c.tenue} opacity={e1(t, m('tipos'))}>Tasa de respuesta directa</Txt>
        <BarrasDiv x0={420} y={220} xr={395} escala={25} t={t} c={c} alto={86} filas={[
          { r: 'Actividad', v: 24, a: act },
          { r: 'Empresa', v: 9, a: m('empresa') },
          { r: 'Individual', v: 6, a: m('individual') },
          { r: 'Industria', v: 6, a: m('individual') + 2.5 },
          { r: 'Sin personalizar', v: 2, a: m('base') },
        ]} activa={t >= act && t < m('empresa') ? 0 : t >= m('lectura') && t < m('universidad') ? 0 : -1} />
        <Veces x={380} y={700} texto="4× la industria" u={e1(t, m('lectura') + 1)} tam={30} />
        <Veces x={830} y={700} texto="12× sin personalizar" u={e1(t, m('lectura') + 3)} tam={30} color={ROSA} />
        <g opacity={e1(t, m('universidad'))}>
          <Birrete x={930} y={420} op={1} />
          <Cruz x={1030} y={370} r={26} />
          <Txt f="a" x={930} y={530} textAnchor="middle" fontSize={24} fill={c.texto}>Su universidad no importa</Txt>
        </g>
      </Toma>

      {/* 3 · la planilla de Le Plaisir */}
      <Toma t={t} a={m('plaisir')} b={m('ejemplo')}>
        <Tabla x={160} y={200} cols={[200, 220, 460]} alto={64} c={c} tam={24} soloMovil={[0, 2]} op={e1(t, m('plaisir'))} filas={[
          ['Nombre', 'Empresa', 'Personalización'],
          ['Ana', 'Planta Sur', t >= m('campo') ? 'Publicó un caso de éxito' : ''],
          ['Luis', 'Frío Norte', t >= m('campo') + 1 ? 'Recibió un reconocimiento' : ''],
          ['Marta', 'Clínica Mar', t >= m('campo') + 2 ? 'Escribió en su blog' : ''],
        ]} />
        {t >= m('campo') && <rect x={576} y={264} width={460} height={3 * 64} rx={18} fill={NARANJA} opacity={0.16 + 0.04 * Math.sin(t * 6.3)} />}
        <Letrero x={600} y={560} texto="Empieza con un reconocimiento público" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('plaisir') + 2)} />
        <Letrero x={600} y={660} texto="Una frase distinta por contacto" id={ID} op={e1(t, m('campo') + 2)} />
      </Toma>

      {/* 4 · actividad frente a industria */}
      <Toma t={t} a={m('ejemplo')} b={fin + 1}>
        <Suelo y={620} isDark={isDark} x0={100} x1={1100} />
        <Clinica x={330} y={618} s={1.1} op={e1(t, m('ejemplo'))} />
        <Letrero x={330} y={220} texto="«Abrió su unidad de imagenología»" id={ID} fondo={VERDE} op={e1(t, m('imagen'))} tam={24} />
        {t >= m('imagen') && (() => { const u = (t * 0.45) % 1; const [x, y] = enArco(330, 260, 330, 470, -60, u); return <Sobre x={x} y={y} s={0.5} color={VERDE} op={Math.min(1, u * 6, (1 - u) * 6)} />; })()}
        <Visto x={330} y={690} r={28} op={e1(t, m('imagen') + 1.5)} />
        <Txt x={330} y={760} textAnchor="middle" fontSize={28} fill={VERDE} peso={800} opacity={e1(t, m('imagen') + 1.5)}>Actividad</Txt>
        <Letrero x={870} y={220} texto="«Trabajas en salud»" id={ID} fondo={GRIS} op={e1(t, m('salud'))} tam={24} />
        <Gente x={700} y={460} n={6} activos={0} color={AZUL_M} paso={68} s={0.7} op={e1(t, m('salud'))} />
        <Gente x={734} y={600} n={5} activos={0} color={AZUL_M} paso={68} s={0.7} op={e1(t, m('salud'))} />
        {t >= m('salud') && [0, 1, 2, 3, 4].map((k) => { const u = (t * 0.6 + k / 5) % 1; const [x, y] = enArco(870, 260, 700 + k * 80, 470, 40, u); return <Sobre key={k} x={x} y={y} s={0.35} color={GRIS} op={Math.min(1, u * 6, (1 - u) * 6)} />; })}
        <Cruz x={870} y={690} r={28} op={e1(t, m('salud') + 1.5)} />
        <Txt x={870} y={760} textAnchor="middle" fontSize={28} fill={c.tenue} peso={800} opacity={e1(t, m('diezmil'))}>A diez mil personas</Txt>
        <Letrero x={600} y={820} texto="Cada correo distinto: menos filtro" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('filtros'))} />
      </Toma>
    </Lienzo>
  );
};
