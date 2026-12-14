import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Portatil, Sobre, Calendario, Edificio, Cifra, Veces, PilaSobres, Correo, Suelo, Cruz, enArco, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Portada: el correo en frío no está muerto.
 * Toma 1: una vendedora envía un sobre a alguien que no la conoce, de empresa a empresa.
 * Toma 2: Gong y 85 millones de correos; el promedio agenda 3 reuniones y el 10 % superior 23: 8,1 veces.
 * Toma 3: los dos extremos (volumen sin reuniones e investigación eterna) y las seis decisiones medibles.
 */

const ID = 'ce01', P = 'ce-portada';
const DECISIONES = ['Asunto', 'Largo', 'Personalización', 'Oferta', 'Seguimientos', 'Infraestructura'];

export const PortadaCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'No está muerto'], [m('ocho'), 'Ocho veces más reuniones'], [m('mensaje'), 'A quien no te conoce'], [m('gong'), 'Gong · 85 millones de correos'],
    [m('promedio'), '3 reuniones frente a 23'], [m('canal'), 'No es el canal: es cómo se opera'], [m('volumen'), 'Dos extremos'], [m('decisiones'), 'Decisiones medibles'],
  ];
  // El sobre viaja en bucle de la vendedora al prospecto.
  const ciclo = (t * 0.45) % 1;
  const [sx, sy] = enArco(250, 600, 860, 540, 220, sm(ciclo, 0.05, 0.85));
  const promU = sm(t, m('promedio'), m('promedio') + 1.4), topU = sm(t, m('top'), m('top') + 2);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Correo en frío B2B">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el mensaje a alguien que no te conoce */}
      <Toma t={t} a={0} b={m('gong')}>
        <Edificio x={240} y={700} w={150} h={300} color="#64748b" op={e1(t, m('b2b'))} />
        <Edificio x={960} y={700} w={150} h={300} color="#475569" op={e1(t, m('b2b'))} />
        <Suelo y={700} isDark={isDark} x0={100} x1={1100} />
        <Persona id={ID} x={360} y={698} s={1.05} cuerpo={NARANJA} />
        <Portatil x={250} y={700} s={0.7} pantalla="#0b1220" />
        <Persona id={ID} x={860} y={698} s={1.05} cuerpo={AZUL_M} pelo="#5b3a1e" />
        <Sobre x={sx} y={sy} s={0.8} color={ROSA} op={Math.min(1, ciclo * 8, (1 - ciclo) * 6)} rot={lerp(-12, 12, ciclo)} />
        <Txt x={860} y={470} textAnchor="middle" fontSize={64} fill={c.tenue} opacity={e1(t, m('mensaje'))}>?</Txt>
        <Letrero x={860} y={410} texto="No te conoce" id={ID} op={e1(t, m('mensaje'))} />
        <Letrero x={600} y={790} texto="De empresa a empresa" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('b2b'))} />
        <Veces x={600} y={200} texto="8×" u={e1(t, m("ocho"))} tam={56} />
      </Toma>

      {/* 2 · promedio frente al 10 % superior */}
      <Toma t={t} a={m('gong')} b={m('volumen')}>
        <PilaSobres x={600} y={330} n={Math.round(lerp(0, 9, sm(t, m('gong'), m('millones') + 1)))} w={120} color={AZUL_M} />
        <Txt x={600} y={380} textAnchor="middle" fontSize={30} fill={c.texto} opacity={e1(t, m('millones'))}>+85 millones de correos</Txt>
        <Suelo y={720} isDark={isDark} x0={100} x1={1100} />
        <g opacity={e1(t, m('promedio'))}>
          <Persona id={ID} x={250} y={718} s={0.95} cuerpo={GRIS} />
          <Calendario x={420} y={600} s={1} marcados={Math.round(3 * promU)} />
          <Cifra x={420} y={510} valor={3} u={promU} color={c.texto} tam={64} />
          <Txt f="a" x={330} y={780} textAnchor="middle" fontSize={26} fill={c.tenue}>Vendedor promedio</Txt>
        </g>
        <g opacity={e1(t, m('top'))}>
          <Persona id={ID} x={950} y={718} s={0.95} cuerpo={NARANJA} />
          <Calendario x={780} y={600} s={1} marcados={Math.round(14 * topU)} />
          <Cifra x={780} y={510} valor={23} u={topU} color={NARANJA} tam={64} />
          <Txt f="a" x={870} y={780} textAnchor="middle" fontSize={26} fill={c.tenue}>10 % superior</Txt>
        </g>
        <Veces x={600} y={450} texto="8,1×" u={e1(t, m('brecha'))} tam={46} />
        <Letrero x={600} y={830} texto="Mismo canal" id={ID} op={e1(t, m('canal'))} />
      </Toma>

      {/* 3 · los dos extremos y las seis decisiones */}
      <Toma t={t} a={m('volumen')} b={fin + 1}>
        <Suelo y={720} isDark={isDark} x0={60} x1={1140} />
        <g opacity={e1(t, m('volumen')) * (t >= m('decisiones') ? 0.45 : 1)}>
          <PilaSobres x={110} y={712} n={Math.round(lerp(2, 16, sm(t, m('volumen'), m('volumen') + 3)))} w={100} color={GRIS} />
          <Persona id={ID} x={220} y={718} s={0.85} cuerpo={GRIS} />
          <Txt x={250} y={300} textAnchor="middle" fontSize={30} fill={c.texto}>+1.000 por semana</Txt>
          <Txt x={250} y={345} textAnchor="middle" fontSize={30} fill={c.tenue}>0 reuniones</Txt>
        </g>
        <g opacity={e1(t, m('investigan')) * (t >= m('decisiones') ? 0.45 : 1)}>
          <Persona id={ID} x={980} y={718} s={0.85} cuerpo={AZUL_M} pelo="#5b3a1e" />
          <Correo x={900} y={290} w={210} h={240} c={c} lineas={[1, 0.9, 1, 0.8, 1, 0.95, 0.7]} cuerpo={sm(t, m('investigan'), m('investigan') + 3)} />
          <Txt x={960} y={262} textAnchor="middle" fontSize={30} fill={c.tenue}>Nadie responde</Txt>
        </g>
        {t >= m('extremos') && <><Cruz x={170} y={420} r={30} op={e1(t, m('extremos')) * (t >= m('decisiones') ? 0.45 : 1)} /><Cruz x={960} y={195} r={30} op={e1(t, m('extremos')) * (t >= m('decisiones') ? 0.45 : 1)} /></>}
        {DECISIONES.map((d, k) => (
          <Letrero key={d} x={600} y={250 + k * 76} texto={d} id={ID} op={e1(t, m('lista') + k * 0.75)} />
        ))}
      </Toma>
    </Lienzo>
  );
};
