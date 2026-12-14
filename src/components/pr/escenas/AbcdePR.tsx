import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Candado, Sapo, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * El método ABCDE.
 * Toma 1: la lista del día siguiente a la izquierda; a medida que se nombra cada letra aparece su caja y una ficha cae
 *         dentro: A (la propuesta que espera el cliente), B (correo interno), C (redes de la competencia), D (subir piezas,
 *         con flecha a otra persona) y E (un tarro de basura).
 * Toma 2: la regla: un candado cierra la B mientras quede una A; las A se numeran (A1, A2, A3) y la A uno se enciende.
 */

const ID = 'pr06', P = 'pr-abcde';
const CAJAS = [
  { l: 'A', n: 'Crucial', col: ROSA, tarea: 'Propuesta', k: 'a' },
  { l: 'B', n: 'Importante', col: NARANJA, tarea: 'Correo interno', k: 'b' },
  { l: 'C', n: 'Prescindible', col: AZUL_M, tarea: 'Redes rivales', k: 'c' },
  { l: 'D', n: 'Delegable', col: VERDE, tarea: 'Subir piezas', k: 'd' },
  { l: 'E', n: 'Eliminable', col: GRIS, tarea: 'Informe viejo', k: 'e' },
];

export const AbcdePR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [[0.2, 'El método ABCDE'], [m('enumera'), 'Una letra por tarea'], [m('regla'), 'La regla es estricta'], [m('numeras'), 'A1, A2, A3']];
  const cx = (k: number) => 150 + k * 225;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="El método ABCDE">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · cinco cajas */}
      <Toma t={t} a={0} b={m('regla')}>
        {CAJAS.map((cj, k) => {
          const llega = t >= m(cj.k) ? sm(t, m(cj.k) + 0.5, m(cj.k) + 1.6) : 0;
          // Antes de su letra, la ficha espera en la fila superior (la lista del día siguiente).
          const x0 = 105 + k * 205, y0 = 205;
          return (
            <g key={cj.l}>
              <Ficha x={lerp(x0, cx(k) - 95, llega)} y={lerp(y0, 560, llega)} w={190} h={72} texto={cj.tarea} c={c} color={cj.col} tam={21} op={e1(t, m('enumera') + 0.25 * k) * (cj.l === 'E' ? 1 - sm(llega, 0.6, 1) : 1)} />
              <g opacity={e1(t, m(cj.k))}>
                {cj.l === 'E'
                  ? <g><path d={`M ${cx(k) - 80} 470 h 160 l -16 240 h -128 Z`} fill={GRIS} /><rect x={cx(k) - 92} y={450} width={184} height={26} rx={8} fill={c.tenue} /></g>
                  : <rect x={cx(k) - 100} y={450} width={200} height={260} rx={20} fill={cj.col} opacity={0.22} />}
                <Txt f="u" x={cx(k)} y={420} textAnchor="middle" fontSize={64} fill={cj.col} peso={700}>{cj.l}</Txt>
                <Txt f="a" x={cx(k)} y={760} textAnchor="middle" fontSize={24} fill={c.texto} peso={600}>{cj.n}</Txt>
              </g>
            </g>
          );
        })}
        {t >= m('propuesta') && t < m('b') && <Letrero x={cx(0)} y={810} texto="Solo tú puedes" fondo={ROSA} id={ID} op={e1(t, m('propuesta'))} tam={22} />}
      </Toma>

      {/* 2 · la regla y las A numeradas */}
      <Toma t={t} a={m('regla')} b={fin + 1}>
        <g opacity={e1(t, m('regla'))}>
          <rect x={130} y={260} width={380} height={420} rx={24} fill={ROSA} opacity={0.2} />
          <Txt f="u" x={320} y={240} textAnchor="middle" fontSize={64} fill={ROSA} peso={700}>A</Txt>
          <rect x={690} y={260} width={380} height={420} rx={24} fill={NARANJA} opacity={0.12} />
          <Txt f="u" x={880} y={240} textAnchor="middle" fontSize={64} fill={NARANJA} peso={700}>B</Txt>
          <Ficha x={730} y={330} w={300} h={80} texto="Correo interno" c={c} gris tam={22} />
          <Candado x={880} y={520} s={1.1} cerrado={1} color={GRIS} />
          <Txt f="a" x={880} y={640} textAnchor="middle" fontSize={24} fill={c.tenue}>Cerrada mientras quede una A</Txt>
        </g>
        {['Propuesta al cliente', 'Llamar al decisor', 'Cotización urgente'].map((n, k) => (
          <g key={n} opacity={e1(t, m('regla') + 0.3 * k)}>
            <Ficha x={160} y={300 + k * 120} w={320} h={88} texto={t >= m('numeras') ? `A${k + 1} · ${n}` : n} c={c} color={ROSA} tam={21} />
          </g>
        ))}
        {t >= m('a1') && (
          <g opacity={e1(t, m('a1'))}>
            <rect x={150} y={290} width={340} height={108} rx={18} fill="none" stroke={NARANJA} strokeWidth={6} />
            <Sapo x={520} y={370} s={0.5} t={t} />
            <Letrero x={320} y={740} texto="Partes por la A uno" fondo={NARANJA} id={ID} tam={26} />
          </g>
        )}
      </Toma>
    </Lienzo>
  );
};
