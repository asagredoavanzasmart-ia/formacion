import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, BarrasDiv, Reloj, Regalo, Veces, Calendario, Escalon, Grua, Hoja, Burbuja, Suelo, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Ofrece, no pidas una reunión.
 * Toma 1: impacto del cierre (Gong): pedir reunión −44 %, preguntar por el problema −29 %, por interés +7 %, hacer una oferta +28 %; 72 puntos.
 * Toma 2: la balanza: la reunión pide tiempo escaso; la oferta entrega algo aunque no compre.
 * Toma 3: SmartReach: oferta específica hasta +50 %; un solo llamado supera a varios por 35–42 %; la primera semana se arregla la oferta.
 * Toma 4: tres escalones bajos de Le Plaisir: video de 15 minutos, responder «sí» y una garantía de 10 dólares.
 * Toma 5: ejemplo de grúas horquilla: el diagnóstico gratis de la flota.
 */

const ID = 'ce11', P = 'ce-cierre';

export const CierreCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('tipos'), 'Cuatro formas de cerrar'], [m('puntos'), '72 puntos de diferencia'], [m('tiempo'), 'Tiempo escaso o algo que recibe'], [m('smart'), 'SmartReach llega a lo mismo'],
    [m('semana'), 'Primero se arregla la oferta'], [m('friccion'), 'Bajar la fricción'], [m('gruas'), 'Ejemplo: grúas horquilla'],
  ];
  const incl = sm(t, m('recibe'), m('recibe') + 1.5);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Ofrece, no pidas una reunión">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · cuatro cierres */}
      <Toma t={t} a={0} b={m('tiempo')}>
        <Txt f="a" x={700} y={160} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('tipos'))}>Impacto en la tasa de respuesta</Txt>
        <BarrasDiv x0={700} y={230} xr={300} escala={6} t={t} c={c} alto={100} filas={[
          { r: 'Pedir reunión', v: -44, a: m('reunion') },
          { r: 'Por el problema', v: -29, a: m('problema') },
          { r: 'Por interés', v: 7, a: m('interes') },
          { r: 'Hacer una oferta', v: 28, a: m('oferta') },
        ]} activa={t >= m('oferta') ? 3 : -1} />
        {t >= m('puntos') && (
          <g opacity={e1(t, m('puntos'))}>
            <path d={`M 436 640 H ${lerp(436, 868, sm(t, m('puntos'), m('puntos') + 1))}`} stroke={NARANJA} strokeWidth={6} strokeLinecap="round" />
            <path d="M 436 624 V 656 M 868 624 V 656" stroke={NARANJA} strokeWidth={6} strokeLinecap="round" />
            <Txt x={652} y={705} textAnchor="middle" fontSize={40} fill={NARANJA} peso={800}>72 puntos</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · la balanza */}
      <Toma t={t} a={m('tiempo')} b={m('smart')}>
        <g transform={`rotate(${lerp(0, 8, incl)} 600 300)`} opacity={e1(t, m('tiempo'))}>
          <rect x={250} y={292} width={700} height={16} rx={8} fill="#64748b" />
          <g transform={`rotate(${lerp(0, -8, incl)} 290 300)`}>
            <path d="M 290 306 L 210 420 M 290 306 L 370 420" stroke="#94a3b8" strokeWidth={3} />
            <rect x={190} y={416} width={200} height={14} rx={7} fill="#94a3b8" />
            <Reloj x={290} y={360} r={44} t={t} vel={3} aro={ROJO_M} />
            <Txt x={290} y={480} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>Reunión</Txt>
            <Txt f="a" x={290} y={516} textAnchor="middle" fontSize={24} fill={c.tenue}>pide tiempo escaso</Txt>
          </g>
          <g transform={`rotate(${lerp(0, -8, incl)} 910 300)`} opacity={e1(t, m('recibe'))}>
            <path d="M 910 306 L 830 420 M 910 306 L 990 420" stroke="#94a3b8" strokeWidth={3} />
            <rect x={810} y={416} width={200} height={14} rx={7} fill="#94a3b8" />
            <Regalo x={910} y={412} s={0.9} color={VERDE} />
            <Txt x={910} y={480} textAnchor="middle" fontSize={28} fill={c.texto} peso={800}>Oferta</Txt>
            <Txt f="a" x={910} y={516} textAnchor="middle" fontSize={24} fill={c.tenue}>recibe algo aunque no compre</Txt>
          </g>
        </g>
        <path d="M 600 300 L 560 600 H 640 Z" fill="#475569" opacity={e1(t, m('tiempo'))} />
        {['Prueba gratuita', 'Informe de su sector', 'Auditoría'].map((s, k) => (
          <Letrero key={s} x={250 + k * 350} y={700} texto={s} id={ID} fondo={VERDE} op={e1(t, m('recibe') + 2 + k * 1.2)} tam={26} />
        ))}
      </Toma>

      {/* 3 · SmartReach */}
      <Toma t={t} a={m('smart')} b={m('friccion')}>
        <Veces x={300} y={280} texto="+50 %" u={e1(t, m('cincuenta'))} tam={60} color={VERDE} />
        <Txt f="a" x={300} y={370} textAnchor="middle" fontSize={26} fill={c.texto} opacity={e1(t, m('cincuenta'))}>oferta única y específica</Txt>
        <Txt f="a" x={300} y={404} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('cincuenta'))}>frente a un pedido vago de tiempo</Txt>
        <g opacity={e1(t, m('unico'))}>
          {['Agenda', 'Descarga', 'Responde'].map((s, k) => <g key={s}><rect x={640} y={200 + k * 62} width={170} height={46} rx={23} fill={GRIS} opacity={0.7} /><Txt f="a" x={725} y={231 + k * 62} textAnchor="middle" fontSize={22} fill="#fff">{s}</Txt></g>)}
          <Txt x={870} y={280} textAnchor="middle" fontSize={40} fill={c.tenue} peso={800}>&lt;</Txt>
          <rect x={920} y={240} width={220} height={74} rx={37} fill={NARANJA} />
          <Txt f="a" x={1030} y={286} textAnchor="middle" fontSize={26} fill="#fff">Un solo llamado</Txt>
          <Txt x={890} y={420} textAnchor="middle" fontSize={34} fill={VERDE} peso={800}>+35–42 %</Txt>
        </g>
        <g opacity={e1(t, m('semana'))}>
          <Calendario x={420} y={620} s={1} marcados={Math.round(7 * sm(t, m('semana'), m('semana') + 2))} />
          <Letrero x={760} y={620} texto="Semana 1: arreglar la oferta" id={ID} />
        </g>
      </Toma>

      {/* 4 · tres escalones bajos */}
      <Toma t={t} a={m('friccion')} b={m('gruas')}>
        <Suelo y={660} isDark={isDark} x0={120} x1={1080} />
        {[
          { n: 'Video de 15 minutos', a: 'video', h: 60 },
          { n: 'Responde «sí»', a: 'clave', h: 150 },
          { n: 'Garantía: 10 dólares', a: 'garantia', h: 240 },
        ].map((s, k) => (
          <g key={s.n} opacity={e1(t, m(s.a))}>
            <Escalon x={170 + k * 300} y={660} w={260} h={s.h} color={[NARANJA, ROSA, VERDE][k]} />
            <Letrero x={300 + k * 300} y={560 - s.h} texto={s.n} id={ID} fondo={c.panel} color={c.texto} tam={24} />
          </g>
        ))}
        <Txt f="a" x={600} y={740} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('dolares'))}>Si el informe de 10 minutos no te sirve, pide 10 dólares por tu tiempo</Txt>
      </Toma>

      {/* 5 · ejemplo de grúas horquilla */}
      <Toma t={t} a={m('gruas')} b={fin + 1}>
        <Suelo y={700} isDark={isDark} x0={100} x1={1100} />
        <Grua x={220} y={698} s={1.2} t={t} alza={0.3 + 0.2 * Math.sin(t)} op={e1(t, m('gruas'))} />
        <Grua x={545} y={698} s={1.2} t={t} detenida op={e1(t, m('gruas') + 0.4)} />
        <Hoja x={900} y={560} w={130} h={170} lineas={6} op={e1(t, m('gruas') + 3)} />
        <Txt f="a" x={900} y={680} textAnchor="middle" fontSize={24} fill={c.texto} opacity={e1(t, m('gruas') + 3)}>Diagnóstico gratis</Txt>
        <Burbuja x={170} y={330} w={900} texto="«Si te sirve, reviso gratis el historial de fallas de tu flota y te digo cuáles te van a detener primero»" u={sm(t, m('gruas'), m('gruas') + 5)} c={c} id={ID} tam={26} marca />
      </Toma>
    </Lienzo>
  );
};
