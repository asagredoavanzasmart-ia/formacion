import React from 'react';
import { useEscenaCO, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Libro, Deslizador, Cartel, Clinica, CamaraFrio, Reloj, Escudo, Contrato, Flecha, Cruz, e1, sm, ventana, lerp, tono, sombra, NARANJA, ROSA, AZUL_M, VERDE, VIOLETA, TEAL, AMBAR, GRIS } from './kitCO';
import type { PropsCE } from './kitCO';

/**
 * Propuesta de valor frente a oferta.
 * Toma 1: Kaplan y Norton, la consola de atributos: suben seis deslizadores y al final se gana en pocos.
 * Toma 2: Anderson, Narus y van Rossum: muchos beneficios caen, quedan dos puntos de diferencia medidos.
 * Toma 3: la oferta como trato; dos empresas: soporte para clínicas (rapidez) y frío industrial (confiabilidad).
 * Toma 4: con la propuesta te consideran (lupa); con la oferta te compran (firma).
 */

const ID = 'co02', P = 'co-valor';

const ATR = ['Precio', 'Calidad', 'Rapidez', 'Funcion.', 'Relación', 'Imagen'];
const COL = [AMBAR, VERDE, AZUL_M, VIOLETA, ROSA, TEAL];
const BEN = ['Calidad', 'Precio justo', 'Soporte', 'Experiencia', 'Tecnología', 'Cobertura'];

export const ValorCO: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCO(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('separar'), 'Dos ideas distintas'], [m('kaplan'), 'Kaplan y Norton, 2004'], [m('atributos'), 'Una mezcla de atributos'], [m('pocos'), 'Se gana en pocos'],
    [m('anderson'), 'Anderson, Narus y van Rossum'], [m('puntos'), 'Uno o dos puntos de diferencia'], [m('numeros'), 'Demostrados con números'],
    [m('oferta'), 'La oferta: el trato'], [m('clinicas'), 'Ejemplo: soporte para clínicas'], [m('frio'), 'Ejemplo: frío industrial'],
    [m('consideran'), 'Te consideran… y te compran'],
  ];
  // Cada atributo sube cuando se nombra; «se gana en pocos» deja arriba solo la rapidez.
  const entra = [m('precio'), m('precio') + 0.5, m('precio') + 1, m('precio') + 1.6, m('relacion'), m('imagen')];
  const base = [0.55, 0.62, 0.5, 0.58, 0.6, 0.52];
  const foco = sm(t, m('pocos'), m('pocos') + 1);
  const val = (k: number) => sm(t, entra[k], entra[k] + 0.8) * lerp(base[k], k === 2 ? 0.95 : k === 1 ? 0.7 : 0.22, foco) + 0.02 * Math.sin(t * 2 + k);
  const cae = sm(t, m('enumera') + 0.3, m('enumera') + 1.6);
  const elegidos = [2, 3];

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="Propuesta de valor frente a oferta">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · la consola de atributos */}
      <Toma t={t} a={0} b={m('anderson')} cy={470}>
        {ventana(t, m('separar'), m('kaplan') + 0.6) > 0.01 && (
          <g opacity={ventana(t, m('separar'), m('kaplan') + 0.6)}>
            <Letrero x={360} y={420} texto="Propuesta de valor" fondo={AZUL_M} id={ID} tam={34} />
            <Txt x={600} y={432} textAnchor="middle" fontSize={44} fill={c.tenue}>≠</Txt>
            <Letrero x={820} y={420} texto="Oferta" id={ID} tam={34} />
          </g>
        )}
        <Libro x={170} y={600} s={0.62} color={AZUL_M} titulo="Mapas" autor="Kaplan y Norton" op={e1(t, m('kaplan') + 0.3)} c={c} />
        {t >= m('atributos') && (
          <g opacity={e1(t, m('atributos'))}>
            <rect x={320} y={200} width={820} height={500} rx={26} fill={c.panel} style={sombra(c.sombra, 6, 14)} />
            <Txt f="a" x={730} y={248} textAnchor="middle" fontSize={28} fill={c.tenue}>Atributos por los que te eligen</Txt>
            {ATR.map((a, k) => <Deslizador key={a} x={400 + k * 132} y={610} h={300} v={val(k)} color={COL[k]} rotulo={a} activo={foco < 0.5 || elegidos.includes(k) || k === 1} c={c} />)}
          </g>
        )}
        <Letrero x={730} y={790} texto="Nadie gana en todos" fondo={ROSA} id={ID} tam={28} op={e1(t, m('pocos'))} />
      </Toma>

      {/* 2 · foco en dos puntos de diferencia */}
      <Toma t={t} a={m('anderson')} b={m('oferta')} cy={470}>
        <Libro x={170} y={560} s={0.62} color={ROSA} titulo="HBR" autor="2006" op={e1(t, m('anderson'))} c={c} />
        {BEN.map((b, k) => {
          const sel = elegidos.indexOf(k);
          const u = sel >= 0 ? sm(t, m('puntos'), m('puntos') + 1.2) : 0;
          const x = lerp(470, 820, u), y = lerp(220 + k * 82, 300 + sel * 200, u);
          const op = e1(t, m('anderson') + 0.25 * k) * (sel >= 0 ? 1 : 1 - cae);
          return op < 0.01 ? null : (
            <g key={b} opacity={op} transform={`translate(0 ${sel >= 0 ? 0 : cae * 120})`}>
              <rect x={x - 130} y={y - 30} width={260} height={60} rx={18} fill={sel >= 0 && u > 0.5 ? NARANJA : c.panel2} style={sombra(c.sombra, 3, 6)} />
              <Txt f="a" x={x} y={y + 10} textAnchor="middle" fontSize={28} fill={sel >= 0 && u > 0.5 ? '#fff' : c.texto}>{b}</Txt>
            </g>
          );
        })}
        {t >= m('numeros') && elegidos.map((k, j) => {
          const y = 300 + j * 200, u = sm(t, m('numeros') + 0.3 * j, m('numeros') + 1.2 + 0.3 * j);
          return (
            <g key={k} opacity={e1(t, m('numeros') + 0.3 * j)}>
              <rect x={970} y={y - 22} width={190 * u} height={18} rx={9} fill={VERDE} />
              <rect x={970} y={y + 6} width={95 * u} height={18} rx={9} fill={GRIS} />
              <Txt f="a" x={970} y={y + 62} fontSize={22} fill={c.tenue}>Tú · otros</Txt>
            </g>
          );
        })}
        <Letrero x={600} y={790} texto="Foco y prueba en números" id={ID} tam={28} op={e1(t, m('numeros') + 0.6)} />
      </Toma>

      {/* 3 · dos empresas: propuesta y oferta */}
      <Toma t={t} a={m('oferta')} b={m('consideran')} cy={470}>
        {ventana(t, m('oferta'), m('clinicas') + 0.4) > 0.01 && (
          <g opacity={ventana(t, m('oferta'), m('clinicas') + 0.4)}>
            <Contrato x={600} y={420} s={1.2} firma={sm(t, m('trato'), m('trato') + 1.5)} />
            <Letrero x={600} y={640} texto="El trato concreto que compra hoy" id={ID} tam={30} />
            <Txt f="a" x={600} y={720} textAnchor="middle" fontSize={26} fill={c.tenue}>Resultado · entregables · plazo · garantía · precio</Txt>
          </g>
        )}
        {t >= m('clinicas') && (
          <g opacity={e1(t, m('clinicas') + 0.3)}>
            <Clinica x={300} y={470} s={0.78} />
            {t >= m('rapidez') && <g opacity={e1(t, m('rapidez'))}><Reloj x={455} y={250} r={44} t={t} vel={8} aro={AZUL_M} /></g>}
            <Letrero x={300} y={530} texto="Atributo: rapidez" fondo={AZUL_M} id={ID} tam={26} op={e1(t, m('rapidez'))} />
            <Cartel x={300} y={630} w={500} texto="Propuesta de valor" sub="El soporte más rápido" color={AZUL_M} c={c} op={e1(t, m('propClin'))} />
            <Cartel x={300} y={750} w={500} texto="Oferta" sub="Respuesta en menos de 1 h" color={NARANJA} c={c} op={e1(t, m('ofClin'))} />
          </g>
        )}
        {t >= m('frio') && (
          <g opacity={e1(t, m('frio'))}>
            <CamaraFrio x={900} y={470} s={0.78} t={t} />
            {t >= m('confiab') && <Escudo x={1065} y={250} s={0.6} color={TEAL} visto={sm(t, m('confiab'), m('confiab') + 0.8)} />}
            <Letrero x={900} y={530} texto="Atributo: confiabilidad" fondo={TEAL} id={ID} tam={26} op={e1(t, m('confiab'))} />
            <Cartel x={900} y={630} w={500} texto="Propuesta de valor" sub="El frío más confiable" color={TEAL} c={c} op={e1(t, m('propFrio'))} />
            <Cartel x={900} y={750} w={500} texto="Oferta" sub="Técnico en planta en 4 h" color={NARANJA} c={c} op={e1(t, m('ofFrio'))} />
          </g>
        )}
      </Toma>

      {/* 4 · te consideran, te compran */}
      <Toma t={t} a={m('consideran')} b={fin + 1} cy={470}>
        <g opacity={e1(t, m('consideran'))}>
          <g transform={`translate(${300 + 10 * Math.sin(t * 1.5)} 380)`}>
            <circle r={90} fill={c.panel} style={sombra(c.sombra, 4, 10)} />
            <circle r={90} fill="none" stroke={AZUL_M} strokeWidth={18} />
            <rect x={60} y={60} width={110} height={26} rx={13} fill={AZUL_M} transform="rotate(45 60 60)" />
            <Persona id={ID} x={0} y={60} s={0.38} cuerpo={AZUL_M} corbata />
          </g>
          <Letrero x={300} y={600} texto="Propuesta: te consideran" fondo={AZUL_M} id={ID} tam={28} />
        </g>
        <Flecha x1={460} y1={380} x2={720} y2={380} u={sm(t, m('compran'), m('compran') + 0.8)} color={c.apagado} />
        {t >= m('compran') && (
          <g opacity={e1(t, m('compran'))}>
            <Contrato x={890} y={380} s={1.1} firma={sm(t, m('compran') + 0.4, m('compran') + 2)} />
            <Letrero x={890} y={600} texto="Oferta: te compran" id={ID} tam={28} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
