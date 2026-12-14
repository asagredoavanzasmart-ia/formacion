import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Sobre, PilaSobres, Suelo, Cruz, Flujo, Sello, e1, sm, lerp, tono, NARANJA, AZUL_M, VERDE, GRIS, ROSA } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Tres fuentes, tres pesos.
 * Toma 1: tres pilas de correos (Gong 85 millones, SmartReach 40 millones, Le Plaisir 160): referencia de mercado frente a caso.
 * Toma 2: qué cuenta como respuesta: un «no me interesa» y un «hablemos el martes» caen en la misma caja; solo uno es positivo.
 * Toma 3: una tasa del 15 % sin definición: tres preguntas y el sello «opinión con gráfico».
 */

const ID = 'ce02', P = 'ce-fuentes';

const Caja: React.FC<{ x: number; y: number; w: number; h: number; titulo: string; n: number; color: string; op: number; c: ReturnType<typeof tono> }> = ({ x, y, w, h, titulo, n, color, op, c }) =>
  op < 0.01 ? null : (
    <g opacity={op} transform={`translate(${x} ${y + (1 - op) * 10})`}>
      <rect width={w} height={h} rx={22} fill={c.panel} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />
      <rect width={w} height={12} rx={6} fill={color} />
      <Txt f="a" x={24} y={56} fontSize={28} fill={c.texto}>{titulo}</Txt>
      <Txt x={w - 24} y={h - 26} textAnchor="end" fontSize={56} fill={color} peso={800}>{n}</Txt>
    </g>
  );

export const FuentesCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('tres'), 'Tres fuentes'], [m('escala'), '85 millones, 40 millones y 160'], [m('referencia'), 'Referencia o caso'],
    [m('filtro'), 'Qué cuenta como respuesta'], [m('positiva'), 'Positiva: interés'], [m('quince'), '¿15 % de qué?'], [m('opinion'), 'Sin muestra ni definición'],
  ];
  const brilla = (a: number) => (t >= m('escala') && t < m('referencia') ? 0.06 * Math.sin(t * 6.3 + a) : 0);
  const llega = sm(t, m('nointeresa') + 2.5, m('nointeresa') + 4);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Tres fuentes, tres pesos">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · tres pilas */}
      <Toma t={t} a={0} b={m('filtro')}>
        <Suelo y={640} isDark={isDark} x0={120} x1={1080} />
        <g opacity={e1(t, m('gong')) * (1 + brilla(0))}>
          <PilaSobres x={260} y={634} n={Math.round(lerp(1, 14, sm(t, m('gong'), m('gong') + 2.5)))} w={130} color={AZUL_M} />
          <Txt x={260} y={692} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>Gong</Txt>
          <Txt f="a" x={260} y={732} textAnchor="middle" fontSize={26} fill={c.tenue}>85 millones</Txt>
        </g>
        <g opacity={e1(t, m('smart')) * (1 + brilla(1))}>
          <PilaSobres x={600} y={634} n={Math.round(lerp(1, 7, sm(t, m('cuarenta'), m('cuarenta') + 2)))} w={130} color={NARANJA} />
          <Txt x={600} y={692} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>SmartReach</Txt>
          <Txt f="a" x={600} y={732} textAnchor="middle" fontSize={26} fill={c.tenue}>40 millones · 2026</Txt>
        </g>
        <Letrero x={600} y={410} texto="Agencias" id={ID} op={e1(t, m('agencias'))} />
        <Letrero x={600} y={466} texto="Equipos internos" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('agencias') + 0.6)} />
        <g opacity={e1(t, m('plaisir')) * (1 + brilla(2))}>
          <Sobre x={940} y={606} s={0.7} color={ROSA} />
          <Txt x={940} y={692} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>Le Plaisir</Txt>
          <Txt f="a" x={940} y={732} textAnchor="middle" fontSize={26} fill={c.tenue}>160 contactos</Txt>
        </g>
        {t >= m('referencia') && (
          <g opacity={e1(t, m('referencia'))}>
            <path d="M 190 320 V 296 H 670 V 320" stroke={AZUL_M} strokeWidth={6} fill="none" strokeLinecap="round" />
            <Txt x={430} y={270} textAnchor="middle" fontSize={28} fill={AZUL_M} peso={800}>Referencia de mercado</Txt>
            <path d="M 860 320 V 296 H 1020 V 320" stroke={ROSA} strokeWidth={6} fill="none" strokeLinecap="round" />
            <Txt x={940} y={270} textAnchor="middle" fontSize={28} fill={ROSA} peso={800}>Caso para pensar</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · qué cuenta como respuesta */}
      <Toma t={t} a={m('filtro')} b={m('quince')}>
        <Suelo y={760} isDark={isDark} x0={60} x1={420} />
        <Persona id={ID} x={170} y={758} s={1} cuerpo={AZUL_M} pelo="#5b3a1e" />
        <Caja x={640} y={190} w={280} h={150} titulo="Respuesta" n={t >= m('nointeresa') + 2.5 ? 2 : 0} color={NARANJA} op={e1(t, m('cuenta'))} c={c} />
        <Caja x={640} y={430} w={280} h={150} titulo="Positiva" n={t >= m('nointeresa') + 3.2 ? 1 : 0} color={VERDE} op={e1(t, m('positiva'))} c={c} />
        <Letrero x={790} y={690} texto="1 por persona" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('cuenta') + 1.5)} />
        <g opacity={e1(t, m('cuenta') + 3)}>
          <Letrero x={790} y={770} texto="Fuera de oficina" id={ID} fondo={c.panel} color={c.tenue} />
          <Cruz x={1050} y={770} r={24} />
        </g>
        <Letrero x={70} y={330} ancla="start" texto="«No me interesa»" id={ID} fondo={GRIS} op={e1(t, m('nointeresa'))} />
        <Letrero x={70} y={430} ancla="start" texto="«Hablemos el martes»" id={ID} fondo={VERDE} op={e1(t, m('nointeresa') + 1)} />
        {t >= m('nointeresa') + 1.5 && <Flujo x1={340} y1={330} x2={640} y2={270} t={t} n={4} vel={0.7} arco={30} color={GRIS} op={1 - 0.6 * llega} />}
        {t >= m('nointeresa') + 2 && <Flujo x1={400} y1={430} x2={640} y2={300} t={t} n={4} vel={0.7} arco={20} color={VERDE} op={1 - 0.6 * llega} />}
        {t >= m('nointeresa') + 2.5 && <Flujo x1={400} y1={440} x2={640} y2={500} t={t} n={4} vel={0.7} arco={-20} color={VERDE} op={1 - 0.6 * llega} />}
        <Txt f="a" x={780} y={628} textAnchor="middle" fontSize={28} fill={c.texto} opacity={e1(t, m('nointeresa') + 4)}>Cuentan igual como respuesta</Txt>
      </Toma>

      {/* 3 · el 15 % sin definición */}
      <Toma t={t} a={m('quince')} b={fin + 1}>
        <g opacity={e1(t, m('quince'))}>
          <rect x={150} y={230} width={400} height={420} rx={26} fill={c.panel} style={{ filter: `drop-shadow(0 8px 18px rgba(0,0,0,${c.sombra}))` }} />
          <rect x={250} y={600 - 300 * sm(t, m('quince'), m('quince') + 1.2)} width={200} height={300 * sm(t, m('quince'), m('quince') + 1.2)} rx={16} fill={NARANJA} />
          <Txt x={350} y={560 - 300 * sm(t, m('quince'), m('quince') + 1.2)} textAnchor="middle" fontSize={64} fill={c.texto} peso={800}>15 %</Txt>
          <Txt f="a" x={350} y={630} textAnchor="middle" fontSize={26} fill={c.tenue}>Tasa de respuesta</Txt>
        </g>
        {['¿Qué contó?', '¿Sobre cuántos?', '¿En qué periodo?'].map((q, k) => (
          <Letrero key={q} x={830} y={300 + k * 110} texto={q} id={ID} op={e1(t, m('quince') + 1.6 + k * 1.4)} tam={30} />
        ))}
        <Sello x={600} y={760} texto="OPINIÓN CON GRÁFICO" u={sm(t, m('opinion'), m('opinion') + 0.5)} />
      </Toma>
    </Lienzo>
  );
};
