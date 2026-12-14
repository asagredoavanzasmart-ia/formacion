import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Escudo, Fajo, Flecha, Caldera, Factura, Contrato, Cartel, Cruz, Visto, Suelo, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, ROJO_M, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * La garantía: riesgo compartido.
 * Toma 1: el escudo; la balanza del riesgo pasa de estar toda del lado del cliente a repartirse; devolver dinero no, alinear incentivos sí.
 * Toma 2: la caldera industrial con la barra de disponibilidad y su meta de 98 %; la factura con el descuento por hora bajo la meta.
 * Toma 3: el contrato con las condiciones que cumple el cliente.
 */

const ID = 'co07', P = 'co-garantia';

export const GarantiaCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('seguro'), 'El seguro de vida de tu oferta'], [m('riesgo'), 'Asume parte del riesgo'], [m('devolver'), 'No es solo devolver dinero'], [m('incentivos'), 'Alinear incentivos'],
    [m('calderas'), 'Ejemplo: calderas industriales'], [m('noventa'), 'Meta: 98 % disponible'], [m('descuenta'), 'Descuento por hora bajo la meta'], [m('creible'), 'Condiciones del cliente'],
  ];
  const reparte = sm(t, m('riesgo') + 0.4, m('riesgo') + 2);
  const ang = lerp(16, 0, reparte) + 1.5 * Math.sin(t * 2) * (1 - reparte);
  const disp = 0.9 + 0.09 * Math.sin(t * 0.9) - 0.04 * Math.max(0, Math.sin(t * 0.45));
  const bajo = disp < 0.98;

  const Plato: React.FC<{ lado: number; peso: number; rotulo: string; col: string }> = ({ lado, peso, rotulo, col }) => {
    const a = (ang * Math.PI) / 180, L = 260;
    const px = 600 + lado * L * Math.cos(a), py = 330 + lado * L * Math.sin(a);
    return (
      <g>
        <line x1={px} y1={py} x2={px - 70} y2={py + 130} stroke={c.tenue} strokeWidth={3} /><line x1={px} y1={py} x2={px + 70} y2={py + 130} stroke={c.tenue} strokeWidth={3} />
        <path d={`M ${px - 100} ${py + 130} H ${px + 100} Q ${px + 80} ${py + 170} ${px} ${py + 170} Q ${px - 80} ${py + 170} ${px - 100} ${py + 130} Z`} fill={col} />
        {peso > 0.02 && <g><rect x={px - 55 * peso} y={py + 130 - 70 * peso} width={110 * peso} height={70 * peso} rx={10} fill={ROJO_M} /><Txt f="a" x={px} y={py + 130 - 26 * peso} textAnchor="middle" fontSize={Math.max(14, 26 * peso)} fill="#fff">Riesgo</Txt></g>}
        <Txt f="a" x={px} y={py + 214} textAnchor="middle" fontSize={28} fill={c.texto}>{rotulo}</Txt>
      </g>
    );
  };

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La garantía">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el riesgo se reparte */}
      <Toma t={t} a={0} b={m('calderas')} cy={480}>
        <Escudo x={600} y={210} s={0.9} op={e1(t, m('seguro'))} visto={sm(t, m('seguro') + 0.3, m('seguro') + 1.2)} />
        {t >= m('riesgo') && (
          <g opacity={e1(t, m('riesgo'))}>
            <path d="M 600 330 L 570 640 H 630 Z" fill={c.apagado} />
            <g transform={`rotate(${ang} 600 330)`}><rect x={330} y={322} width={540} height={16} rx={8} fill={GRIS} /></g>
            <circle cx={600} cy={330} r={14} fill={c.texto} />
            <Plato lado={1} peso={lerp(1, 0.7, reparte)} rotulo="Cliente" col={AZUL_M} />
            <Plato lado={-1} peso={lerp(0, 0.7, reparte)} rotulo="Tú" col={NARANJA} />
          </g>
        )}
        {t >= m('devolver') && (
          <g opacity={e1(t, m('devolver')) * (1 - 0.6 * sm(t, m('incentivos'), m('incentivos') + 0.6))}>
            <Fajo x={170} y={780} n={5} w={110} />
            <Cruz x={250} y={700} r={24} op={e1(t, m('devolver') + 0.6)} />
          </g>
        )}
        {t >= m('incentivos') && (
          <g opacity={e1(t, m('incentivos'))}>
            <Flecha x1={880} y1={740} x2={1100} y2={740} u={sm(t, m('incentivos'), m('incentivos') + 0.8)} color={NARANJA} grosor={10} />
            <Flecha x1={880} y1={790} x2={1100} y2={790} u={sm(t, m('incentivos') + 0.3, m('incentivos') + 1.1)} color={AZUL_M} grosor={10} />
            <Txt f="a" x={990} y={700} textAnchor="middle" fontSize={26} fill={c.texto}>Incentivos alineados</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · la caldera y la meta */}
      <Toma t={t} a={m('calderas')} b={m('creible')} cy={480}>
        <Suelo y={712} isDark={isDark} x0={160} x1={700} />
        <Caldera x={420} y={710} s={0.95} t={t} v={disp} op={e1(t, m('calderas'))} />
        {t >= m('noventa') && (
          <g opacity={e1(t, m('noventa'))}>
            <Txt f="a" x={880} y={210} textAnchor="middle" fontSize={26} fill={c.tenue}>Disponibilidad</Txt>
            <rect x={720} y={240} width={320} height={40} rx={20} fill={c.apagado} />
            <rect x={720} y={240} width={320 * disp} height={40} rx={20} fill={bajo ? ROSA : VERDE} />
            <rect x={720 + 320 * 0.98 - 3} y={226} width={6} height={68} rx={3} fill={c.texto} />
            <Txt x={1050} y={346} textAnchor="end" fontSize={56} fill={NARANJA}>98 %</Txt>
            <Txt f="a" x={720} y={340} fontSize={24} fill={c.tenue}>Meta</Txt>
          </g>
        )}
        {t >= m('descuenta') && (
          <g opacity={e1(t, m('descuenta'))}>
            <Factura x={880} y={560} s={1} descuento={sm(t, m('descuenta') + 0.5, m('descuenta') + 1.3)} />
            <Txt f="a" x={880} y={720} textAnchor="middle" fontSize={26} fill={c.texto}>Cada hora bajo la meta</Txt>
            <Txt f="a" x={880} y={756} textAnchor="middle" fontSize={26} fill={VERDE}>se descuenta</Txt>
          </g>
        )}
      </Toma>

      {/* 3 · condiciones para que sea creíble */}
      <Toma t={t} a={m('creible')} b={fin + 1} cy={480}>
        <Contrato x={600} y={330} s={1.15} titulo="Garantía" op={e1(t, m('creible'))} firma={sm(t, m('aprobar') + 0.6, m('aprobar') + 2)} />
        <Txt f="a" x={600} y={510} textAnchor="middle" fontSize={28} fill={c.tenue} opacity={e1(t, m('creible') + 0.5)}>Si el cliente cumple su parte:</Txt>
        {[['acceso', 'Acceso a la planta'], ['aprobar', 'Repuestos aprobados a tiempo']].map(([n, l], k) => (
          <g key={n} opacity={e1(t, m(n))}>
            <Cartel x={620} y={590 + k * 100} w={560} texto={l} color={AZUL_M} c={c} />
            <Visto x={300} y={590 + k * 100} r={26} op={e1(t, m(n) + 0.5)} />
          </g>
        ))}
      </Toma>
    </Lienzo>
  );
};
