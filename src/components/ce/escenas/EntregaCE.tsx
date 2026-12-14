import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Buzon, Bandeja, Sobre, Candado, Veces, Medidor, Calendario, Engranaje, Suelo, enArco, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Llegar a la bandeja (entregabilidad).
 * Toma 1: el buzón envía sobres; cerca del 17 % cae en la papelera de spam. Desde 2024, operación permanente.
 * Toma 2: autenticación del dominio: tres candados (SPF, DKIM, DMARC) que se cierran; 2,7×, 85–95 % y solo 7,6 % la aplica.
 * Toma 3: antigüedad (6–12 meses, +30 puntos), volumen por buzón (15–25 nuevo, 40–50 con antigüedad) y Outlook frente a Gmail.
 */

const ID = 'ce05', P = 'ce-entrega';

const Papelera: React.FC<{ x: number; y: number; op?: number; lleno?: number }> = ({ x, y, op = 1, lleno = 0 }) =>
  op < 0.01 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.18} />
      <path d="M -60 -130 L 60 -130 L 48 0 L -48 0 Z" fill="#64748b" />
      <path d="M 0 -130 L 60 -130 L 48 0 L 0 0 Z" fill="#000" opacity={0.14} />
      {[-30, 0, 30].map((dx) => <rect key={dx} x={dx - 4} y={-110} width={8} height={90} rx={4} fill="#000" opacity={0.18} />)}
      <rect x={-72} y={-150} width={144} height={22} rx={8} fill="#475569" />
      {lleno > 0.05 && <rect x={-40} y={-152 - 18 * lleno} width={60} height={18} rx={3} fill={ROJO_M} opacity={0.85} transform="rotate(-8)" />}
    </g>
  );

export const EntregaCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('bandeja'), 'Bandeja, no spam'], [m('spam'), 'Cerca del 17 % no llega'], [m('google'), 'Operación permanente'], [m('autentic'), 'Autenticar el dominio'],
    [m('veces'), '2,7 veces más llegada'], [m('solo'), 'Solo 7,6 % aplica DMARC'], [m('microsoft'), 'Ya se rechaza'], [m('antiguedad'), 'Antigüedad del dominio'],
    [m('volumen'), 'Volumen por buzón'], [m('estricto'), 'Outlook aparte de Gmail'],
  ];
  const ciclo = (k: number) => (t * 0.42 + k / 6) % 1;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Llegar a la bandeja">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · bandeja o spam */}
      <Toma t={t} a={0} b={m('autentic')}>
        <Suelo y={642} isDark={isDark} x0={80} x1={1120} />
        <Buzon x={180} y={640} s={1.1} color={NARANJA} bandera={sm(t, 0.5, 1.5)} />
        <Bandeja x={700} y={150} w={400} c={c} filas={[
          { de: 'Jefa de planta', asunto: 'demoras en el piloto', color: VERDE },
          { de: 'Gerente de operaciones', asunto: 'mantención de grúas', color: AZUL_M },
          { de: 'Director de compras', asunto: 'proyección 2026', color: NARANJA },
        ]} op={e1(t, m('bandeja'))} />
        <Papelera x={960} y={640} op={e1(t, m('spam'))} lleno={sm(t, m('spam'), m('spam') + 2)} />
        <Txt x={960} y={700} textAnchor="middle" fontSize={28} fill={c.texto} peso={800} opacity={e1(t, m('spam'))}>Spam</Txt>
        <Txt x={1080} y={560} textAnchor="middle" fontSize={50} fill={ROJO_M} peso={800} opacity={e1(t, m('spam') + 0.5)}>17 %</Txt>
        {t >= m('bandeja') && [0, 1, 2, 3, 4, 5].map((k) => {
          const u = ciclo(k);
          const aSpam = k === 0 && t >= m('spam');
          const [x, y] = aSpam ? enArco(250, 480, 960, 490, 160, u) : enArco(250, 480, 700 + 20 * k, 300, 220, u);
          return <Sobre key={k} x={x} y={y} s={0.55} color={aSpam ? ROJO_M : AZUL_M} rot={lerp(-15, 10, u)} op={Math.min(1, u * 6, (1 - u) * 6)} />;
        })}
        <g opacity={e1(t, m('google'))}>
          <Engranaje x={380} y={770} r={40} t={t} color="#64748b" hueco={c.panel} />
          <Letrero x={720} y={770} texto="Google y Yahoo · febrero 2024" id={ID} fondo={c.panel} color={c.texto} />
        </g>
      </Toma>

      {/* 2 · tres candados */}
      <Toma t={t} a={m('autentic')} b={m('antiguedad')}>
        <rect x={150} y={200} width={900} height={250} rx={30} fill={c.panel2} opacity={e1(t, m('autentic'))} />
        <Txt f="a" x={600} y={488} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m("autentic"))}>Tu dominio</Txt>
        {[
          { n: 'SPF', d: 'Quién puede enviar', x: 320, a: 'spf' },
          { n: 'DKIM', d: 'Firma: no fue alterado', x: 600, a: 'dkim' },
          { n: 'DMARC', d: 'Qué hacer si falla', x: 880, a: 'dmarc' },
        ].map((k) => (
          <g key={k.n}>
            <Candado x={k.x} y={320} s={0.95} cerrado={sm(t, m(k.a) + 0.3, m(k.a) + 1)} color={t >= m(k.a) + 0.8 ? VERDE : GRIS} op={e1(t, m('autentic') + 0.5)} rotulo={k.n} c={c} tam={28} />
            <Txt f="a" x={k.x} y={432} textAnchor="middle" fontSize={22} fill={c.tenue} opacity={e1(t, m(k.a))}>{k.d}</Txt>
          </g>
        ))}
        <Veces x={300} y={560} texto="2,7×" u={e1(t, m('veces'))} tam={54} color={VERDE} />
        <Txt f="a" x={300} y={640} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('veces'))}>más llegada</Txt>
        <Medidor x={600} y={620} r={95} v={0.9 * sm(t, m('colocacion'), m('colocacion') + 1.2)} color={VERDE} c={c} op={e1(t, m('colocacion'))} />
        <Txt x={600} y={680} textAnchor="middle" fontSize={32} fill={c.texto} peso={800} opacity={e1(t, m('colocacion'))}>85–95 %</Txt>
        {t >= m('solo') && Array.from({ length: 100 }, (_, k) => (
          <circle key={k} cx={830 + (k % 10) * 20} cy={500 + Math.floor(k / 10) * 18} r={7} fill={k < 8 ? VERDE : c.apagado} opacity={sm(t, m('solo') + k * 0.008, m('solo') + k * 0.008 + 0.3)} />
        ))}
        <Txt x={920} y={710} textAnchor="middle" fontSize={32} fill={c.texto} peso={800} opacity={e1(t, m('solo'))}>7,6 % aplica</Txt>
        <Letrero x={600} y={790} texto="Microsoft y Gmail ya rechazan" id={ID} fondo={ROJO_M} op={e1(t, m('microsoft'))} />
      </Toma>

      {/* 3 · antigüedad, volumen y Outlook */}
      <Toma t={t} a={m('antiguedad')} b={fin + 1}>
        <g opacity={e1(t, m('antiguedad'))}>
          <Calendario x={230} y={330} s={1.1} marcados={Math.round(lerp(0, 12, sm(t, m('antiguedad'), m('antiguedad') + 3)))} />
          <Txt x={230} y={460} textAnchor="middle" fontSize={32} fill={c.texto} peso={800}>6–12 meses</Txt>
          <Veces x={230} y={540} texto="+30 puntos" u={e1(t, m('antiguedad') + 3)} tam={34} color={VERDE} />
        </g>
        <g opacity={e1(t, m('volumen'))}>
          <Buzon x={600} y={470} s={0.9} color={NARANJA} n={3} bandera={1} />
          <Txt x={600} y={520} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>15–25 al día</Txt>
          <Txt f="a" x={600} y={556} textAnchor="middle" fontSize={22} fill={c.tenue}>dominio nuevo</Txt>
        </g>
        <g opacity={e1(t, m('agencias'))}>
          {[0, 1, 2, 3, 4].map((k) => <Buzon key={k} x={480 + k * 60} y={720} s={0.42} color={ROSA} bandera={1} />)}
          <Txt x={600} y={770} textAnchor="middle" fontSize={30} fill={c.texto} peso={800}>40–50 al día</Txt>
          <Txt f="a" x={600} y={806} textAnchor="middle" fontSize={22} fill={c.tenue}>5 buzones con antigüedad</Txt>
        </g>
        <g opacity={e1(t, m('estricto'))}>
          <Medidor x={900} y={380} r={64} v={0.55 * sm(t, m('estricto'), m('estricto') + 1)} color={AZUL_M} c={c} />
          <Medidor x={1060} y={380} r={64} v={0.82 * sm(t, m('estricto'), m('estricto') + 1)} color={ROSA} c={c} />
          <Txt x={900} y={430} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>Outlook</Txt>
          <Txt x={1060} y={430} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>Gmail</Txt>
          <Txt f="a" x={980} y={490} textAnchor="middle" fontSize={26} fill={c.tenue}>Medir por separado</Txt>
        </g>
      </Toma>
    </Lienzo>
  );
};
