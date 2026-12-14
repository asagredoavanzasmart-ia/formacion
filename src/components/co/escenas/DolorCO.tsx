import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Suelo, Grua, Edificio, Engranaje, Camion, Reloj, Factura, Calendario, Cruz, Visto, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, ROJO_M, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * El dolor real (ejemplo ilustrativo de grúas horquilla).
 * Toma 1: la grúa trabajando y el gerente; lo que la empresa cree vender: «mantención preventiva».
 * Toma 2: la cadena de porqués baja como una escalera: grúa → bodega frenada → camiones tarde → multas.
 * Toma 3: la etiqueta cambia a «despachos a tiempo»; visitas sueltas frente a continuidad.
 */

const ID = 'co03', P = 'co-dolor';

export const DolorCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('duele'), '¿Qué le duele de verdad?'], [m('gruas'), 'Ejemplo: grúas horquilla'], [m('preventiva'), 'Lo que cree vender'], [m('porque'), '¿Por qué? Varias veces'],
    [m('detenida'), 'La cadena del dolor'], [m('multas'), 'Termina en multas'], [m('despachos'), 'Vendes despachos a tiempo'], [m('visitas'), 'Continuidad, no visitas'],
  ];
  // Escalones de la cadena: x, y de la base del dibujo y momento en que aparece.
  const ESC: [number, number, string, string][] = [[190, 360, 'fallen', 'Que no fallen'], [460, 480, 'detenida', 'Bodega frenada'], [730, 600, 'camiones', 'Camiones tarde'], [1000, 720, 'multas', 'Multas']];
  const cambia = sm(t, m('despachos'), m('despachos') + 1);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El dolor real">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la grúa y lo que la empresa cree vender */}
      <Toma t={t} a={0} b={m('porque')} cy={520}>
        <Suelo y={762} isDark={isDark} />
        <Persona id={ID} x={920} y={760} s={0.95} cuerpo={AZUL_M} corbata />
        {t >= m('duele') && <circle cx={920} cy={630} r={60 + 30 * ((t * 0.8) % 1)} fill="none" stroke={ROSA} strokeWidth={6} opacity={0.6 * (1 - ((t * 0.8) % 1)) * e1(t, m('duele'))} />}
        <Grua x={lerp(120, 360, sm(t, m('gruas'), m('gruas') + 2))} y={760} s={1} alza={0.5 + 0.5 * Math.sin(t * 1.3)} op={e1(t, m('gruas'))} />
        <Letrero x={600} y={260} texto="«Mantención preventiva»" fondo={GRIS} id={ID} tam={34} op={e1(t, m('preventiva'))} />
      </Toma>

      {/* 2 · la escalera de porqués */}
      <Toma t={t} a={m('porque')} b={m('despachos')} cy={480}>
        {ESC.map(([x, y, n, r], k) => {
          const op = e1(t, m(n));
          if (op < 0.01) return null;
          return (
            <g key={n} opacity={op}>
              <rect x={x - 120} y={y} width={240} height={22} rx={10} fill={k === 3 ? ROJO_M : c.apagado} />
              {k === 0 && <Grua x={x - 10} y={y} s={0.5} alza={0.3} detenida={t >= m('detenida')} t={t} />}
              {k === 1 && <g><Edificio x={x} y={y} w={150} h={110} color="#64748b" /><Engranaje x={x} y={y - 140} r={30} t={0} color={GRIS} hueco={isDark ? '#242424' : '#ffffff'} /><Cruz x={x + 46} y={y - 160} r={18} /></g>}
              {k === 2 && <g><Camion x={x - 20} y={y} s={0.55} color={AZUL_M} /><Reloj x={x + 80} y={y - 120} r={30} t={t} vel={4} aro={ROJO_M} /></g>}
              {k === 3 && <Factura x={x} y={y - 80} s={0.6} rot={4} />}
              <Txt f="a" x={x} y={y + 58} textAnchor="middle" fontSize={26} fill={k === 3 ? ROJO_M : c.texto}>{r}</Txt>
              {k > 0 && <Txt x={x} y={y - 215} textAnchor="middle" fontSize={32} fill={ROSA}>¿Por qué?</Txt>}
            </g>
          );
        })}
        {t >= m('multas') && <Txt x={1110} y={660} textAnchor="middle" fontSize={56} fill={ROJO_M} opacity={e1(t, m('multas') + 0.4)}>$ −</Txt>}
      </Toma>

      {/* 3 · lo que de verdad vendes */}
      <Toma t={t} a={m('despachos')} b={fin + 1} cy={480}>
        <g opacity={e1(t, m('despachos'))}>
          <Letrero x={600} y={220} texto="Mantención preventiva" fondo={GRIS} id={ID} tam={30} op={1 - cambia} />
          <Letrero x={600} y={220} texto="Despachos a tiempo" fondo={VERDE} id={ID} tam={40} op={cambia} />
          <rect x={120} y={430} width={960} height={14} rx={7} fill={c.apagado} />
          <Camion x={lerp(160, 1000, ((t - m('despachos')) * 0.12) % 1)} y={430} s={0.7} color={VERDE} giro={t * 300} />
          <Reloj x={1050} y={330} r={44} t={t} vel={1} aro={VERDE} />
        </g>
        {t >= m('visitas') && (
          <g opacity={e1(t, m('visitas'))}>
            <Txt f="a" x={130} y={580} fontSize={30} fill={c.tenue}>Visitas</Txt>
            {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={420 + k * 160} cy={570} r={18} fill={GRIS} opacity={e1(t, m('visitas') + 0.15 * k)} />)}
            <Cruz x={1100} y={570} r={24} op={e1(t, m('visitas') + 0.6)} />
            <Txt f="a" x={130} y={700} fontSize={30} fill={c.texto}>Continuidad</Txt>
            <rect x={402} y={684} width={680 * sm(t, m('visitas') + 0.8, m('visitas') + 2.2)} height={16} rx={8} fill={VERDE} />
            <Visto x={1100} y={692} r={24} op={e1(t, m('visitas') + 2.2)} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
