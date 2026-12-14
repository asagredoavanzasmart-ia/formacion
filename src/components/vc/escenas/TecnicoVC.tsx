import React from 'react';
import { useEscenaVC, Lienzo, Toma, Rotulo, Txt, Persona, Propuesta, Edificio, Burbuja, Brujula, Busto, Visto, Cruz, Hoja, PilaMonedas, e1, sm, lerp, ventana, tono, sombra, useMovil, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, TEAL, AMBAR, GRIS, ROJO_M } from './kitVC';
import { Balanza } from '../../br/escenas/kit2BR';
import type { PropsCE } from './kitVC';

/**
 * El comprador técnico es el portero, literal: una barrera con escáner entre tu propuesta y el comprador económico.
 * Un solo escenario; cambia quién está en la puerta y lo que se ve en el panel superior:
 * · Aversión a la pérdida (Kahneman y Tversky, 1979): la balanza se hunde del lado de la pérdida aunque la ganancia
 *   sea equivalente; su incentivo es no equivocarse y el escudo de su reputación.
 * · Selector de tres perfiles a la izquierda:
 *   1 · Técnico de la operación (casco): engranajes del terreno, lista de viabilidad, cero humo, especificaciones que
 *       superan la exigencia, garantía y la estrella del experto.
 *   2 · Documentación y cumplimiento (carpeta): contrato, costos y normativa auditados y enlazados; la habilitación del
 *       comprador de Gartner (2019): herramientas en vez de persuasión, la carpeta lista para auditar y el escudo.
 *   3 · Asesor externo (maletín): los incentivos que no coinciden del todo (Jensen y Meckling, 1976), sus dos filtros,
 *       validador ante el directorio y las piezas que encajan: complementa, no reemplaza.
 * · Sesgo de statu quo (Samuelson y Zeckhauser, 1988): la balanza sigue del lado de «hoy» aunque el cambio sea mejor;
 *   la etiqueta «sesgo» se tacha ante motivos reales, la credibilidad cae si se insiste, y el coach valida: la barrera
 *   se abre cuando el portero conserva el control.
 */

const ID = 'vc09', P = 'vc-tecnico';
const SUELO = 790;
const XG = 765;
/* panel superior */
const PX = 420, PY = 160, PW = 400, PH = 250;

/* Medidor semicircular; `v` de 0 a 1. */
const Medidor: React.FC<{ x: number; y: number; r: number; v: number; texto: string; c: ReturnType<typeof tono>; invertido?: boolean; op?: number }> = ({ x, y, r, v, texto, c, invertido = false, op = 1 }) => {
  const a = Math.PI * (1 - v);
  const zonas = invertido ? [VERDE, AMBAR, ROJO_M] : [ROJO_M, AMBAR, VERDE];
  return (
    <g opacity={op} transform={`translate(${x} ${y})`}>
      <path d={`M ${-r - 16} 8 A ${r + 16} ${r + 16} 0 0 1 ${r + 16} 8 Z`} fill={c.panel} style={sombra(c.sombra, 3, 10)} />
      {zonas.map((col, k) => {
        const a0 = Math.PI * (1 - k / 3), a1 = Math.PI * (1 - (k + 1) / 3);
        return <path key={k} d={`M ${r * Math.cos(a0)} ${-r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${-r * Math.sin(a1)}`} stroke={col} strokeWidth={12} fill="none" />;
      })}
      <line x1={0} y1={0} x2={(r - 14) * Math.cos(a)} y2={-(r - 14) * Math.sin(a)} stroke={c.texto} strokeWidth={6} strokeLinecap="round" />
      <circle r={8} fill={c.texto} />
      <Txt x={0} y={46} textAnchor="middle" fontSize={22} fill={c.texto}>{texto}</Txt>
    </g>
  );
};

/* Engranaje; `giro` en grados. */
const Rueda: React.FC<{ x: number; y: number; r: number; giro: number; color: string }> = ({ x, y, r, giro, color }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-r * 0.16} y={-r - 10} width={r * 0.32} height={20} rx={4} fill={color} transform={`rotate(${k * 45})`} />)}
    <circle r={r} fill={color} /><circle r={r * 0.38} fill="#fff" opacity={0.85} />
  </g>
);

/* Escudo con estrella o visto. */
const Escudo: React.FC<{ x: number; y: number; s?: number; color: string; op?: number; visto?: boolean }> = ({ x, y, s = 1, color, op = 1, visto = false }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -40 L 34 -26 Q 34 14 0 40 Q -34 14 -34 -26 Z" fill={color} style={sombra(0.2, 2, 6)} />
    {visto
      ? <path d="M -14 0 L -4 11 L 15 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M 0 -18 L 5 -6 L 18 -5 L 8 4 L 11 17 L 0 10 L -11 17 L -8 4 L -18 -5 L -5 -6 Z" fill="#fff" />}
  </g>
);

const Estrella: React.FC<{ x: number; y: number; t: number; op: number }> = ({ x, y, t, op }) => (
  <g opacity={op} transform={`translate(${x} ${y}) rotate(${8 * Math.sin(t * 2)})`}>
    <circle r={34} fill={AMBAR} opacity={0.25} />
    <path d="M 0 -26 L 7 -9 L 25 -8 L 11 4 L 16 22 L 0 12 L -16 22 L -11 4 L -25 -8 L -7 -9 Z" fill={AMBAR} />
  </g>
);

export const TecnicoVC: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaVC(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const w = (a: string, b: string) => ventana(t, m(a), m(b));
  const rot: [number, string][] = [
    [m('portero'), 'El portero'], [m('medible'), 'Evalúa lo medible'], [m('bloqueo'), 'Puede bloquear'],
    [m('kahneman'), 'Kahneman y Tversky'], [m('perdida'), 'La pérdida pesa más'], [m('aversion'), 'Aversión a la pérdida'], [m('equivocarse'), 'No equivocarse'], [m('reputacion'), 'Cuida su reputación'],
    [m('perfiles'), 'Tres perfiles'],
    [m('operacion'), 'El técnico de la operación'], [m('terreno'), 'Que funcione en el terreno'], [m('viabilidad'), 'La viabilidad real'], [m('humo'), 'Cero humo comercial'],
    [m('especificaciones'), 'Especificaciones medibles'], [m('pruebas'), 'Pruebas de rendimiento'], [m('garantias'), 'Garantías de soporte'], [m('reconocido'), 'Su ganancia: ser el experto'],
    [m('documentacion'), 'Documentación y cumplimiento'], [m('auditan'), 'Audita contrato, costos y normativa'], [m('formal'), 'Riesgo formal y trazabilidad'],
    [m('habilitacion'), 'Habilitación del comprador'], [m('herramientas'), 'Darle herramientas'], [m('lista'), 'Lista para auditar'], [m('blindaje'), 'Su ganancia: blindaje'],
    [m('externo'), 'El asesor externo'], [m('agencia'), 'El problema de agencia'], [m('coinciden'), 'Incentivos que no coinciden'], [m('filtros'), 'Sus dos filtros'],
    [m('validador'), 'Intégralo como validador'], [m('directorio'), 'Lúcelo ante el directorio'], [m('complementa'), 'Complementa, no reemplaza'],
    [m('cualquiera'), 'Cualquiera de los tres'], [m('statu'), 'Sesgo de statu quo'], [m('mejor'), 'Aunque el cambio sea mejor'],
    [m('error'), 'Un error frecuente'], [m('racional'), 'Recelo racional'], [m('destruye'), 'Pierdes credibilidad'], [m('regla'), 'La regla de los tres'],
    [m('motivos'), 'Valida sus motivos'], [m('control'), 'Mantienen el control'], [m('valida'), 'Valida con tu coach'],
  ];

  /* quién está en la puerta: 0 genérico, 1 operación, 2 documentación, 3 asesor externo, 4 cualquiera de los tres */
  const tP = [m('portero'), m('operacion'), m('documentacion'), m('externo'), m('cualquiera'), fin + 1];
  const presencia = (j: number) => sm(t, tP[j], tP[j] + 0.7) * (1 - sm(t, tP[j + 1] - 0.5, tP[j + 1]));
  const xPortero = (j: number) => XG + 140 * (1 - presencia(j));
  const perfil = t >= m('cualquiera') ? 3 : t >= m('externo') ? 2 : t >= m('documentacion') ? 1 : t >= m('operacion') ? 0 : -1;

  /* la barrera: abierta al inicio, baja al bloquear, sube cuando el portero conserva el control y el coach valida */
  const cierra = sm(t, m('bloqueo'), m('bloqueo') + 0.5);
  const abre = sm(t, m('valida') + 0.6, m('valida') + 1.4);
  const angBrazo = lerp(-72, 0, cierra) + 72 * -abre;
  const verdeLuz = t < m('medible') || abre > 0.5;
  const xProp = (() => {
    let x = lerp(300, 600, sm(t, m('medible') - 0.6, m('medible') + 0.4));
    x = lerp(x, 450, sm(t, m('bloqueo'), m('bloqueo') + 0.6));
    return lerp(x, 880, sm(t, m('valida') + 1.2, m('valida') + 2.6));
  })();
  const verdeEsc = (t >= m('especificaciones') && t < m('documentacion')) || (t >= m('lista') && t < m('externo'));
  const escanea = ventana(t, m('medible'), m('bloqueo') + 0.3) + w('pruebas', 'reconocido') + w('lista', 'blindaje');

  const panel = (op: number, hijos: React.ReactNode, titulo?: string) => op > 0.01 && (
    <g opacity={op}>
      <rect x={PX} y={PY} width={PW} height={PH} rx={22} fill={c.panel} style={sombra(c.sombra, 4, 12)} />
      {titulo && <Txt x={PX + PW / 2} y={PY + 40} textAnchor="middle" fontSize={22} fill={c.tenue}>{titulo}</Txt>}
      {hijos}
    </g>
  );
  /* fila del panel: visto (o cruz) y texto */
  const fila = (k: number, txt: string, op: number, mal = false, y0 = PY + 92, paso = 62) => op > 0.01 && (
    <g key={txt} opacity={op}>
      {mal ? <Cruz x={PX + 44} y={y0 + k * paso - 8} r={18} /> : <Visto x={PX + 44} y={y0 + k * paso - 8} r={18} />}
      <Txt x={PX + 76} y={y0 + k * paso} fontSize={22} fill={mal ? c.tenue : c.texto}>{txt}</Txt>
    </g>
  );
  const chip = (x: number, y: number, txt: string, op: number, col = c.panel, color = c.texto) => op > 0.01 && (
    <g opacity={op} transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-30} width={300} height={60} rx={30} fill={col} style={sombra(c.sombra, 3, 8)} />
      <Txt x={0} y={8} textAnchor="middle" fontSize={24} fill={color}>{txt}</Txt>
    </g>
  );

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Comprador técnico">
      <Rotulo t={t} lista={rot} id={ID} />

      <Toma t={t} a={0} b={fin + 1} cy={470}>
        <rect x={60} y={SUELO} width={1080} height={10} rx={5} fill={c.apagado} />
        <Edificio x={1050} y={SUELO} w={140} h={300} color={isDark ? '#334155' : '#64748b'} op={e1(t, 0.2)} />
        <Persona id={ID} x={900} y={SUELO} s={0.88} corbata cuerpo={VERDE} />
        <Txt x={900} y={834} textAnchor="middle" fontSize={24} fill={c.texto}>{movil ? 'Económico' : 'Comprador económico'}</Txt>
        <Persona id={ID} x={160} y={SUELO} s={0.88} cuerpo={NARANJA} />
        <Txt x={160} y={834} textAnchor="middle" fontSize={24} fill={c.texto}>Tú</Txt>

        {/* la barrera y el escáner */}
        <g opacity={e1(t, m('portero'))}>
          <rect x={520} y={470} width={30} height={SUELO - 470} rx={8} fill={isDark ? '#64748b' : '#475569'} />
          <rect x={650} y={470} width={30} height={SUELO - 470} rx={8} fill={isDark ? '#64748b' : '#475569'} />
          <rect x={510} y={456} width={180} height={22} rx={10} fill={isDark ? '#94a3b8' : '#334155'} />
          {escanea > 0.01 && <path d={`M 560 478 L 640 478 L ${xProp + 40} 760 L ${xProp - 40} 760 Z`} fill={verdeEsc ? VERDE : AZUL_M} opacity={0.18 * Math.min(1, escanea)} />}
          {escanea > 0.01 && <rect x={xProp - 44} y={lerp(690, 770, (Math.sin(t * 5) + 1) / 2)} width={88} height={4} rx={2} fill={verdeEsc ? VERDE : AZUL_M} opacity={Math.min(1, escanea)} />}
          <g transform={`translate(535 610) rotate(${angBrazo})`}>
            <rect x={0} y={-10} width={142} height={20} rx={10} fill="#fff" style={sombra(0.2, 2, 4)} />
            {[0, 1, 2].map((k) => <rect key={k} x={18 + k * 44} y={-10} width={24} height={20} fill={ROJO_M} />)}
          </g>
          <circle cx={600} cy={440} r={16} fill={verdeLuz ? VERDE : ROJO_M} />
          <circle cx={600} cy={440} r={26 + 4 * Math.sin(t * 6)} fill={verdeLuz ? VERDE : ROJO_M} opacity={t >= m('defensiva') && t < m('motivos') ? 0.35 : 0.2} />
        </g>

        <Propuesta x={xProp} y={740} s={0.8} op={e1(t, 0.3)} />
        {/* cero humo comercial */}
        {t >= m('humo') && t < m('especificaciones') + 0.6 && (
          <g opacity={ventana(t, m('humo'), m('especificaciones') + 0.6)}>
            {[[-30, 0, 26], [0, -14, 32], [30, 0, 26]].map(([dx, dy, r], k) => <circle key={k} cx={xProp + dx} cy={655 + dy - 6 * Math.sin(t * 2 + k)} r={r} fill={GRIS} opacity={0.55} />)}
            <Cruz x={xProp} y={650} r={22} op={sm(t, m('humo') + 0.4, m('humo') + 0.9)} />
          </g>
        )}

        {/* selector de perfiles */}
        {t >= m('perfiles') && (['Operación', 'Documentación', 'Asesor externo'] as const).map((n, k) => {
          const on = perfil === k || perfil === 3;
          const y = 200 + k * 78;
          return (
            <g key={n} opacity={e1(t, m('perfiles') + 0.3 * k) * (on ? 1 : perfil >= 0 ? 0.45 : 0.8)} transform={`translate(${130} ${y}) scale(${on ? 1.08 : 1})`}>
              {on && <circle r={38} fill={NARANJA} opacity={0.18} />}
              <circle r={30} fill={[AMBAR, AZUL_M, TEAL][k]} style={sombra(c.sombra, 2, 6)} />
              <Busto x={0} y={6} s={0.7} color="#fff" />
              <Txt x={46} y={9} fontSize={22} fill={on ? NARANJA : c.texto}>{movil ? ['Operación', 'Document.', 'Externo'][k] : n}</Txt>
            </g>
          );
        })}

        {/* el portero de turno */}
        {[0, 1, 2, 3, 4].map((j) => {
          const p = presencia(j);
          if (p < 0.01) return null;
          const x = xPortero(j);
          const cruzado = j === 4 && t < m('motivos');
          return (
            <g key={j} opacity={p}>
              {j === 3 && t >= m('directorio') && <path d={`M ${XG - 30} 120 L ${XG + 30} 120 L ${XG + 120} ${SUELO} L ${XG - 120} ${SUELO} Z`} fill={AMBAR} opacity={0.14 * w('directorio', 'cualquiera')} />}
              <Persona id={ID} x={x} y={SUELO} s={0.9} corbata={j === 2 || j === 3} cuerpo={[GRIS, AMBAR, AZUL_M, TEAL, VIOLETA][j]} />
              {j === 1 && <>
                <path d={`M ${x - 32} ${SUELO - 140} Q ${x - 32} ${SUELO - 182} ${x} ${SUELO - 182} Q ${x + 32} ${SUELO - 182} ${x + 32} ${SUELO - 140} Z`} fill="#facc15" />
                <rect x={x - 40} y={SUELO - 144} width={80} height={10} rx={5} fill="#eab308" />
              </>}
              {j === 2 && <Hoja x={x + 52} y={SUELO - 60} w={40} h={52} lineas={3} color={isDark ? '#cbd5e1' : '#94a3b8'} />}
              {j === 3 && <>
                <rect x={x + 36} y={SUELO - 70} width={46} height={36} rx={6} fill="#78350f" />
                <rect x={x + 50} y={SUELO - 78} width={18} height={10} rx={3} fill="none" stroke="#78350f" strokeWidth={4} />
              </>}
              {cruzado && <g><rect x={x - 46} y={SUELO - 92} width={92} height={22} rx={11} fill={VIOLETA} /><rect x={x - 46} y={SUELO - 92} width={92} height={22} rx={11} fill="#000" opacity={0.15} /></g>}
            </g>
          );
        })}

        {/* · aversión a la pérdida */}
        {t >= m('kahneman') && t < m('perfiles') && (() => {
          const op = w('kahneman', 'perfiles');
          const inc = 16 * sm(t, m('perdida'), m('perdida') + 1) + 1.5 * Math.sin(t * 2) * sm(t, m('perdida'), m('perdida') + 1);
          return (
            <g opacity={op}>
              <Txt x={800} y={150} textAnchor="middle" fontSize={24} fill={c.tenue}>{t >= m('econometrica') ? 'Kahneman y Tversky · 1979' : 'Kahneman y Tversky'}</Txt>
              <Balanza x={800} y={440} inc={inc} c={c} brazo={170} alto={210}
                izq={t >= m('ganancia') ? <g opacity={e1(t, m('ganancia'))}><circle cx={0} cy={-26} r={26} fill={VERDE} /><Txt x={0} y={-16} textAnchor="middle" fontSize={30} fill="#fff">+</Txt></g> : null}
                der={t >= m('perdida') ? <g opacity={e1(t, m('perdida'))}><circle cx={0} cy={-26} r={26} fill={ROJO_M} /><Txt x={0} y={-16} textAnchor="middle" fontSize={30} fill="#fff">−</Txt></g> : null} />
              {t >= m('perdida') && <Txt x={1052} y={340} textAnchor="start" fontSize={22} fill={ROJO_M} opacity={e1(t, m('perdida'))}>Pérdida</Txt>}
              {t >= m('ganancia') && <Txt x={548} y={268} textAnchor="end" fontSize={22} fill={VERDE} opacity={e1(t, m('ganancia'))}>Ganancia</Txt>}
            </g>
          );
        })()}
        {t >= m('aversion') && t < m('perfiles') && (
          <g opacity={w('aversion', 'perfiles')}>
            {chip(300, 250, movil ? 'Aversión' : 'Aversión a la pérdida', 1, ROJO_M, '#fff')}
            {t >= m('ganarMas') && <g opacity={e1(t, m('ganarMas'))}>{chip(300, 340, 'Ganar más', 1)}<Cruz x={430} y={340} r={18} /></g>}
            {t >= m('equivocarse') && <g opacity={e1(t, m('equivocarse'))}>{chip(300, 430, movil ? 'No fallar' : 'No equivocarse', 1, VERDE, '#fff')}</g>}
          </g>
        )}
        {t >= m('reputacion') && t < m('perfiles') && <Escudo x={XG} y={560} color={AZUL_M} op={w('reputacion', 'perfiles')} />}

        {/* 1 · técnico de la operación */}
        {t >= m('terreno') && t < m('viabilidad') + 0.5 && (
          <g opacity={ventana(t, m('terreno'), m('viabilidad') + 0.5)}>
            <Rueda x={600} y={290} r={50} giro={t * 60} color={AMBAR} />
            <Rueda x={680} y={350} r={34} giro={-t * 88 + 20} color={GRIS} />
          </g>
        )}
        {t >= m('viabilidad') && t < m('especificaciones') && panel(w('viabilidad', 'especificaciones'), <>
          {fila(0, movil ? 'Compatible' : 'Compatibilidad', e1(t, m('compatibilidad')))}
          {fila(1, movil ? 'Confiable' : 'Confiabilidad', e1(t, m('confiabilidad')))}
          {fila(2, movil ? 'Soporte' : 'Soporte postventa', e1(t, m('confiabilidad') + 1.4))}
        </>, 'Viabilidad real')}
        {t >= m('especificaciones') && t < m('reconocido') && panel(w('especificaciones', 'reconocido'), <>
          {[0, 1, 2].map((k) => {
            const meta = 0.62, v = lerp(0.3, [0.85, 0.78, 0.92][k], sm(t, m('especificaciones') + 0.3 * k, m('especificaciones') + 1 + 0.3 * k)) * (t >= m('pruebas') ? 1 : 0.7);
            return <rect key={k} x={PX + 90 + k * 90} y={PY + 220 - 150 * v} width={56} height={150 * v} rx={8} fill={t >= m('pruebas') && v > meta ? VERDE : AZUL_M} />;
          })}
          <line x1={PX + 50} y1={PY + 220 - 150 * 0.62} x2={PX + PW - 50} y2={PY + 220 - 150 * 0.62} stroke={ROJO_M} strokeWidth={4} strokeDasharray="10 8" />
        </>, t >= m('pruebas') ? 'Pruebas de rendimiento' : 'Especificaciones')}
        {t >= m('garantias') && t < m('reconocido') && <Escudo x={960} y={300} s={1.2} color={VERDE} visto op={w('garantias', 'reconocido')} />}
        {t >= m('reconocido') && t < m('documentacion') && <Estrella x={XG} y={SUELO - 230} t={t} op={w('reconocido', 'documentacion')} />}
        {t >= m('emergencias') && t < m('documentacion') && (() => {
          const apaga = sm(t, m('emergencias') + 0.6, m('emergencias') + 1.2);
          return (
            <g opacity={w('emergencias', 'documentacion')} transform="translate(960 330)">
              <rect x={-40} y={10} width={80} height={18} rx={6} fill={GRIS} />
              <path d="M -30 10 L -30 -20 Q -30 -50 0 -50 Q 30 -50 30 -20 L 30 10 Z" fill={apaga > 0.5 ? GRIS : ROJO_M} opacity={apaga > 0.5 ? 0.6 : 0.7 + 0.3 * Math.sin(t * 12)} />
              <Cruz x={0} y={-60} r={18} op={apaga} />
            </g>
          );
        })()}

        {/* 2 · documentación y cumplimiento */}
        {t >= m('auditan') && t < m('habilitacion') && panel(w('auditan', 'habilitacion'), <>
          {['Contrato', 'Costos', 'Normativa'].map((s, k) => (
            <g key={s} opacity={e1(t, m('auditan') + 0.5 * k)}>
              <Hoja x={PX + 80 + k * 120} y={PY + 120} w={64} h={84} lineas={4} color={isDark ? '#cbd5e1' : '#94a3b8'} />
              <Txt x={PX + 80 + k * 120} y={PY + 200} textAnchor="middle" fontSize={20} fill={c.texto}>{s}</Txt>
              {t >= m('formal') + 0.6 * k + 0.8 && <Visto x={PX + 108 + k * 120} y={PY + 80} r={14} op={e1(t, m('formal') + 0.6 * k + 0.8)} />}
            </g>
          ))}
          {t >= m('trazabilidad') && <path d={`M ${PX + 80} ${PY + 228} H ${PX + 320}`} stroke={AZUL_M} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-t * 30} opacity={e1(t, m('trazabilidad'))} />}
          {t >= m('formal') && t < m('trazabilidad') + 1 && (() => {
            const u = ((t - m('formal')) / 2.4) % 1;
            return <g transform={`translate(${PX + 80 + 240 * u} ${PY + 112})`}><circle r={30} fill="none" stroke={c.texto} strokeWidth={6} /><rect x={20} y={20} width={10} height={30} rx={5} fill={c.texto} transform="rotate(-45 20 20)" /></g>;
          })()}
        </>, movil ? undefined : 'Contrato, costos y normativa')}
        {t >= m('habilitacion') && t < m('lista') && panel(w('habilitacion', 'lista'), <>
          {fila(0, movil ? 'Persuadir' : 'Solo persuadir', e1(t, m('persuadir')), true)}
          {fila(1, movil ? 'Herramientas' : 'Darle herramientas', e1(t, m('herramientas')))}
          {t >= m('atascarse') && (() => {
            const u = sm(t, m('atascarse'), m('atascarse') + 2.4);
            return (
              <g opacity={e1(t, m('atascarse'))}>
                <path d={`M ${PX + 50} ${PY + 222} H ${PX + PW - 50}`} stroke={c.apagado} strokeWidth={6} strokeLinecap="round" />
                {[0, 1, 2, 3].map((k) => <circle key={k} cx={PX + 50 + k * 100} cy={PY + 222} r={9} fill={u * 3 >= k ? VERDE : c.apagado} />)}
                <circle cx={PX + 50 + 300 * u} cy={PY + 222} r={14} fill={NARANJA} />
              </g>
            );
          })()}
        </>, t >= m('gartner') ? (t >= m('recorrido') ? 'Gartner · 2019' : 'Gartner') : 'Habilitación del comprador')}
        {t >= m('lista') && t < m('externo') && (() => {
          const u = sm(t, m('lista'), m('lista') + 1.2);
          const x = lerp(220, XG - 60, u), y = lerp(660, 700, u) - 90 * Math.sin(Math.PI * u);
          return (
            <g opacity={w('lista', 'externo')}>
              {panel(1, <>
                {fila(0, movil ? 'Cumplimiento' : 'Matriz de cumplimiento', e1(t, m('matrices')), false, PY + 62, 52)}
                {fila(1, movil ? 'Contratos' : 'Contratos claros', e1(t, m('contratos')), false, PY + 62, 52)}
                {fila(2, movil ? 'Certificados' : 'Certificaciones', e1(t, m('certificaciones')), false, PY + 62, 52)}
                {fila(3, movil ? 'Supuestos' : 'Supuestos financieros', e1(t, m('certificaciones') + 1.2), false, PY + 62, 52)}
              </>)}
              <g transform={`translate(${x} ${y})`}>
                <path d="M -34 -22 L -10 -22 L -4 -30 L 34 -30 L 34 24 L -34 24 Z" fill={AMBAR} style={sombra(0.2, 2, 5)} />
                <rect x={-34} y={-18} width={68} height={42} rx={4} fill="#fbbf24" />
              </g>
            </g>
          );
        })()}
        {t >= m('blindaje') && t < m('externo') && <Escudo x={XG} y={560} color={AZUL_M} visto op={w('blindaje', 'externo')} />}

        {/* 3 · asesor externo */}
        {t >= m('agencia') && t < m('filtros') && panel(w('agencia', 'filtros'), (() => {
          const sep = lerp(0, 120, sm(t, m('coinciden'), m('coinciden') + 1.2));
          return <>
            <circle cx={PX + PW / 2 - 10 - sep / 2} cy={PY + 150} r={72} fill={VERDE} opacity={0.35} />
            <circle cx={PX + PW / 2 + 10 + sep / 2} cy={PY + 150} r={72} fill={TEAL} opacity={0.35} />
            <Txt x={PX + PW / 2 - 40 - sep / 2} y={PY + 158} textAnchor="middle" fontSize={20} fill={c.texto}>Cliente</Txt>
            <Txt x={PX + PW / 2 + 40 + sep / 2} y={PY + 158} textAnchor="middle" fontSize={20} fill={c.texto}>Asesor</Txt>
          </>;
        })(), t >= m('journal') ? 'Jensen y Meckling · 1976' : t >= m('jensen') ? 'Jensen y Meckling' : 'El problema de agencia')}
        {t >= m('filtros') && t < m('validador') && panel(w('filtros', 'validador'), <>
          {fila(0, movil ? 'Sólida' : 'Que sea sólida', e1(t, m('solida')))}
          {fila(1, movil ? 'Sus honorarios' : 'Sin amenazar honorarios', e1(t, m('honorarios')))}
          {t >= m('honorarios') && <g opacity={e1(t, m('honorarios'))}><PilaMonedas x={PX + PW / 2} y={PY + 236} n={4} w={60} /></g>}
        </>, 'Dos filtros')}
        {t >= m('validador') && t < m('cualquiera') && <Escudo x={XG} y={560} color={TEAL} visto op={w('validador', 'cualquiera')} />}
        {t >= m('complementa') && t < m('cualquiera') && panel(w('complementa', 'cualquiera'), (() => {
          const u = sm(t, m('complementa'), m('complementa') + 1.2);
          const pieza = (x: number, col: string, txt: string, der: boolean) => (
            <g transform={`translate(${x} ${PY + 140})`}>
              <path d={der ? 'M -80 -50 H 0 V -16 A 16 16 0 0 1 0 16 V 50 H -80 Z' : 'M 0 -50 H 80 V 50 H 0 V 16 A 16 16 0 0 1 0 -16 Z'} fill={col} />
              <Txt x={der ? -40 : 44} y={8} textAnchor="middle" fontSize={20} fill="#fff">{txt}</Txt>
            </g>
          );
          return <>{pieza(PX + PW / 2 - 40 * (1 - u), NARANJA, 'Tú', true)}{pieza(PX + PW / 2 + 16 + 40 * (1 - u), TEAL, 'Su rol', false)}</>;
        })(), 'Complementa, no reemplaza')}

        {/* · sesgo de statu quo */}
        {t >= m('defensiva') && t < m('statu') + 0.5 && (
          <g opacity={ventana(t, m('defensiva'), m('statu') + 0.5)} transform={`translate(${XG + 40} ${SUELO - 290})`}>
            <circle cx={-22} cy={82} r={7} fill={c.panel} style={sombra(c.sombra, 2, 4)} /><circle cx={-12} cy={62} r={11} fill={c.panel} style={sombra(c.sombra, 2, 4)} />
            <ellipse cx={0} cy={0} rx={62} ry={46} fill={c.panel} style={sombra(c.sombra, 3, 10)} />
            <g transform={`scale(${1 + 0.06 * Math.sin(t * 8)})`}><path d="M 0 -30 L 30 22 L -30 22 Z" fill={ROJO_M} /><rect x={-3} y={-12} width={6} height={20} rx={3} fill="#fff" /><circle cx={0} cy={14} r={3.5} fill="#fff" /></g>
          </g>
        )}
        {t >= m('samuelson') && t < m('error') && panel(w('samuelson', 'error'), (() => {
          const crece = sm(t, m('mejor'), m('mejor') + 1);
          return (
            <g>
              <Balanza x={PX + PW / 2} y={PY + PH - 14} inc={-10 + 1.5 * Math.sin(t * 2)} c={c} brazo={120} alto={150}
                izq={t >= m('actual') ? <g opacity={e1(t, m('actual'))}><rect x={-26} y={-40} width={52} height={40} rx={6} fill={GRIS} /><Txt x={0} y={-12} textAnchor="middle" fontSize={18} fill="#fff">Hoy</Txt></g> : null}
                der={t >= m('actual') ? <g opacity={e1(t, m('actual'))}><rect x={-26 - 12 * crece} y={-40 - 14 * crece} width={52 + 24 * crece} height={40 + 14 * crece} rx={6} fill={crece > 0.5 ? VERDE : AZUL_M} /><Txt x={0} y={-14 - 6 * crece} textAnchor="middle" fontSize={18} fill="#fff">Cambio</Txt></g> : null} />
            </g>
          );
        })(), t >= m('statu') ? 'Samuelson y Zeckhauser · 1988' : 'Samuelson y Zeckhauser')}
        {t >= m('etiquetar') && t < m('regla') && (() => {
          const u = sm(t, m('etiquetar'), m('etiquetar') + 1);
          const x = lerp(220, XG, u), y = lerp(640, SUELO - 50, u) - 80 * Math.sin(Math.PI * u);
          return (
            <g opacity={w('etiquetar', 'regla')} transform={`translate(${x} ${y}) rotate(${-12 * (1 - u) + 6})`}>
              <rect x={-52} y={-18} width={104} height={36} rx={8} fill={AMBAR} style={sombra(0.2, 2, 4)} />
              <circle cx={-38} cy={0} r={5} fill={c.panel} />
              <Txt x={8} y={8} textAnchor="middle" fontSize={20} fill="#fff">Sesgo</Txt>
              {t >= m('racional') && <Cruz x={0} y={0} r={22} op={e1(t, m('racional'))} />}
            </g>
          );
        })()}
        {t >= m('racional') && t < m('regla') && panel(w('racional', 'regla'), <>
          {fila(0, movil ? 'Fallas previas' : 'Implementaciones fallidas', e1(t, m('fallidas')))}
          {fila(1, movil ? 'Restricciones' : 'Restricciones internas', e1(t, m('restricciones')))}
        </>, movil ? 'Recelo racional' : 'Motivos reales')}
        {t >= m('legitima') && t < m('regla') && <Medidor x={960} y={330} r={58} v={lerp(0.85, 0.1, sm(t, m('destruye'), m('destruye') + 1.2))} texto="Credibilidad" c={c} op={w('legitima', 'regla')} />}
        {t >= m('motivos') && (
          <g opacity={e1(t, m('motivos'))}>
            <Persona id={ID} x={400} y={SUELO} s={0.78} cuerpo={TEAL} />
            <Txt x={400} y={834} textAnchor="middle" fontSize={24} fill={c.texto}>Coach</Txt>
            <Brujula x={400} y={540} r={36} ang={lerp(-60, 10, sm(t, m('motivos'), m('motivos') + 1))} id={ID} />
          </g>
        )}
        {t >= m('control') && (() => {
          const x = XG;
          const brillo = 0.5 + 0.5 * Math.sin(t * 5);
          return (
            <g opacity={e1(t, m('control'))}>
              <path d={`M 680 700 Q 740 760 ${x + 72} ${SUELO - 8}`} stroke={GRIS} strokeWidth={4} strokeDasharray="6 6" fill="none" />
              <rect x={x + 56} y={SUELO - 24} width={40} height={24} rx={6} fill={GRIS} />
              <line x1={x + 76} y1={SUELO - 20} x2={x + 62} y2={SUELO - 120} stroke={isDark ? '#cbd5e1' : '#334155'} strokeWidth={8} strokeLinecap="round" />
              <circle cx={x + 62} cy={SUELO - 124} r={14} fill={VERDE} />
              <circle cx={x + 62} cy={SUELO - 124} r={24 + 6 * brillo} fill={VERDE} opacity={0.2} />
            </g>
          );
        })()}
        {t >= m('valida') && <Visto x={600} y={390} r={24} op={e1(t, m('valida') + 0.6)} />}
      </Toma>
    </Lienzo>
  );
};
