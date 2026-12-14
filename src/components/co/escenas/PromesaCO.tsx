import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Diana, Cartel, Edificio, Calendario, Reloj, Camion, Medidor, Monitor, Visto, Cruz, Suelo, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * La promesa medible.
 * Toma 1: la diana; número y plazo; audaz pero alcanzable.
 * Toma 2: «servicio integral de seguridad» se apaga y se tacha; la bodega con cámara, 90 días, 15 minutos y el guardia que llega.
 * Toma 3: la flota y el medidor de combustible que baja; el tablero del cliente lo comprueba solo.
 */

const ID = 'co04', P = 'co-promesa';

export const PromesaCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('promesa'), 'La promesa'], [m('numero'), 'Con número y plazo'], [m('audaz'), 'Audaz pero alcanzable'], [m('integral'), 'Una promesa vaga…'],
    [m('robos'), '…frente a una medible'], [m('software'), 'En software, igual'], [m('indicador'), 'Un indicador que ya controla'], [m('creerte'), 'Lo comprueba sin creerte'],
  ];
  const corre = sm(t, m('quince'), m('quince') + 2.2);
  const comb = lerp(0.82, 0.5, sm(t, m('combustible'), m('combustible') + 2.5));

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La promesa medible">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la diana */}
      <Toma t={t} a={0} b={m('integral')} cy={480}>
        <Diana x={600} y={400} r={130} u={sm(t, m('promesa') + 0.2, m('promesa') + 1)} op={e1(t, m('promesa'))} />
        <Letrero x={330} y={610} texto="Número" fondo={AZUL_M} id={ID} tam={34} op={e1(t, m('numero'))} />
        <Letrero x={870} y={610} texto="Plazo" fondo={VIOLETA} id={ID} tam={34} op={e1(t, m('numero') + 0.5)} />
        <Letrero x={600} y={740} texto="Audaz pero alcanzable" id={ID} tam={32} op={e1(t, m('audaz'))} />
      </Toma>

      {/* 2 · seguridad: vaga frente a medible */}
      <Toma t={t} a={m('integral')} b={m('software')} cy={480}>
        {ventana(t, m('integral'), m('robos') + 0.3) > 0.01 && (
          <g opacity={ventana(t, m('integral'), m('robos') + 0.3)}>
            <Cartel x={600} y={400} w={620} texto="«Servicio integral de seguridad»" color={GRIS} c={c} tam={32} />
            <Cruz x={930} y={360} r={34} op={e1(t, m('nada'))} />
            <Txt f="a" x={600} y={520} textAnchor="middle" fontSize={30} fill={c.tenue} opacity={e1(t, m('nada'))}>No dice nada</Txt>
          </g>
        )}
        {t >= m('robos') && (
          <g opacity={e1(t, m('robos') + 0.2)}>
            <Suelo y={642} isDark={isDark} x0={380} x1={820} />
            <Edificio x={600} y={640} w={230} h={230} color="#64748b" />
            <g transform="translate(700 400)"><rect x={-8} y={-6} width={16} height={30} fill="#334155" /><rect x={-30} y={-26} width={60} height={30} rx={8} fill="#1f2937" /><circle cx={-14} cy={-11} r={8} fill={ROSA} opacity={0.6 + 0.4 * Math.sin(t * 5)} /></g>
            <Letrero x={600} y={710} texto="0 robos" fondo={VERDE} id={ID} tam={40} />
            <Calendario x={250} y={420} s={0.8} marcados={Math.min(14, Math.floor((t - m('robos')) * 3))} />
            <Txt f="a" x={250} y={540} textAnchor="middle" fontSize={30} fill={c.texto}>90 días</Txt>
          </g>
        )}
        {t >= m('quince') && (
          <g opacity={e1(t, m('quince'))}>
            <Reloj x={960} y={400} r={60} t={t} vel={6} aro={AZUL_M} />
            <Txt f="a" x={960} y={510} textAnchor="middle" fontSize={30} fill={c.texto}>Menos de 15 min</Txt>
            <Persona id={ID} x={lerp(1130, 790, corre)} y={830} s={0.55} cuerpo="#1e3a8a" />
            <Visto x={600} y={330} r={30} op={e1(t, m('quince') + 2.2)} />
          </g>
        )}
      </Toma>

      {/* 3 · software de flota y el indicador del cliente */}
      <Toma t={t} a={m('software')} b={fin + 1} cy={470}>
        {[0, 1, 2].map((k) => <Camion key={k} x={190 + k * 230 + 8 * Math.sin(t * 2 + k)} y={420} s={0.66} color={[AZUL_M, VIOLETA, NARANJA][k]} giro={t * 200} op={e1(t, m('flota') + 0.25 * k)} />)}
        <Letrero x={420} y={490} texto="Gestión de flota" fondo={GRIS} id={ID} tam={26} op={e1(t, m('flota'))} />
        {t >= m('combustible') && (
          <g opacity={e1(t, m('combustible'))}>
            <Medidor x={980} y={420} r={110} v={comb} color={comb > 0.6 ? ROSA : VERDE} c={c} />
            <Txt f="a" x={980} y={480} textAnchor="middle" fontSize={26} fill={c.texto}>Combustible ↓</Txt>
          </g>
        )}
        {t >= m('indicador') && (
          <g opacity={e1(t, m('indicador'))}>
            <Monitor x={560} y={830} w={440} h={190}>
              <Txt f="a" x={24} y={40} fontSize={24} fill="#cbd5e1">Su indicador</Txt>
              <polyline points={Array.from({ length: 12 }, (_, k) => `${30 + k * 34},${70 + k * 8 + 10 * Math.sin(k)}`).join(' ')} fill="none" stroke={VERDE} strokeWidth={6} strokeDasharray={500} strokeDashoffset={500 * (1 - sm(t, m('indicador'), m('indicador') + 1.8))} />
            </Monitor>
          </g>
        )}
        {t >= m('creerte') && <g opacity={e1(t, m('creerte'))}><Visto x={880} y={640} r={36} /><Txt f="a" x={930} y={652} fontSize={28} fill={c.texto}>Lo comprueba</Txt></g>}
      </Toma>
    </Lienzo>
  );
};
