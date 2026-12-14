import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Bandeja, Correo, BarrasDiv, Veces, PilaSobres, Sobre, e1, sm, lerp, escribe, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * El asunto: corto, en minúsculas y sobre las prioridades del cliente.
 * Toma 1: la respuesta cae con el largo del asunto; menos de cuatro palabras, como un correo interno.
 * Toma 2: la forma: cada palabra en mayúscula +6 %, todo en minúsculas +11 % (36,4 %).
 * Toma 3: el contenido frente a un asunto neutro: prioridades +17 %, preguntas −3 %, prueba social −4 %, moda −7 %, números −9 %, «IA» −18 %.
 * Toma 4: el asunto vacío: +30 % de apertura, −12 % de respuesta: un anzuelo.
 * Toma 5: Le Plaisir propone preguntas; 160 contactos frente a 85 millones.
 */

const ID = 'ce07', P = 'ce-asunto';

export const AsuntoCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('cae'), 'Más largo, menos respuesta'], [m('cuatro'), 'Menos de cuatro palabras'], [m('forma'), 'La forma también cuenta'], [m('minus'), 'Minúsculas: 36,4 %'],
    [m('contenido'), 'Qué dice el asunto'], [m('vacio'), 'El asunto vacío'], [m('plaisir'), 'Le Plaisir propone preguntas'], [m('evidencia'), 'El peso de la evidencia'],
  ];
  const sub = (s: string, a: number) => escribe(s, sm(t, a, a + 1.4));
  const pq = m('preguntas');
  const balanza = sm(t, m('evidencia'), m('evidencia') + 1.5);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El asunto">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el largo del asunto */}
      <Toma t={t} a={0} b={m('forma')}>
        <g opacity={e1(t, m('cae'))}>
          <rect x={110} y={640} width={440} height={5} rx={2} fill={c.apagado} />
          {[{ n: '1–2', h: 300 }, { n: '3–4', h: 250 }, { n: '5 o más', h: 110 }].map((b, k) => {
            const u = sm(t, m('cae') + k * 0.8, m('cae') + k * 0.8 + 1);
            return (
              <g key={b.n}>
                <rect x={150 + k * 135} y={640 - b.h * u} width={100} height={b.h * u} rx={12} fill={k === 2 ? ROJO_M : k === 0 ? VERDE : NARANJA} />
                <Txt f="a" x={200 + k * 135} y={680} textAnchor="middle" fontSize={26} fill={c.texto}>{b.n}</Txt>
              </g>
            );
          })}
          <Txt f="a" x={330} y={718} textAnchor="middle" fontSize={24} fill={c.tenue}>palabras en el asunto · respuesta</Txt>
        </g>
        <Letrero x={330} y={790} texto="Menos de 4 palabras" id={ID} op={e1(t, m('cuatro'))} />
        <Bandeja x={620} y={200} w={500} c={c} t={t} filas={[
          { de: 'Camila Soto', asunto: sub('demoras en el piloto', m('demoras')), op: e1(t, m('demoras')), color: NARANJA },
          { de: 'Diego Paredes', asunto: sub('contratación de operaciones', m('demoras') + 1.5), op: e1(t, m('demoras') + 1.5), color: AZUL_M },
          { de: 'Valentina Ríos', asunto: sub('proyección 2024', m('demoras') + 3), op: e1(t, m('demoras') + 3), color: ROSA },
        ]} op={e1(t, m('interno'))} />
        <Letrero x={870} y={530} texto="Parece un correo interno" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('interno'))} />
      </Toma>

      {/* 2 · la forma de escribirlo */}
      <Toma t={t} a={m('forma')} b={m('contenido')}>
        {[
          { s: 'Demoras en el piloto', n: 'Mayúscula inicial', v: 'base', a: m('forma') + 1, col: GRIS },
          { s: 'Demoras En El Piloto', n: 'Cada palabra en mayúscula', v: '+6 %', a: m('mayus'), col: NARANJA },
          { s: 'demoras en el piloto', n: 'Todo en minúsculas', v: '+11 %', a: m('minus'), col: VERDE },
        ].map((r, k) => (
          <g key={r.n} opacity={e1(t, r.a)}>
            <rect x={110} y={200 + k * 170} width={700} height={120} rx={22} fill={c.panel} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />
            <Txt x={140} y={262 + k * 170} fontSize={40} fill={c.texto} peso={700}>{r.s}</Txt>
            <Txt f="a" x={140} y={300 + k * 170} fontSize={24} fill={c.tenue}>{r.n}</Txt>
            <Veces x={950} y={262 + k * 170} texto={r.v} u={e1(t, r.a + 0.4)} tam={36} color={r.col} />
          </g>
        ))}
        <Txt x={950} y={640} textAnchor="middle" fontSize={36} fill={VERDE} peso={800} opacity={e1(t, m('minus') + 2)}>36,4 %</Txt>
        <Txt f="a" x={950} y={676} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('minus') + 2)}>de apertura</Txt>
      </Toma>

      {/* 3 · el contenido */}
      <Toma t={t} a={m('contenido')} b={m('vacio')}>
        <Txt f="a" x={660} y={150} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('contenido'))}>Apertura frente a un asunto neutro</Txt>
        <BarrasDiv x0={660} y={220} xr={300} escala={13} t={t} c={c} alto={82} filas={[
          { r: 'Prioridades', v: 17, a: m('prioridades') },
          { r: 'Preguntas', v: -3, a: pq },
          { r: 'Prueba social', v: -4, a: pq + 1.8 },
          { r: 'Moda', v: -7, a: pq + 3.6 },
          { r: 'Números', v: -9, a: pq + 5.4 },
          { r: '«IA»', v: -18, a: m('ia') },
        ]} activa={t >= m('ia') ? 5 : t >= m('prioridades') && t < pq ? 0 : -1} />
      </Toma>

      {/* 4 · el asunto vacío */}
      <Toma t={t} a={m('vacio')} b={m('plaisir')}>
        <Correo x={120} y={240} w={460} h={300} c={c} asunto="" lineas={[0.9, 1, 0.7, 0.85]} cuerpo={1} op={e1(t, m('vacio'))} />
        <g opacity={e1(t, m('vacio') + 0.5)}>
          <path d={`M 470 140 V ${300 + 10 * Math.sin(t * 2)}`} stroke={c.tenue} strokeWidth={3} />
          <path d={`M 470 ${300 + 10 * Math.sin(t * 2)} v 26 a 16 16 0 0 1 -32 0 v -8`} stroke="#94a3b8" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        <g opacity={e1(t, m('vacio') + 1)}>
          <path d={`M 780 ${520 - 160 * sm(t, m('vacio') + 1, m('vacio') + 2)} l -26 34 h 16 v ${160 * sm(t, m('vacio') + 1, m('vacio') + 2) - 34} h 20 v ${-(160 * sm(t, m('vacio') + 1, m('vacio') + 2) - 34)} h 16 Z`} fill={VERDE} />
          <Txt x={780} y={580} textAnchor="middle" fontSize={44} fill={VERDE} peso={800}>+30 %</Txt>
          <Txt f="a" x={780} y={620} textAnchor="middle" fontSize={26} fill={c.texto}>apertura</Txt>
        </g>
        <g opacity={e1(t, m('vacio') + 2.5)}>
          <path d={`M 1000 ${360 + 120 * sm(t, m('vacio') + 2.5, m('vacio') + 3.5)} l -26 -34 h 16 v ${-(120 * sm(t, m('vacio') + 2.5, m('vacio') + 3.5) - 34)} h 20 v ${120 * sm(t, m('vacio') + 2.5, m('vacio') + 3.5) - 34} h 16 Z`} fill={ROJO_M} />
          <Txt x={1000} y={580} textAnchor="middle" fontSize={44} fill={ROJO_M} peso={800}>−12 %</Txt>
          <Txt f="a" x={1000} y={620} textAnchor="middle" fontSize={26} fill={c.texto}>respuesta</Txt>
        </g>
        <Letrero x={350} y={640} texto="Se lee como señuelo" id={ID} fondo={ROJO_M} op={e1(t, m('curiosidad'))} />
        <Txt f="a" x={600} y={760} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('curiosidad') + 3)}>Lo que más se abre no es lo que más se responde</Txt>
      </Toma>

      {/* 5 · Le Plaisir frente a Gong */}
      <Toma t={t} a={m('plaisir')} b={fin + 1}>
        <Letrero x={600} y={200} texto="«Nombre, tengo una pregunta rápida»" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('plaisir') + 1)} />
        <Letrero x={600} y={270} texto="«¿Crees que te podría interesar?»" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('plaisir') + 3)} />
        <Letrero x={600} y={350} texto="En Gong, las preguntas restan" id={ID} fondo={ROJO_M} op={e1(t, m('plaisir') + 6)} />
        <g opacity={e1(t, m('evidencia') - 2)} transform={`rotate(${lerp(0, 9, balanza)} 600 470)`}>
          <rect x={590} y={460} width={20} height={20} rx={4} fill="#64748b" />
          <rect x={300} y={462} width={600} height={14} rx={7} fill="#64748b" />
          <g transform={`rotate(${lerp(0, -9, balanza)} 330 470)`}>
            <path d="M 330 476 L 270 560 M 330 476 L 390 560" stroke="#94a3b8" strokeWidth={3} />
            <rect x={250} y={556} width={160} height={14} rx={7} fill="#94a3b8" />
            <Sobre x={330} y={530} s={0.45} color={ROSA} />
            <Txt x={330} y={612} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>160</Txt>
          </g>
          <g transform={`rotate(${lerp(0, -9, balanza)} 870 470)`}>
            <path d="M 870 476 L 810 560 M 870 476 L 930 560" stroke="#94a3b8" strokeWidth={3} />
            <rect x={790} y={556} width={160} height={14} rx={7} fill="#94a3b8" />
            <PilaSobres x={870} y={550} n={7} w={100} color={AZUL_M} />
            <Txt x={870} y={612} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>85 millones</Txt>
          </g>
        </g>
        <path d="M 600 480 L 560 760 H 640 Z" fill="#475569" opacity={e1(t, m('evidencia') - 2)} />
      </Toma>
    </Lienzo>
  );
};
