import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Busto, Engranaje, Reloj, Calendario, Visto, Cruz, Corazon, Hilo, e1, sm, tono, useMovil, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, AMBAR, TEAL, GRIS } from './kitVC';
import type { PropsCE } from './kitVC';

/**
 * Proceso comercial.
 * 1 · El flujo: ingreso de la oportunidad → la etapa (regla, salida, automatización, responsable) → ganado (alerta de
 *     incorporación) o perdido (encuesta de salida).
 * 2 · Pearce: quién hace qué y cuándo, para clientes nuevos y actuales; la solicitud que va a primera o segunda línea, las
 *     métricas (minutos y días), los engranajes que automatizan y la gerencia que dirige el sistema.
 * 3 · Las dos caras del cliente B2B: humana y profesional; manda la profesional, con algo de empatía.
 */

const ID = 'vc24', P = 'vc-procesos';

export const ProcesosVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('etapa'), 'Cada etapa'], [m('ingreso'), 'De la entrada a las dos salidas'], [m('quien'), 'Quién hace qué y cuándo'], [m('metricas'), 'Métricas'],
    [m('gerencia'), 'La gerencia dirige'], [m('caras'), 'Dos caras del cliente'], [m('profesional'), 'Manda la profesional'],
    [m('racional'), 'Racional y con beneficios'], [m('empatia'), 'Con algo de empatía'], [m('importa'), 'Su negocio te importa'],
  ];
  const ATR = ['Regla de avance', 'Acción de salida', 'Automatización', 'Responsable'];
  const caja = (x: number, y: number, w: number, h: number, fill: string, op: number, children?: React.ReactNode) => op > 0.01 && (
    <g opacity={op}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={fill} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />{children}</g>
  );
  const ticket = sm(t, m('linea'), m('linea') + 1.4);
  const giro = t >= m('automatiza') ? t : 0;
  const prof = sm(t, m('profesional'), m('profesional') + 1.2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Proceso comercial">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el flujo */}
      <Toma t={t} a={0} b={m('quien')} cy={470}>
        {caja(600, 400, 420, 380, c.panel, e1(t, m('etapa')), <>
          <rect x={390} y={210} width={420} height={60} rx={20} fill={`url(#${ID}-marcaH)`} />
          <Txt x={600} y={250} textAnchor="middle" fontSize={30} fill="#fff">Etapa</Txt>
          {ATR.map((s, k) => <g key={s} opacity={e1(t, m('etapa') + 0.7 * k)}><circle cx={430} cy={320 + k * 70} r={12} fill={[AZUL_M, VIOLETA, TEAL, NARANJA][k]} /><Txt x={456} y={330 + k * 70} fontSize={movil ? 24 : 28} fill={c.texto}>{movil ? s.split(' ')[0] : s}</Txt></g>)}
        </>)}
        {t >= m('responsable') && ['Ejecutivo', 'Especialista', 'Supervisor'].map((s, k) => (
          <g key={s} opacity={e1(t, m('responsable') + 0.5 * k)}>
            <circle cx={460 + k * 140} cy={700} r={42} fill={[NARANJA, TEAL, VIOLETA][k]} /><Busto x={460 + k * 140} y={706} s={1} color="#fff" />
            {!movil && <Txt x={460 + k * 140} y={772} textAnchor="middle" fontSize={20} fill={c.tenue}>{s}</Txt>}
          </g>
        ))}
        {t >= m('ingreso') && <><Hilo x1={230} y1={400} x2={390} y2={400} u={sm(t, m('ingreso'), m('ingreso') + 0.8)} id={ID} />{caja(150, 400, 160, 110, AZUL_M, e1(t, m('ingreso')), <Txt x={150} y={410} textAnchor="middle" fontSize={26} fill="#fff">Ingreso</Txt>)}</>}
        {t >= m('ganado') && <><Hilo x1={810} y1={360} x2={960} y2={260} u={sm(t, m('ganado'), m('ganado') + 0.8)} id={ID} />{caja(1040, 260, 170, 110, VERDE, e1(t, m('ganado')), <><Visto x={1040} y={250} r={26} /><path d={`M 1090 ${222 + 3 * Math.sin(t * 8)} q 14 6 0 26`} stroke="#fff" strokeWidth={4} fill="none" /></>)}{t < m('perdido') && <Letrero x={1000} y={360} texto="Alerta de incorporación" fondo={VERDE} id={ID} op={e1(t, m('ganado') + 0.6)} tam={22} />}</>}
        {t >= m('perdido') && <><Hilo x1={810} y1={440} x2={960} y2={540} u={sm(t, m('perdido'), m('perdido') + 0.8)} id={ID} />{caja(1040, 540, 170, 110, ROSA, e1(t, m('perdido')), <><Cruz x={1040} y={530} r={26} /></>)}<Letrero x={1000} y={640} texto="Encuesta de salida" fondo={ROSA} id={ID} op={e1(t, m('perdido') + 0.6)} tam={22} /></>}
      </Toma>

      {/* 2 · reglas, métricas y gerencia */}
      <Toma t={t} a={m('quien')} b={m('caras')} cy={470}>
        {[['Clientes nuevos', AZUL_M], ['Clientes actuales', VERDE]].map(([n, col], k) => t < m('metricas') && (
          <g key={n} opacity={e1(t, m('quien') + 0.6 * k)}>
            <rect x={80} y={190 + k * 170} width={1040} height={130} rx={24} fill={c.panel2} />
            <Txt x={110} y={265 + k * 170} fontSize={28} fill={col}>{n}</Txt>
            {[0, 1, 2].map((j) => <g key={j}><circle cx={560 + j * 180} cy={255 + k * 170} r={36} fill={[NARANJA, TEAL, VIOLETA][j]} /><Busto x={560 + j * 180} y={261 + k * 170} s={0.85} color="#fff" /></g>)}
          </g>
        ))}
        {t >= m('reglas') && t < m('metricas') && (
          <g opacity={e1(t, m('reglas'))}>
            {[['1ª línea', 440], ['2ª línea', 820]].map(([n, x]) => <g key={n as string}><rect x={(x as number) - 110} y={570} width={220} height={120} rx={20} fill={c.panel} style={{ filter: `drop-shadow(0 4px 10px rgba(0,0,0,${c.sombra}))` }} /><Txt x={x as number} y={640} textAnchor="middle" fontSize={30} fill={c.texto}>{n}</Txt></g>)}
            {t >= m('linea') && <g transform={`translate(${630 + (ticket < 0.5 ? 0 : -190 * sm(ticket, 0.5, 1))} ${520 + 60 * sm(ticket, 0.5, 1)})`}><rect x={-46} y={-30} width={92} height={60} rx={10} fill={AMBAR} /><rect x={-30} y={-12} width={60} height={8} rx={4} fill="#fff" /><rect x={-30} y={4} width={40} height={8} rx={4} fill="#fff" /></g>}
          </g>
        )}
        {t >= m('metricas') && (
          <g opacity={e1(t, m('metricas'))}>
            <Reloj x={300} y={330} r={80} t={t * 2} />
            <Txt x={300} y={460} textAnchor="middle" fontSize={28} fill={c.texto}>Minutos para atender</Txt>
            <Calendario x={300} y={590} s={0.5} marcados={Math.min(5, Math.floor((t - m('metricas')) * 1.5))} />
            <Txt x={300} y={730} textAnchor="middle" fontSize={28} fill={c.texto} opacity={e1(t, m('metricas') + 1)}>Días para seguir</Txt>
          </g>
        )}
        {t >= m('automatiza') && <g opacity={e1(t, m('automatiza'))}>
          <Engranaje x={760} y={560} r={90} t={giro} color={TEAL} hueco={c.panel} />
          <Engranaje x={900} y={470} r={60} t={-giro * 1.5} color={AZUL_M} hueco={c.panel} />
        </g>}
        {t >= m('gerencia') && <g opacity={e1(t, m('gerencia'))}>
          <Persona id={ID} x={820} y={360} s={0.7} corbata cuerpo={VIOLETA} />
          <g transform={`translate(820 300) rotate(${20 * Math.sin(t * 1.5)})`}><circle r={44} fill="none" stroke={GRIS} strokeWidth={10} /><rect x={-4} y={-44} width={8} height={88} fill={GRIS} /><rect x={-44} y={-4} width={88} height={8} fill={GRIS} /></g>
        </g>}
        {t >= m('gerencia') && <Letrero x={600} y={820} texto="La gerencia dirige el sistema" id={ID} op={e1(t, m('gerencia'))} tam={26} />}
      </Toma>

      {/* 3 · dos caras */}
      <Toma t={t} a={m('caras')} b={fin + 1} cy={470}>
        {(() => {
          // Un solo cliente con dos aros: el humano (rosa, izquierda) y el profesional (azul, derecha). Cuando manda la
          // profesional, su aro engorda y el humano se adelgaza; con la empatía el corazón viaja y se suma al maletín.
          const cx = 600, cy = 560, R = 230;
          const dibuja = sm(t, m('caras'), m('caras') + 1.2);
          const vuelve = sm(t, m('importa'), m('importa') + 1);
          const gH = 16 - 8 * prof + 4 * vuelve, gP = 16 + 10 * prof;
          const arco = (lado: number) => `M ${cx} ${cy - R} A ${R} ${R} 0 0 ${lado > 0 ? 1 : 0} ${cx} ${cy + R}`;
          const L = Math.PI * R;
          const vuela = sm(t, m('empatia'), m('empatia') + 1.6);
          const q = (u: number): [number, number] => { const a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u; return [a * 220 + b * 600 + d * 1030, a * 420 + b * 170 + d * 372]; };
          const [hx, hy] = q(vuela);
          const late = 1 + 0.07 * Math.sin(t * 5);
          const LISTA: [string, string][] = [['racional', 'Racional'], ['racional', 'Con beneficios'], ['cargo', 'Para su cargo']];
          return (
            <g opacity={e1(t, m('caras'))}>
              {/* aros */}
              <path d={arco(-1)} fill="none" stroke={ROSA} strokeWidth={gH} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - dibuja)} opacity={0.85 - 0.35 * prof + 0.25 * vuelve} />
              <path d={arco(1)} fill="none" stroke={AZUL_M} strokeWidth={gP} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - dibuja)} />
              {[0, 1, 2].map((k) => { const a = Math.PI / 2 + Math.PI * (((t * 0.18 + k / 3) % 1)); return <circle key={`h${k}`} cx={cx + R * Math.cos(a)} cy={cy - R * Math.sin(a) * -1} r={7} fill={ROSA} opacity={dibuja * (0.9 - 0.5 * prof)} />; })}
              {[0, 1, 2].map((k) => { const a = -Math.PI / 2 + Math.PI * (((t * 0.18 + k / 3) % 1)); return <circle key={`p${k}`} cx={cx + R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={7 + 3 * prof} fill={AZUL_M} opacity={dibuja} />; })}
              <Persona id={ID} x={cx} y={748} s={1.45} cuerpo={AZUL_M} corbata />

              {/* medallón humano */}
              <g opacity={e1(t, m('caras') + 0.5)}>
                <circle cx={220} cy={420} r={88} fill={c.panel} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />
                <circle cx={220} cy={420} r={88} fill="none" stroke={ROSA} strokeWidth={6} opacity={0.5 + 0.5 * (1 - prof) + 0.4 * vuelve} />
                {vuela < 0.02 && <Corazon x={220} y={418} s={1.5 * late} />}
                {vuela >= 0.02 && <Corazon x={220} y={418} s={1.5 * (1 + (late - 1) * vuelve)} op={0.25 + 0.75 * vuelve} />}
                <Letrero x={220} y={560} texto="Humana" fondo={ROSA} id={ID} tam={26} />
              </g>

              {/* medallón profesional: maletín con un gráfico que sube */}
              <g opacity={e1(t, m('caras') + 1.1)}>
                <circle cx={980} cy={420} r={88 + 8 * prof} fill={c.panel} style={{ filter: `drop-shadow(0 6px 14px rgba(0,0,0,${c.sombra}))` }} />
                <circle cx={980} cy={420} r={88 + 8 * prof} fill="none" stroke={AZUL_M} strokeWidth={6 + 3 * prof} />
                <g transform={`translate(980 430) scale(${1 + 0.12 * prof})`}>
                  <rect x={-22} y={-50} width={44} height={20} rx={8} fill="none" stroke="#1e3a8a" strokeWidth={7} />
                  <rect x={-50} y={-36} width={100} height={70} rx={12} fill={AZUL_M} />
                  <rect x={-50} y={-36} width={100} height={22} rx={10} fill="#1e40af" />
                  <rect x={-8} y={-18} width={16} height={12} rx={3} fill="#fbbf24" />
                  {[0, 1, 2].map((k) => <rect key={k} x={-30 + k * 22} y={24 - (14 + k * 10) * sm(t, m('racional') + 0.3 * k, m('racional') + 0.6 + 0.3 * k)} width={14} height={(14 + k * 10) * sm(t, m('racional') + 0.3 * k, m('racional') + 0.6 + 0.3 * k)} rx={3} fill="#fff" opacity={0.9} />)}
                </g>
                <Letrero x={980} y={560} texto="Profesional" fondo={AZUL_M} id={ID} tam={26 + 6 * prof} />
              </g>

              {/* lo que pide la cara profesional */}
              {LISTA.map(([n, l], k) => {
                const op = e1(t, m(n) + (k === 1 ? 0.8 : 0));
                return op < 0.01 ? null : (
                  <g key={l} opacity={op}>
                    <Visto x={900} y={640 + k * 52} r={16} color={AZUL_M} />
                    <Txt f="a" x={928} y={649 + k * 52} fontSize={24} fill={c.texto}>{l}</Txt>
                  </g>
                );
              })}

              {/* la empatía viaja y se suma */}
              {vuela >= 0.02 && (
                <g>
                  {vuela < 1 && [0.08, 0.16, 0.24].map((d, k) => { const [px, py] = q(Math.max(0, vuela - d)); return <circle key={k} cx={px} cy={py} r={6 - k * 1.5} fill={ROSA} opacity={0.5 - k * 0.12} />; })}
                  <Corazon x={hx} y={hy} s={(1.2 + (0.62 - 1.2) * vuela) * (vuela >= 1 ? late : 1)} />
                </g>
              )}
              {t >= m('importa') && <Letrero x={215} y={700} texto="Su negocio te importa" fondo={ROSA} id={ID} tam={24} op={e1(t, m('importa') + 0.2)} />}
            </g>
          );
        })()}
      </Toma>
    </Lienzo>
  );
};
