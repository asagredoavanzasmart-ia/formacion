import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Edificio, Corazon, Burbuja, Arco, Visto, Cruz, Reloj, Engranaje, e1, sm, lerp, ventana, tono, sombra, useMovil, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, AMBAR, TEAL, GRIS, ROJO_M } from './kitVC';
import { Camion } from '../../ep/escenas/kitEP';
import { TelefonoFijo } from '../../es/escenas/kitES';
import type { PropsCE } from './kitVC';

/**
 * Descubriendo resultados y ganancias, en dos tomas:
 * 1 · El iceberg: los resultados flotan sobre el agua (proceso, KPI, impacto) y las ganancias quedan abajo, en
 *     penumbra (salir temprano, el miedo a perder el control). Una sonda baja por capas: resultados, actitud
 *     (Conceptual Selling: el corazón se ilumina), internas (el puente del dato al corazón) y coach (la linterna
 *     que alumbra lo que nadie dice en la mesa).
 * 2 · El caso de la distribuidora: mapa de rutas con camiones, el gerente de operaciones (usuario) y tú. Preguntas
 *     de resultados → panel de datos; preguntas de actitud → cae la noche y suena el teléfono: aparece la ganancia.
 *     El puente une datos y corazón; bajan las fallas y vuelve el día. Entra el jefe de TI (técnico) con respuestas
 *     cortas: posible detractor. El coach susurra; el candado de los datos pasa a manos de TI y su insignia cambia.
 *     Al final los cargos caen y quedan las personas.
 */

const ID = 'vc11', P = 'vc-preguntas';
const SUELO = 800;
const AGUA = 430;

/* candado simple */
const Candado: React.FC<{ x: number; y: number; s?: number; op?: number; color?: string; abierto?: number }> = ({ x, y, s = 1, op = 1, color = ROJO_M, abierto = 0 }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -16 -6 V -20 A 16 16 0 0 1 16 -20 V ${-6 - 14 * abierto}`} fill="none" stroke="#64748b" strokeWidth={7} transform={`translate(0 ${-8 * abierto})`} />
    <rect x={-26} y={-8} width={52} height={40} rx={9} fill={color} />
    <circle cx={0} cy={8} r={6} fill="#fff" /><rect x={-2.5} y={8} width={5} height={13} rx={2} fill="#fff" />
  </g>
);
/* base de datos (cilindro) */
const Datos: React.FC<{ x: number; y: number; color: string; op?: number }> = ({ x, y, color, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((k) => <g key={k}>
      <rect x={-46} y={-36 - k * 40} width={92} height={36} fill={color} opacity={0.85 - k * 0.1} />
      <ellipse cx={0} cy={-36 - k * 40} rx={46} ry={12} fill={color} />
      <ellipse cx={0} cy={-36 - k * 40} rx={46} ry={12} fill="#fff" opacity={0.25} />
    </g>)}
    <ellipse cx={0} cy={0} rx={46} ry={12} fill={color} />
  </g>
);
/* etiqueta de cargo colgada al pecho; `cae` de 0 a 1 */
const Cargo: React.FC<{ x: number; y: number; texto: string; cae: number; op: number; w?: number }> = ({ x, y, texto, cae, op, w = 130 }) => op * (1 - cae) < 0.01 ? null : (
  <g opacity={op * (1 - cae)} transform={`translate(${x + 30 * cae} ${y + 90 * cae}) rotate(${28 * cae})`}>
    <rect x={-w / 2} y={-17} width={w} height={34} rx={8} fill="#fff" style={sombra(0.3, 2, 4)} />
    <Txt x={0} y={7} textAnchor="middle" fontSize={18} fill="#374151">{texto}</Txt>
  </g>
);
const Luna: React.FC<{ x: number; y: number; op: number; fondo: string }> = ({ x, y, op, fondo }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}><circle r={24} fill="#fde68a" /><circle cx={11} cy={-7} r={21} fill={fondo} /></g>
);
const Sol: React.FC<{ x: number; y: number; op: number; t: number }> = ({ x, y, op, t }) => (
  <g opacity={op} transform={`translate(${x} ${y}) rotate(${t * 20})`}>
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-3} y={-38} width={6} height={12} rx={3} fill={AMBAR} transform={`rotate(${k * 45})`} />)}
    <circle r={20} fill={AMBAR} />
  </g>
);

/* punto de una curva cuadrática */
const bez = (u: number, a: [number, number], b: [number, number], c2: [number, number]): [number, number] =>
  [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * b[0] + u * u * c2[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * b[1] + u * u * c2[1]];

export const PreguntasVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('rara'), 'Las ganancias no se dicen'], [m('capas'), 'Preguntas en capas'], [m('objetivas'), '1 · De resultados'], [m('actitud'), '2 · De actitud'], [m('conceptual'), 'Miller y Heiman: Conceptual Selling'],
    [m('internas'), '3 · Internas'], [m('coach'), '4 · Para tu coach'], [m('caso'), 'Un caso'], [m('distribuidora'), 'Una distribuidora'], [m('gerente'), 'El usuario: gerente de operaciones'],
    [m('fallan'), 'Preguntas de resultados'], [m('datos'), 'Responde con datos'], [m('pasas'), 'Preguntas de actitud'], [m('aparece'), 'Aparece la ganancia'],
    [m('une'), 'Pregunta interna: el puente'], [m('ganres'), 'La ganancia-resultado'], [m('jefe'), 'El técnico: jefe de TI'], [m('detractor'), '¿Un detractor?'],
    [m('preguntasCoach'), 'Preguntas para tu coach'], [m('datosTI'), 'Teme perder el control'], [m('manos'), 'TI conserva el control'], [m('cargo'), 'Una persona, no un cargo'],
  ];
  const tCaso = m('caso');

  /* ---------- toma 1: iceberg ---------- */
  const revela = sm(t, m('actitud'), m('actitud') + 1.2);
  const capa = t >= m('coach') ? 3 : t >= m('internas') ? 2 : t >= m('actitud') ? 1 : t >= m('objetivas') ? 0 : -1;
  const yCapa = [330, 560, 470, 700];
  const CAPAS: [string, string, string][] = [['objetivas', 'Resultados', AZUL_M], ['actitud', 'Actitud', ROSA], ['internas', 'Internas', NARANJA], ['coach', 'Coach', VERDE]];
  const linterna = sm(t, m('mesa'), m('mesa') + 1);
  const oscuro = isDark ? '#0b1a2e' : '#1e3a5f';

  /* ---------- toma 2: el caso ---------- */
  const XT = 140, XC = 290, XG = 520, XJ = 960;
  const cae = sm(t, m('cargo'), m('cargo') + 1.2);
  const tJefe = m('jefe');
  const mapa = e1(t, m('distribuidora')) * (1 - sm(t, tJefe - 0.2, tJefe + 0.6));
  const panel = e1(t, m('datos')) * (1 - sm(t, tJefe - 0.2, tJefe + 0.6));
  const noche = sm(t, m('noche') - 0.4, m('noche') + 0.6) * (1 - sm(t, m('hora'), m('hora') + 1));
  const bajan = sm(t, m('bajan'), m('bajan') + 1.4);
  const fallas = t >= m('fallan') + 0.6 ? 1 - bajan : 0;
  const capaCaso = t >= m('preguntasCoach') ? 3 : t >= m('une') ? 2 : t >= m('pasas') ? 1 : t >= m('fallan') ? 0 : -1;
  const R0: [number, number] = [330, 370], R1: [number, number] = [470, 150], R2: [number, number] = [690, 330];
  const detr = e1(t, m('detractor')) * (1 - sm(t, m('ganar'), m('ganar') + 0.8));
  const gana = sm(t, m('ganar'), m('ganar') + 0.8);
  const llave = sm(t, m('manos'), m('manos') + 1.4);

  /* burbuja de quien pregunta: tú (o el coach, al final) */
  const preguntas: [string, string, string][] = [
    ['fallan', 'indicador', '«¿Cuántas entregas fallan en una semana normal?»'],
    ['indicador', 'datos', '«¿Con qué indicador dirán que esto funcionó?»'],
    ['sientes', 'preocupa', movil ? '«¿Cómo te sientes con las rutas de hoy?»' : '«¿Cómo te sientes con la forma en que hoy se arman las rutas?»'],
    ['preocupa', 'aparece', '«¿Qué te preocupa de cambiar en temporada alta?»'],
    ['realmente', 'mantiene', '«¿Qué le preocupa realmente al jefe de TI?»'],
    ['mantiene', 'datosTI', '«¿Qué tendría que ver para sentir que mantiene el control?»'],
  ];

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Descubriendo resultados y ganancias">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* toma 1: el iceberg y las capas */}
      <Toma t={t} a={0} b={tCaso} cy={480}>
        {/* el mar */}
        <rect x={60} y={AGUA} width={1080} height={SUELO - AGUA + 10} rx={18} fill={AZUL_M} opacity={isDark ? 0.22 : 0.14} />
        <path d={Array.from({ length: 28 }, (_, k) => `${k === 0 ? 'M' : 'L'} ${60 + k * 40} ${AGUA + 5 * Math.sin(t * 2 + k * 0.8)}`).join(' ')} stroke={AZUL_M} strokeWidth={4} fill="none" opacity={0.6} />
        {/* el iceberg */}
        <path d={`M 470 ${AGUA} L 540 300 L 590 250 L 650 280 L 720 ${AGUA} Z`} fill={isDark ? '#e2e8f0' : '#f8fafc'} style={sombra(0.25, 3, 8)} />
        <path d={`M 590 250 L 650 280 L 720 ${AGUA} L 610 ${AGUA} Z`} fill="#cbd5e1" opacity={0.6} />
        <path d={`M 470 ${AGUA} L 360 560 L 400 720 L 600 780 L 820 700 L 850 540 L 720 ${AGUA} Z`} fill={isDark ? '#94a3b8' : '#cfe0f2'} opacity={0.55} />
        {/* penumbra bajo el agua, que se aclara con las preguntas de actitud */}
        <rect x={60} y={AGUA + 6} width={1080} height={SUELO - AGUA} fill={oscuro} opacity={0.22 * (1 - revela)} />

        {/* lo que nadie dice: salir temprano y el miedo a perder el control */}
        {t >= m('temprano') && <g opacity={e1(t, m('temprano')) * (0.35 + 0.65 * revela)}>
          <Reloj x={470} y={620} r={32} t={t} vel={0.5} aro={AZUL_M} />
          <Txt x={470} y={690} textAnchor="middle" fontSize={20} fill={c.texto}>Salir temprano</Txt>
        </g>}
        {t >= m('teme') && <g opacity={e1(t, m('teme')) * (0.35 + 0.65 * revela)}>
          <Candado x={740} y={612} s={0.95} />
          <Txt x={740} y={690} textAnchor="middle" fontSize={20} fill={c.texto}>{movil ? 'El control' : 'Perder el control'}</Txt>
        </g>}
        {t >= m('rara') && revela < 0.99 && <Txt x={600} y={570} textAnchor="middle" fontSize={44} fill={c.blanco} opacity={e1(t, m('rara')) * (1 - revela)}>?</Txt>}
        {revela > 0.01 && <g opacity={revela} transform={`translate(600 ${560 + 4 * Math.sin(t * 3)}) scale(${1 + 0.07 * Math.sin(t * 6)})`}>
          <circle r={56} fill={ROSA} opacity={0.15} /><Corazon x={0} y={0} s={0.85} />
        </g>}

        {/* capa 1: resultados sobre el agua */}
        {([['objetivas', 'Proceso', 400], ['kpi', 'KPI', 570], ['impacto', 'Impacto', 740]] as [string, string, number][]).map(([a, txt, x], k) => t >= m(a) && (
          <g key={a} opacity={e1(t, m(a))} transform={`translate(${x} ${195 + (1 - e1(t, m(a))) * 12})`}>
            <circle r={36} fill={c.panel} style={sombra(c.sombra, 3, 8)} />
            {k === 0 && <Engranaje x={0} y={0} r={15} t={t} color={AZUL_M} hueco={c.panel} />}
            {k === 1 && [0, 1, 2].map((j) => <rect key={j} x={-18 + j * 13} y={12 - (10 + 8 * j)} width={10} height={10 + 8 * j} rx={2} fill={[AMBAR, NARANJA, VERDE][j]} />)}
            {k === 2 && <path d="M -14 12 L 0 -14 L 14 12 M 0 -14 L 0 16" stroke={VERDE} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            <Txt x={k === 0 ? -48 : k === 2 ? 48 : 0} y={k === 1 ? 62 : 8} textAnchor={k === 0 ? 'end' : k === 2 ? 'start' : 'middle'} fontSize={20} fill={c.texto}>{txt}</Txt>
          </g>
        ))}

        {/* la sonda: tú en la lancha */}
        {t >= m('capas') && <g opacity={e1(t, m('capas'))}>
          <path d={`M 900 ${AGUA - 4} L 1080 ${AGUA - 4} L 1060 ${AGUA + 22} L 920 ${AGUA + 22} Z`} fill={NARANJA} transform={`translate(0 ${3 * Math.sin(t * 2)})`} />
          <Persona id={ID} x={990} y={AGUA - 4 + 3 * Math.sin(t * 2)} s={0.55} cuerpo={NARANJA} />
          {capa >= 0 && capa <= 2 && [0, 1, 2].map((k) => {
            const u = ((t * 0.7 + k / 3) % 1), yT = yCapa[capa], xT = capa === 0 ? 720 : 640;
            return <path key={k} d={`M ${lerp(950, xT, u) - 20} ${lerp(AGUA - 40, yT, u) - 20} q 20 20 0 40`} stroke={CAPAS[capa][2]} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8 * (1 - u)} />;
          })}
        </g>}
        {/* el libro de Miller y Heiman */}
        {t >= m('conceptual') && t < m('internas') + 0.5 && <g opacity={e1(t, m('conceptual')) * (1 - sm(t, m('internas'), m('internas') + 0.5))} transform="translate(990 240)">
          <rect x={-56} y={-70} width={112} height={140} rx={8} fill="#7c2d12" style={sombra(0.3, 4, 10)} />
          <rect x={-56} y={-70} width={12} height={140} rx={5} fill="#5b1f0c" />
          <Txt x={6} y={-8} textAnchor="middle" fontSize={17} fill="#fff">Conceptual</Txt>
          <Txt x={6} y={16} textAnchor="middle" fontSize={17} fill="#fff">Selling</Txt>
        </g>}
        {t >= m('opina') && t < m('internas') && <Letrero x={600} y={760} texto="Qué opina y cómo se siente" fondo={ROSA} id={ID} op={e1(t, m('opina'))} tam={22} />}
        {/* internas: el puente del dato al corazón */}
        {t >= m('internas') && <Burbuja x={1120} y={320} w={movil ? 300 : 260} texto="¿Qué gana esta persona?" u={sm(t, m('gana') - 1, m('gana') + 0.6)} c={c} id={ID} lado="der" marca tam={24} />}
        {t >= m('internas') && <Arco x1={600} y1={250} x2={610} y2={505} u={sm(t, m('internas') + 0.4, m('internas') + 1.8)} color={NARANJA} alto={50} grosor={8} />}
        {/* coach: la linterna */}
        {t >= m('coach') && <g opacity={e1(t, m('coach'))}>
          <path d={`M 290 690 L ${lerp(300, 520, linterna)} ${lerp(690, 640, linterna)} L ${lerp(300, 520, linterna)} ${lerp(690, 790, linterna)} Z`} fill={AMBAR} opacity={0.3} />
          <Persona id={ID} x={250} y={760} s={0.55} cuerpo={VERDE} />
          <rect x={276} y={680} width={20} height={12} rx={3} fill="#475569" />
          {t >= m('mesa') && <Txt x={250} y={796} textAnchor="middle" fontSize={20} fill={c.texto} opacity={e1(t, m('mesa'))}>Lo que nadie dice</Txt>}
        </g>}
        {/* las capas a la izquierda */}
        {t >= m('capas') && <g opacity={e1(t, m('capas'))}>
          <rect x={86} y={250} width={6} height={480} rx={3} fill={c.apagado} />
          {CAPAS.map(([a, txt, col], k) => t >= m(a) && (
            <g key={a} opacity={e1(t, m(a)) * (capa === k ? 1 : 0.55)}>
              <circle cx={89} cy={[300, 470, 580, 700][k]} r={capa === k ? 16 : 12} fill={col} />
              <Txt x={114} y={[300, 470, 580, 700][k] + 8} fontSize={22} fill={c.texto}>{`${k + 1} · ${txt}`}</Txt>
            </g>
          ))}
        </g>}
      </Toma>

      {/* toma 2: el caso de la distribuidora */}
      <Toma t={t} a={tCaso} b={fin + 1} cy={480} zi={1.04}>
        <rect x={60} y={SUELO} width={1080} height={10} rx={5} fill={c.apagado} />
        {/* la noche, detrás del gerente */}
        {noche > 0.01 && <g opacity={noche}>
          <rect x={390} y={440} width={260} height={SUELO - 440} rx={24} fill={oscuro} />
          {[[420, 480], [610, 470], [450, 540], [620, 540]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 4 + k)} />)}
          <Luna x={600} y={500} op={1} fondo={oscuro} />
          <TelefonoFijo x={430} y={SUELO - 6} s={0.36} t={t} suena={ventana(t, m('noche'), m('une'))} />
        </g>}
        {t >= m('hora') && <g opacity={e1(t, m('hora')) * (1 - sm(t, tJefe - 0.2, tJefe + 0.4))}>
          <Sol x={630} y={480} op={1} t={t} />
          <Reloj x={420} y={520} r={30} t={t} vel={0.3} aro={VERDE} />
          <Txt x={420} y={575} textAnchor="middle" fontSize={20} fill={c.texto}>A su hora</Txt>
        </g>}

        {/* el mapa de rutas */}
        {mapa > 0.01 && <g opacity={mapa}>
          <rect x={250} y={150} width={480} height={270} rx={22} fill={c.panel} style={sombra(c.sombra, 4, 12)} />
          <Edificio x={196} y={420} w={110} h={130} color={AZUL_M} />
          <path d={`M ${R0[0]} ${R0[1]} Q ${R1[0]} ${R1[1]} ${R2[0]} ${R2[1]}`} stroke={c.apagado} strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M ${R0[0]} ${R0[1]} Q ${R1[0]} ${R1[1]} ${R2[0]} ${R2[1]}`} stroke="#fff" strokeWidth={3} strokeDasharray="10 12" fill="none" opacity={0.8} />
          {[[530, 220], [640, 300], [700, 330]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><path d="M 0 0 C -14 -16 -14 -32 0 -32 C 14 -32 14 -16 0 0 Z" fill={ROSA} /><circle cy={-21} r={5} fill="#fff" /></g>)}
          {[0, 1, 2].map((k) => {
            const u = (t * 0.07 + k / 3) % 1;
            const [x, y] = bez(u, R0, R1, R2);
            const falla = k !== 1 && fallas > 0.01;
            return <g key={k}>
              <Camion x={x} y={y + 6} s={0.22} color={[AZUL_M, NARANJA, TEAL][k]} giro={t * 400} />
              {falla && <Cruz x={x} y={y - 40} r={13} op={fallas} />}
            </g>;
          })}
          <Txt x={490} y={400} textAnchor="middle" fontSize={20} fill={c.tenue}>Rutas de despacho</Txt>
        </g>}

        {/* panel de datos */}
        {panel > 0.01 && <g opacity={panel}>
          <rect x={770} y={200} width={360} height={230} rx={22} fill={c.panel} style={sombra(c.sombra, 4, 12)} />
          {([['Atrasos', 0.8], ['Reclamos', 0.6], ['Horas extra', 0.7]] as [string, number][]).map(([txt, v], k) => {
            const u = sm(t, m('datos') + 0.3 * k, m('datos') + 0.3 * k + 1) * (t >= m('horas') || k < 2 ? 1 : 0.0001);
            const vv = v * (k === 0 ? 1 - 0.65 * bajan : 1 - 0.4 * bajan) * u;
            return <g key={txt}>
              <Txt x={800} y={256 + k * 62} fontSize={20} fill={c.texto}>{txt}</Txt>
              <rect x={940} y={238 + k * 62} width={160} height={22} rx={11} fill={c.panel2} />
              <rect x={940} y={238 + k * 62} width={160 * vv} height={22} rx={11} fill={bajan > 0.5 ? VERDE : [ROJO_M, AMBAR, NARANJA][k]} />
            </g>;
          })}
        </g>}

        {/* personas */}
        <g opacity={e1(t, tCaso)}>
          <Persona id={ID} x={XT} y={SUELO} s={0.82} cuerpo={NARANJA} />
          <Txt x={XT} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>Tú</Txt>
        </g>
        {t >= m('gerente') && <g opacity={e1(t, m('gerente'))}>
          <Persona id={ID} x={XG} y={SUELO} s={0.86} cuerpo={AZUL_M} ojos={lerp(1, 0.1, noche)} />
          <Txt x={XG} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>Usuario</Txt>
          {t >= m('aparece') && <g transform={`translate(${XG} 728) scale(${(1 + 0.08 * Math.sin(t * 6)) * (1 + 0.3 * cae)})`} opacity={e1(t, m('aparece'))}><circle r={30} fill={ROSA} opacity={0.18} /><Corazon x={0} y={0} s={0.42} /></g>}
          <Cargo x={XG} y={782} texto="Gerente de op." cae={cae} op={e1(t, m('gerente') + 0.3)} w={150} />
        </g>}
        {t >= tJefe && <g opacity={e1(t, tJefe)} transform={`translate(${140 * (1 - sm(t, tJefe, tJefe + 1))} 0)`}>
          {detr > 0.01 && <circle cx={XJ} cy={SUELO - 90} r={105 + 5 * Math.sin(t * 6)} fill={ROJO_M} opacity={0.1 * detr} />}
          <Persona id={ID} x={XJ} y={SUELO} s={0.86} cuerpo={VIOLETA} />
          <Txt x={XJ} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={c.texto}>Técnico</Txt>
          <Cargo x={XJ} y={782} texto="Jefe de TI" cae={cae} op={e1(t, tJefe + 0.3)} />
          {detr > 0.01 && <g opacity={detr} transform={`translate(${XJ + 54} ${SUELO - 170})`}><circle r={22} fill={ROJO_M} stroke={c.panel} strokeWidth={5} /><path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
          {gana > 0.01 && <g opacity={gana} transform={`translate(${XJ} 728) scale(${(1 + 0.08 * Math.sin(t * 6)) * (1 + 0.3 * cae)})`}><circle r={30} fill={VIOLETA} opacity={0.18} /><Corazon x={0} y={0} s={0.42} color={VIOLETA} /></g>}
          <Datos x={1090} y={SUELO - 4} color={llave > 0.5 ? VIOLETA : GRIS} />
          {t >= m('datosTI') && <Candado x={lerp(1090, XJ + 70, llave)} y={lerp(SUELO - 150, SUELO - 90, llave)} s={0.8} color={llave > 0.5 ? VIOLETA : ROJO_M} op={e1(t, m('datosTI'))} />}
        </g>}
        {/* respuestas cortas del jefe de TI */}
        {t >= m('cortas') && t < m('preguntasCoach') && <g>
          <Burbuja x={XJ} y={590} w={180} texto="«Ok.»" u={sm(t, m('cortas'), m('cortas') + 0.6)} c={c} id={ID} lado="der" tam={22} />
          {t >= m('garantias') && <Burbuja x={XJ + 40} y={480} w={300} texto="«¿Y qué garantías?»" u={sm(t, m('garantias'), m('garantias') + 1)} c={c} id={ID} lado="der" tam={22} />}
        </g>}
        {t >= m('detractor') && t < m('preguntasCoach') && <Letrero x={XJ - 20} y={300} texto={movil ? '¿Detractor?' : '¿Un detractor?'} fondo={ROJO_M} id={ID} op={e1(t, m('detractor'))} tam={24} />}
        {/* el coach */}
        {t >= m('preguntasCoach') && <g opacity={e1(t, m('preguntasCoach'))}>
          <Persona id={ID} x={XC} y={SUELO} s={0.74} cuerpo={VERDE} />
          <Txt x={XC} y={SUELO + 36} textAnchor="middle" fontSize={24} fill={VERDE}>Coach</Txt>
          <g transform={`translate(${XC + 46} ${SUELO - 150})`}><circle r={20} fill={VERDE} stroke={c.panel} strokeWidth={4} /><path d="M 0 -12 L 5 0 L 0 12 L -5 0 Z" fill="#fff" /><path d="M 0 -12 L 5 0 L -5 0 Z" fill={ROSA} /></g>
        </g>}
        {t >= m('datosTI') && t < m('cargo') && <Letrero x={760} y={300} texto={movil ? 'Teme perder los datos' : 'Teme perder el control de los datos'} fondo={VIOLETA} id={ID} op={e1(t, m('datosTI')) * (1 - sm(t, m('manos') + 1.6, m('manos') + 2.2))} tam={22} />}
        {t >= m('manos') + 1.6 && t < m('cargo') && <Letrero x={760} y={300} texto={movil ? 'TI administra' : 'TI administra: conserva el control'} fondo={VIOLETA} id={ID} op={e1(t, m('manos') + 1.6)} tam={22} />}
        {t >= m('ganres') && t < tJefe && <Letrero x={1000} y={490} texto="Ganancia-resultado" fondo={`url(#${ID}-marca)`} id={ID} op={e1(t, m('ganres'))} tam={26} />}
        {t >= m('une') && t < tJefe && <Arco x1={800} y1={440} x2={XG + 26} y2={700} u={sm(t, m('une'), m('une') + 1.4)} color={NARANJA} alto={110} grosor={8} op={1 - sm(t, tJefe - 0.4, tJefe)} />}
        {t >= m('cargo') && <Letrero x={600} y={300} texto="Venderle a una persona" fondo={`url(#${ID}-marca)`} id={ID} op={e1(t, m('cargo') + 0.4)} tam={28} />}

        {/* preguntas en curso */}
        {preguntas.map(([a, b, txt], k) => t >= m(a) && t < m(b) && (
          <Burbuja key={a} x={k >= 4 ? XC : XT} y={SUELO - 175} w={movil ? 520 : 470} texto={txt} u={sm(t, m(a), m(a) + 1.4)} c={c} id={ID} lado="izq" marca={k >= 2 && k < 4} tam={22} />
        ))}

        {/* la capa de la pregunta en curso */}
        {capaCaso >= 0 && t < m('cargo') && <g opacity={e1(t, m('fallan'))}>
          {([['Capa 1 · Resultados', AZUL_M], ['Capa 2 · Actitud', ROSA], ['Capa 3 · Interna', NARANJA], ['Capa 4 · Coach', VERDE]] as [string, string][]).map(([txt, col], k) => capaCaso === k && (
            <Letrero key={k} x={940} y={160} texto={txt} fondo={col} id={ID} op={e1(t, [m('fallan'), m('pasas'), m('une'), m('preguntasCoach')][k])} tam={22} />
          ))}
        </g>}
      </Toma>
    </Lienzo>
  );
};
