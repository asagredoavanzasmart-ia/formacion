import React from 'react';
import { useMovil, useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Semaforo, Cartel, Persona, Sobre, Veces, Suelo, enArco, e1, sm, lerp, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * Síntesis: el semáforo del correo en frío.
 * Toma 1: el semáforo enciende rojo (lo que hunde la estrategia), amarillo (la ejecución del mensaje) y verde (lo que predice resultados);
 *         la apertura queda sin color.
 * Toma 2: dos vendedores en el mismo mercado: uno opera un sistema y consigue 8,1 veces más reuniones.
 */

const ID = 'ce16', P = 'ce-semaforo';
type Fila = { t: string; s: string; a: string; d?: number };
const ROJO: Fila[] = [
  { t: 'Dominio sin SPF, DKIM, DMARC', s: '2,7 veces menos llegada', a: 'dominio' },
  { t: 'Lista vieja', s: 'Rebote de 2 % a más de 5 %', a: 'lista' },
  { t: 'Asunto largo, vacío o «IA»', s: 'Hasta −18 % de apertura', a: 'asunto' },
  { t: 'Palabras de venta', s: 'Hasta −57 % de respuesta', a: 'palabras' },
  { t: 'Pedir una reunión', s: '−44 % de respuesta', a: 'cierre' },
];
const AMARILLO: Fila[] = [
  { t: 'Menos de cien palabras', s: 'Sin desplazarse en el teléfono', a: 'cien' },
  { t: 'Tres o cuatro oraciones', s: 'La zona de mayor respuesta', a: 'cien', d: 1.5 },
  { t: 'Personalización por actividad', s: '24 % de respuesta', a: 'actividad' },
  { t: 'Lenguaje en «tú»', s: 'Los mejores lo usan 29 % más', a: 'tu' },
];
const VERDES: Fila[] = [
  { t: 'Respuesta positiva', s: 'Una de cada cinco respuestas', a: 'positiva' },
  { t: 'Respuesta a reunión', s: '29,6 % en los mejores', a: 'conversion' },
  { t: 'Reuniones por mil', s: 'De 8 a 21 con multicanal', a: 'reuniones' },
];

export const SemaforoCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const movil = useMovil();
  const rot: [number, string][] = [
    [m('semaforo'), 'Un semáforo de indicadores'], [m('rojo'), 'Rojo: lo que la hunde'], [m('amarillo'), 'Amarillo: la ejecución'], [m('verde'), 'Verde: lo que predice'],
    [m('apertura'), 'La apertura no tiene color'], [m('sistema'), 'Un problema de sistema'], [m('ocho'), '8,1 veces más reuniones'],
  ];
  const fase = t >= m('apertura') ? 3 : t >= m('verde') ? 2 : t >= m('amarillo') ? 1 : t >= m('rojo') ? 0 : -1;
  const lista = fase === 0 ? ROJO : fase === 1 ? AMARILLO : fase === 2 ? VERDES : [];
  const color = [ROJO_M, '#f5b83d', VERDE][fase] ?? GRIS;
  const inicio = [m('rojo'), m('amarillo'), m('verde')][fase] ?? 0;
  const luz = (k: number) => (fase === k ? sm(t, inicio, inicio + 0.5) : fase === 3 ? 0.1 : 0);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El semáforo del correo en frío">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · el semáforo */}
      <Toma t={t} a={0} b={m('sistema')}>
        <Semaforo x={210} y={420} s={0.95} luces={[luz(0), luz(1), luz(2)]} t={t} op={e1(t, m('semaforo'))} />
        {lista.map((f, k) => (
          <Cartel key={f.t} x={775} y={230 + k * 108} w={680} texto={f.t} sub={movil ? undefined : f.s} color={color} c={c} op={e1(t, Math.max(inicio + 0.3, m(f.a) + (f.d ?? 0)))} />
        ))}
        {fase === 3 && (
          <g opacity={e1(t, m('apertura'))}>
            <Cartel x={775} y={420} w={680} texto={movil ? "Apertura: engaña" : "Apertura"} sub={movil ? undefined : "Sin color: engaña"} color={GRIS} c={c} />
          </g>
        )}
      </Toma>

      {/* 2 · el sistema */}
      <Toma t={t} a={m('sistema')} b={fin + 1}>
        <Suelo y={740} isDark={isDark} x0={80} x1={1120} />
        <Persona id={ID} x={200} y={738} s={1} cuerpo={GRIS} />
        <Persona id={ID} x={1000} y={738} s={1} cuerpo={NARANJA} />
        <Txt f="a" x={200} y={790} textAnchor="middle" fontSize={26} fill={c.tenue}>Promedio</Txt>
        <Txt f="a" x={1000} y={790} textAnchor="middle" fontSize={26} fill={NARANJA}>10 % superior</Txt>
        <Letrero x={600} y={190} texto="Mismo idioma, mismos compradores" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('mismo'))} tam={28} />
        {['Llega a la bandeja', 'En el momento justo', 'Oferta sin riesgo', 'Sabe cuándo parar'].map((s, k) => (
          <Letrero key={s} x={680} y={290 + k * 78} texto={s} id={ID} op={e1(t, m('mismo') + 3 + k * 2)} tam={28} />
        ))}
        <Veces x={600} y={640} texto="8,1×" u={e1(t, m('ocho'))} tam={60} />
      </Toma>
    </Lienzo>
  );
};
