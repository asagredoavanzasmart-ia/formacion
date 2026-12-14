import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Reloj, PilaMonedas, Moneda3D, Visto, Cruz, Diana, Fajo, Suelo, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, ROJO_M, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * El precio contra el valor.
 * Toma 1: arriba la línea de producción detenida que pierde dinero cada día y dos detenciones evitadas;
 *         abajo, la tarifa por horas (pila pequeña) frente al valor del resultado (pila grande).
 * Toma 2: dos caminos al mismo resultado: participa y paga menos, o delega y paga más; decide por tiempo y caja.
 */

const ID = 'co08', P = 'co-precio';

export const PrecioCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('valor'), 'El valor del resultado'], [m('horas'), 'No tus horas'], [m('linea'), 'Una línea detenida'], [m('dos'), 'Dos detenciones evitadas'],
    [m('tarifa'), 'Más que la tarifa del técnico'], [m('caminos'), 'Dos caminos, un resultado'], [m('caja'), 'Según su tiempo y su caja'],
  ];
  const detenida = t >= m('linea') && t < m('dos') + 0.8;
  const cinta = detenida ? 0 : t * 60;
  const pila = Math.round(lerp(0, 14, sm(t, m('valor'), m('valor') + 1.5)) + lerp(0, 4, sm(t, m('fortuna'), m('fortuna') + 1.5)));
  const ruta = (u: number, lado: number): [number, number] => {
    const x0 = 600, y0 = 800, x1 = 600 + lado * 330, y1 = 520, x2 = 600, y2 = 250;
    const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u;
    return [a * x0 + b * x1 + d * x2, a * y0 + b * y1 + d * y2];
  };
  const pi = (lado: number, n: number) => Array.from({ length: 30 }, (_, k) => ruta(k / 29, lado)).slice(0, Math.max(2, Math.round(30 * n))).map((p) => p.join(',')).join(' ');

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El precio contra el valor">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · valor frente a horas */}
      <Toma t={t} a={0} b={m('caminos')} cy={480}>
        {t >= m('linea') && (
          <g opacity={e1(t, m('linea'))}>
            <rect x={160} y={330} width={620} height={26} rx={13} fill="#475569" />
            {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={190 + k * 112} cy={343} r={10} fill="#94a3b8" />)}
            {[0, 1, 2, 3].map((k) => { const x = 180 + ((k * 160 + cinta) % 600); return <g key={k}><rect x={x} y={276} width={60} height={54} rx={8} fill={AZUL_M} /><rect x={x} y={276} width={60} height={14} rx={6} fill="#1e40af" /></g>; })}
            <g transform="translate(830 300)"><rect x={-24} y={-60} width={48} height={110} rx={12} fill="#334155" /><circle cy={-30} r={14} fill={detenida ? ROJO_M : '#475569'} opacity={detenida ? 0.6 + 0.4 * Math.sin(t * 8) : 1} /><circle cy={12} r={14} fill={detenida ? '#475569' : VERDE} /></g>
            {detenida && t >= m('fortuna') && [0, 1, 2].map((k) => { const u = (t * 0.7 + k / 3) % 1; return <Moneda3D key={k} x={900 + u * 220} y={330 - u * 150} r={20} giro={Math.cos(t * 6 + k)} op={1 - u} />; })}
            {t >= m('fortuna') && <Txt f="a" x={1010} y={380} textAnchor="middle" fontSize={26} fill={ROJO_M} opacity={e1(t, m('fortuna'))}>Pierde cada día</Txt>}
            {t >= m('dos') && [0, 1].map((k) => <Visto key={k} x={300 + k * 300} y={230} r={28} op={e1(t, m('dos') + 0.4 * k)} />)}
            {t >= m('dos') && <Txt f="a" x={450} y={190} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('dos'))}>2 detenciones evitadas al año</Txt>}
          </g>
        )}
        <Suelo y={790} isDark={isDark} x0={160} x1={1040} />
        {t >= m('horas') && (
          <g opacity={e1(t, m('horas'))}>
            <PilaMonedas x={330} y={788} n={3} w={90} />
            <Reloj x={330} y={640} r={46} t={t} vel={2} aro={GRIS} />
            <Txt f="a" x={330} y={570} textAnchor="middle" fontSize={26} fill={c.texto}>{t >= m('tarifa') ? 'Tarifa del técnico' : 'Tus horas'}</Txt>
          </g>
        )}
        {t >= m('valor') && (
          <g opacity={e1(t, m('valor'))}>
            <PilaMonedas x={850} y={788} n={pila} w={110} />
            <Txt f="a" x={850} y={788 - 16 - pila * 13 - 30} textAnchor="middle" fontSize={26} fill={c.texto}>Valor del resultado</Txt>
          </g>
        )}
        {t >= m('tarifa') && <Txt x={590} y={720} textAnchor="middle" fontSize={64} fill={NARANJA} opacity={e1(t, m('tarifa'))}>{'<'}</Txt>}
      </Toma>

      {/* 2 · dos caminos */}
      <Toma t={t} a={m('caminos')} b={fin + 1} cy={480}>
        <Diana x={600} y={230} r={60} op={e1(t, m('caminos'))} />
        <Txt f="a" x={720} y={200} fontSize={26} fill={c.texto} opacity={e1(t, m('caminos'))}>Mismo resultado</Txt>
        {t >= m('caminos') && <polyline points={pi(-1, sm(t, m('caminos'), m('caminos') + 1.2))} fill="none" stroke={AZUL_M} strokeWidth={22} strokeLinecap="round" opacity={0.8} />}
        {t >= m('caminos') && <polyline points={pi(1, sm(t, m('caminos') + 0.3, m('caminos') + 1.5))} fill="none" stroke={NARANJA} strokeWidth={22} strokeLinecap="round" opacity={0.8} />}
        {t >= m('participa') && (() => { const [x, y] = ruta(sm(t, m('participa'), m('participa') + 6) * 0.85, -1); return (
          <g opacity={e1(t, m('participa'))}>
            <Persona id={ID} x={x} y={y + 20} s={0.45} cuerpo={AZUL_M} corbata />
            <Txt f="a" x={150} y={460} fontSize={28} fill={c.texto}>Participa más</Txt>
            <Txt f="a" x={150} y={500} fontSize={28} fill={AZUL_M}>paga menos</Txt>
            <PilaMonedas x={210} y={580} n={2} w={70} />
          </g>
        ); })()}
        {t >= m('delega') && (() => { const [x, y] = ruta(sm(t, m('delega'), m('delega') + 3) * 0.85, 1); return (
          <g opacity={e1(t, m('delega'))}>
            <g transform={`translate(${x} ${y})`}><rect x={-50} y={-50} width={100} height={46} rx={14} fill={NARANJA} /><rect x={-30} y={-80} width={60} height={36} rx={10} fill="#cfe8ff" />{[-28, 28].map((wx) => <circle key={wx} cx={wx} cy={-4} r={12} fill="#1f2937" />)}</g>
            <Txt f="a" x={1050} y={460} textAnchor="end" fontSize={28} fill={c.texto}>Delega todo</Txt>
            <Txt f="a" x={1050} y={500} textAnchor="end" fontSize={28} fill={NARANJA}>paga más</Txt>
            <PilaMonedas x={990} y={600} n={5} w={70} />
          </g>
        ); })()}
        {t >= m('caja') && (
          <g opacity={e1(t, m('caja'))}>
            <Reloj x={480} y={720} r={40} t={t} vel={1} aro={VIOLETA} />
            <Fajo x={720} y={760} n={4} w={100} />
            <Txt f="a" x={600} y={830} textAnchor="middle" fontSize={26} fill={c.texto}>Decide por su tiempo y su caja</Txt>
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
