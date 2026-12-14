import React from 'react';
import { useEscenaPR, Lienzo, Toma, Rotulo, Letrero, Txt, Persona, Ficha, Engranaje, Sobre, e1, sm, lerp, tono, NARANJA, ROSA, AZUL_M, VERDE, GRIS } from './kitPR';
import type { PropsCE } from './kitPR';

/**
 * La tecnología es un sirviente maravilloso.
 * Toma 1: los mismos hilos de antes, ahora al revés: la persona sostiene la cruceta y las herramientas trabajan para
 *         ella. Un engranaje convierte un correo en muchas copias (plantillas, respuestas guardadas, secuencias).
 * Toma 2: archivos, chats y correos sueltos que vuelan hacia una sola ficha del cliente en el CRM.
 * Toma 3: la ficha con sus etiquetas, recordatorios, filtros, subtareas y lista de verificación; la persona ya no carga
 *         todo en la cabeza. Al final, quién decide: tú o la notificación.
 */

const ID = 'pr22', P = 'pr-sirviente';
const SUELTOS = [['Correo', AZUL_M], ['Chat', VERDE], ['Archivo', NARANJA], ['Comentario', ROSA], ['Referencia', GRIS]];

export const SirvientePR: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaPR(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [0.2, 'Un sirviente maravilloso'], [m('automatiza'), 'Automatiza lo repetitivo'], [m('centraliza'), 'Todo en un solo lugar'],
    [m('funciones'), 'Funciones que ayudan'], [m('decide'), '¿Quién decide?'],
  ];
  const copia = (k: number) => sm(t, m('plantillas') + 0.4 * k, m('plantillas') + 0.4 * k + 1.2);
  const junta = (k: number) => sm(t, m('ficha') - 2 + 0.4 * k, m('ficha') - 0.8 + 0.4 * k);

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La tecnología, sirviente maravilloso">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · tú manejas los hilos; el engranaje que copia */}
      <Toma t={t} a={0} b={m('centraliza')}>
        <Persona id={ID} x={250} y={560} s={1.1} cuerpo={NARANJA} />
        <g opacity={e1(t, m('sirviente'))}>
          <rect x={160} y={300} width={180} height={14} rx={7} fill={MADERA} />
          {[0, 1, 2].map((k) => <line key={k} x1={180 + k * 70} y1={314} x2={180 + k * 70} y2={680} stroke={c.tenue} strokeWidth={2} />)}
          {[0, 1, 2].map((k) => <rect key={k} x={150 + k * 70} y={680 + 8 * Math.sin(t * 2 + k)} width={60} height={60} rx={10} fill={[AZUL_M, VERDE, ROSA][k]} />)}
          <Txt f="a" x={250} y={790} textAnchor="middle" fontSize={22} fill={c.texto}>Tú decides cuándo</Txt>
        </g>
        {t >= m('automatiza') && (
          <g opacity={e1(t, m('automatiza'))}>
            <Sobre x={560} y={430} s={1} color={AZUL_M} />
            <Engranaje x={740} y={430} r={60} t={t} color={GRIS} hueco={c.panel} />
            {[0, 1, 2, 3].map((k) => <Sobre key={k} x={lerp(740, 900 + (k % 2) * 110, copia(k))} y={lerp(430, 330 + Math.floor(k / 2) * 150, copia(k))} s={0.75} color={AZUL_M} op={copia(k)} />)}
            {t >= m('plantillas') && <Letrero x={740} y={640} texto="Plantillas · respuestas · secuencias" fondo={AZUL_M} id={ID} op={e1(t, m('plantillas'))} tam={22} />}
          </g>
        )}
      </Toma>

      {/* 2 · centralizar en la ficha del cliente */}
      <Toma t={t} a={m('centraliza')} b={m('funciones')}>
        {SUELTOS.map(([n, col], k) => {
          const x0 = 150 + (k % 3) * 160, y0 = 260 + Math.floor(k / 3) * 220;
          return (
            <g key={n as string} opacity={e1(t, m('centraliza') + 0.2 * k) * (1 - sm(junta(k), 0.8, 1))}>
              <rect x={lerp(x0, 800, junta(k)) - 70} y={lerp(y0, 450, junta(k)) - 30} width={140} height={60} rx={14} fill={col as string} />
              <Txt f="a" x={lerp(x0, 800, junta(k))} y={lerp(y0, 450, junta(k)) + 8} textAnchor="middle" fontSize={20} fill="#fff" peso={700}>{n as string}</Txt>
            </g>
          );
        })}
        <g opacity={e1(t, m('ficha') - 1)}>
          <rect x={660} y={300} width={300} height={320} rx={22} fill={c.panel} style={{ filter: 'drop-shadow(0 4px 12px rgba(15,23,42,0.25))' }} />
          <rect x={660} y={300} width={300} height={56} rx={22} fill={NARANJA} />
          <Txt f="a" x={810} y={336} textAnchor="middle" fontSize={22} fill="#fff" peso={700}>Ficha del cliente · CRM</Txt>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={690} y={385 + k * 52} width={240 - k * 30} height={18} rx={9} fill={c.panel2} />)}
        </g>
      </Toma>

      {/* 3 · funciones y quién decide */}
      <Toma t={t} a={m('funciones')} b={fin + 1}>
        <Ficha x={180} y={300} w={460} h={340} texto="" c={c} color={NARANJA} op={e1(t, m('funciones'))} />
        <Txt f="a" x={410} y={350} textAnchor="middle" fontSize={26} fill={c.texto} peso={700} opacity={e1(t, m('funciones'))}>Propuesta · Cuenta grande</Txt>
        {['Etiqueta: urgente', 'Recordatorio: jueves', 'Subtarea: precios', 'Checklist 2/4'].map((n, k) => (
          <Letrero key={n} x={410} y={420 + k * 60} texto={n} fondo={[ROSA, AZUL_M, VERDE, GRIS][k]} id={ID} tam={20} op={e1(t, m('etiquetas') + 0.5 * k)} />
        ))}
        {t >= m('memoria') && (
          <g opacity={e1(t, m('memoria'))}>
            <Persona id={ID} x={880} y={660} s={0.95} cuerpo={NARANJA} />
            <ellipse cx={880} cy={400} rx={90} ry={50} fill={c.panel2} />
            <Txt f="a" x={880} y={408} textAnchor="middle" fontSize={22} fill={c.tenue}>Cabeza libre</Txt>
          </g>
        )}
        {t >= m('decide') && <Letrero x={600} y={760} texto="¿Decides tú o la notificación?" fondo={NARANJA} id={ID} op={e1(t, m('decide'))} tam={28} />}
      </Toma>
    </Lienzo>
  );
};

const MADERA = '#c98a52';
