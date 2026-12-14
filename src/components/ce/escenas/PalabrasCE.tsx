import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, BarrasDiv, Correo, Persona, Escudo, Flujo, Veces, Cruz, Visto, Burbuja, CamaraFrio, Suelo, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Las palabras que restan y suman (Gong).
 * Toma 1: impacto en la respuesta: moda −57 %, «IA» −36 %, plataforma −26 %, retorno de la inversión −17 %, prioridades +20 %, prueba social +41 %.
 * Toma 2: la prueba social resta 4 % en el asunto y suma 41 % en el cuerpo; el prospecto baja la guardia ante un caso parecido.
 * Toma 3: el pronombre: los mejores escriben «tú» un 29 % más; «nosotros» desliza a la venta.
 * Toma 4: ejemplo de climatización industrial: versión débil frente a versión fuerte.
 */

const ID = 'ce10', P = 'ce-palabras';

export const PalabrasCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('impacto'), 'Palabras de venta y respuesta'], [m('prio'), 'Lo que suma'], [m('matiz'), 'Depende de dónde lo pongas'], [m('psico'), 'Un caso baja la desconfianza'],
    [m('pronombre'), 'El pronombre'], [m('nosotros'), '«Nosotros» desliza a la venta'], [m('ejemplo'), 'Ejemplo: climatización industrial'],
  ];
  const guardia = 1 - sm(t, m('psico') + 3, m('psico') + 5);
  const ej = m('ejemplo');

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Las palabras">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · impacto de las palabras */}
      <Toma t={t} a={0} b={m('matiz')}>
        <Txt f="a" x={790} y={140} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('impacto'))}>Impacto en la tasa de respuesta</Txt>
        <BarrasDiv x0={790} y={200} xr={420} escala={4.2} t={t} c={c} alto={92} filas={[
          { r: 'Moda', v: -57, a: m('moda') },
          { r: '«IA»', v: -36, a: m('ia') },
          { r: 'Plataforma', v: -26, a: m('plataforma') },
          { r: 'Retorno (ROI)', v: -17, a: m('roi') },
          { r: 'Prioridades', v: 20, a: m('prio') },
          { r: 'Prueba social', v: 41, a: m('social') },
        ]} activa={t >= m('social') ? 5 : t >= m('moda') && t < m('ia') ? 0 : -1} />
      </Toma>

      {/* 2 · el mismo recurso en dos lugares */}
      <Toma t={t} a={m('matiz')} b={m('pronombre')}>
        <Correo x={110} y={170} w={560} h={470} c={c} asunto="clientes como tú" op={e1(t, m('matiz'))} />
        <g opacity={e1(t, m('matiz') + 1)}>
          <rect x={126} y={190 + 40} width={528} height={68} rx={14} fill={ROJO_M} opacity={0.14} />
          <Txt x={640} y={278} textAnchor="end" fontSize={34} fill={ROJO_M} peso={800}>−4 %</Txt>
        </g>
        <g opacity={e1(t, m('matiz') + 3)}>
          <rect x={132} y={330} width={516} height={74} rx={14} fill={c.panel2} />
          <rect x={132} y={420} width={516} height={110} rx={14} fill={VERDE} opacity={0.16} />
          <Txt f="a" x={156} y={484} fontSize={28} fill={c.texto}>Un caso de un cliente parecido</Txt>
          <Txt x={640} y={570} textAnchor="end" fontSize={40} fill={VERDE} peso={800}>+41 %</Txt>
        </g>
        <Txt f="a" x={390} y={690} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('matiz') + 3)}>En el asunto parece propaganda; en el cuerpo, evidencia</Txt>
        <g opacity={e1(t, m('psico'))}>
          <Suelo y={640} isDark={isDark} x0={780} x1={1120} />
          <Persona id={ID} x={950} y={638} s={1.05} cuerpo={AZUL_M} pelo="#5b3a1e" />
          <g transform={`translate(0 ${lerp(0, 120, 1 - guardia)})`} opacity={0.4 + 0.6 * guardia}><Escudo x={870} y={480} s={1.1} color={GRIS} /></g>
          {t >= m('psico') + 2 && <Flujo x1={650} y1={470} x2={880} y2={470} t={t} n={5} vel={0.7} arco={30} color={VERDE} />}
          <Txt f="a" x={950} y={700} textAnchor="middle" fontSize={24} fill={c.texto}>Desconfía de un extraño</Txt>
        </g>
      </Toma>

      {/* 3 · el pronombre */}
      <Toma t={t} a={m('pronombre')} b={ej}>
        <g opacity={e1(t, m('pronombre'))}>
          <rect x={200} y={560} width={360} height={5} rx={2} fill={c.apagado} />
          <rect x={250} y={560 - 200 * sm(t, m('pronombre'), m('pronombre') + 1)} width={110} height={200 * sm(t, m('pronombre'), m('pronombre') + 1)} rx={12} fill={GRIS} />
          <rect x={400} y={560 - 258 * sm(t, m('veintinueve'), m('veintinueve') + 1)} width={110} height={258 * sm(t, m('veintinueve'), m('veintinueve') + 1)} rx={12} fill={VERDE} />
          <Txt f="a" x={305} y={600} textAnchor="middle" fontSize={24} fill={c.texto}>Promedio</Txt>
          <Txt f="a" x={455} y={600} textAnchor="middle" fontSize={24} fill={c.texto}>Mejores</Txt>
          <Txt f="a" x={380} y={640} textAnchor="middle" fontSize={24} fill={c.tenue}>uso de «tú», «tu», «tu equipo»</Txt>
        </g>
        <Veces x={455} y={250} texto="+29 %" u={e1(t, m('veintinueve'))} tam={40} color={VERDE} />
        <Letrero x={870} y={300} texto="«tú» · «tu» · «tu equipo»" id={ID} fondo={VERDE} op={e1(t, m('pronombre') + 1)} tam={30} />
        <Txt x={870} y={380} textAnchor="middle" fontSize={28} fill={c.texto} opacity={e1(t, m('pronombre') + 1)}>Lo que le importa al cliente</Txt>
        <g opacity={e1(t, m('nosotros'))}>
          <Letrero x={870} y={500} texto="«nosotros»" id={ID} fondo={GRIS} tam={30} />
          <path d="M 770 500 H 970" stroke={ROJO_M} strokeWidth={6} strokeLinecap="round" />
          <Txt x={870} y={580} textAnchor="middle" fontSize={28} fill={ROJO_M}>Desliza a la venta</Txt>
        </g>
      </Toma>

      {/* 4 · versión débil y versión fuerte */}
      <Toma t={t} a={ej} b={fin + 1}>
        <Suelo y={800} isDark={isDark} x0={380} x1={820} />
        <CamaraFrio x={600} y={798} s={0.85} t={t} temp={sm(t, m('fuerte') + 2, m('fuerte') + 4)} op={e1(t, ej)} />
        <g opacity={e1(t, m('debil')) * (t >= m('fuerte') ? 0.55 : 1)}>
          <Letrero x={560} y={190} texto="«Nuestra plataforma con IA optimiza el ROI»" id={ID} fondo={GRIS} tam={26} />
          <Cruz x={1080} y={255} r={26} />
        </g>
        {t >= m('fuerte') && (
          <Burbuja x={170} y={560} w={940} texto="«Tu equipo se entera de la falla en las cámaras de frío cuando el producto ya perdió la cadena; a una planta parecida le pasaba dos veces por temporada»" u={sm(t, m('fuerte'), m('fuerte') + 6)} c={c} id={ID} tam={26} lado="izq" />
        )}
        <Visto x={1100} y={330} r={26} op={e1(t, m('caracteristica'))} />
        <Txt f="a" x={600} y={300} textAnchor="middle" fontSize={26} fill={VERDE} opacity={e1(t, m("caracteristica"))}>Su problema y un caso parecido</Txt>
      </Toma>
    </Lienzo>
  );
};
