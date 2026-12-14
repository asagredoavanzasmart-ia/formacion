import React from 'react';
import { useEscenaCE, Lienzo, Toma, Rotulo, Letrero, Txt, Ficha, Columna, Medidor, Sobre, Edificio, Moneda3D, Persona, Engranaje, Hoja, PilaSobres, Visto, Cruz, Suelo, enArco, e1, sm, lerp, cl, tono, NARANJA, ROSA, VERDE, GRIS, AZUL_M, ROJO_M } from './kitCE';
import type { PropsCE } from './kitCE';

/**
 * La lista y el momento.
 * Toma 1: fichas de contacto que se degradan mes a mes (2,1 %, 22–30 % al año); exactitud 50 % frente a 97 %; el rebote sube de 2 % a 5 % y baja la reputación.
 * Toma 2: centros de distribución con señales de compra (financiamiento, ejecutivo, tecnología, aviso): respuesta 3–5× y ciclos 30–50 % más cortos.
 * Toma 3: lista fría 1–5 % frente a lista por señales 15–25 %.
 * Toma 4: ejemplo de seguridad electrónica: solo a los que publicaron un aviso o abren bodega.
 * Toma 5: la regla: verificar, depurar y llegar a tiempo.
 */

const ID = 'ce06', P = 'ce-lista';
const SENAL = [
  { n: 'Financiamiento', x: 170 },
  { n: 'Nuevo ejecutivo', x: 430 },
  { n: 'Nueva tecnología', x: 770 },
  { n: 'Aviso de empleo', x: 1030 },
];

export const ListaCE: React.FC<PropsCE> = ({ isDark, marcas, pregunta, estatico = false }) => {
  const { t, fin, m, vP, fondo } = useEscenaCE(P, marcas, estatico);
  const c = tono(isDark);
  const rot: [number, string][] = [
    [m('degradan'), 'Los datos se degradan'], [m('exactitud'), 'Exactitud: 50 % o 97 %'], [m('rebote'), 'El rebote daña el dominio'],
    [m('oportunidad'), 'La oportunidad importa'], [m('fria'), 'Fría o por señales'], [m('ejemplo'), 'Ejemplo: seguridad electrónica'],
    [m('advierte'), 'Más señales no es la solución'], [m('regla'), 'Verificar, depurar, llegar a tiempo'],
  ];
  const mes = Math.round(lerp(0, 12, sm(t, m('degradan'), m('degradan') + 9)));
  const caidas = [5, 10, 2, 13];
  const rebU = sm(t, m('rebote') + 1.5, m('rebote') + 5);
  const yr = (v: number) => 700 - v * 15;

  return (
    <Lienzo id={ID} t={t} fin={fin} fondo={fondo} vP={vP} pregunta={pregunta} isDark={isDark} titulo="La lista y el momento">
      <Rotulo t={t} lista={rot} id={ID} />

      {/* 1 · degradación, exactitud y rebote */}
      <Toma t={t} a={0} b={m('oportunidad')}>
        {Array.from({ length: 16 }, (_, k) => {
          const orden = caidas.indexOf(k);
          const cae = orden >= 0 ? sm(t, m('degradan') + 2 + orden * 2, m('degradan') + 3 + orden * 2) : 0;
          return <Ficha key={k} x={150 + (k % 4) * 110 + (orden === 1 ? -260 * sm(t, m('cambian'), m('cambian') + 2) : 0)} y={230 + Math.floor(k / 4) * 90} s={0.95} rot={6 * cae} color={cae > 0.5 ? GRIS : NARANJA} op={e1(t, 0.3 + k * 0.05) * (1 - 0.6 * cae)} />;
        })}
        <Txt x={315} y={630} textAnchor="middle" fontSize={34} fill={c.texto} peso={800} opacity={e1(t, m('degradan'))}>Mes {mes}</Txt>
        <Txt f="a" x={315} y={672} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('mes'))}>2,1 % al mes</Txt>
        <Txt x={315} y={716} textAnchor="middle" fontSize={30} fill={ROJO_M} peso={800} opacity={e1(t, m('mes') + 1.5)}>22–30 % al año</Txt>
        <g opacity={1 - e1(t, m('rebote'))}>
          <Columna x={760} y={560} hMax={300} valor={50} max={100} u={sm(t, m('exactitud'), m('exactitud') + 1)} color={GRIS} rotulo="Muchos proveedores" c={c} dec={0} />
          <Columna x={960} y={560} hMax={300} valor={97} max={100} u={sm(t, m('mejores'), m('mejores') + 1)} color={VERDE} rotulo="Mejores fuentes" c={c} dec={0} />
          <Txt f="a" x={860} y={650} textAnchor="middle" fontSize={26} fill={c.tenue} opacity={e1(t, m('exactitud'))}>Exactitud de los datos</Txt>
        </g>
        {t >= m('rebote') && (
          <g opacity={e1(t, m('rebote'))}>
            <rect x={1080} y={210} width={26} height={160} rx={8} fill="#64748b" />
            {[0, 1, 2].map((k) => { const u = (t * 0.5 + k / 3) % 1; const ida = u < 0.5; const x = ida ? lerp(660, 1060, u * 2) : lerp(1060, 760, (u - 0.5) * 2); return <Sobre key={k} x={x} y={250 + k * 45} s={0.45} color={ida ? AZUL_M : ROJO_M} op={Math.min(1, u * 6, (1 - u) * 6)} />; })}
            <Medidor x={790} y={540} r={90} v={lerp(0.2, 0.5, rebU)} color={ROJO_M} c={c} />
            <Txt x={790} y={600} textAnchor="middle" fontSize={34} fill={c.texto} peso={800}>{t < m('rebote') + 2 ? 'Rebote 2 %' : 'Rebote 5 %'}</Txt>
          </g>
        )}
        {t >= m('reputacion') && (
          <g opacity={e1(t, m('reputacion'))}>
            <rect x={660} y={660} width={440} height={30} rx={15} fill={c.apagado} opacity={0.5} />
            <rect x={660} y={660} width={440 * lerp(0.85, 0.35, sm(t, m('reputacion'), m('reputacion') + 3))} height={30} rx={15} fill={t > m('reputacion') + 1.5 ? ROJO_M : VERDE} />
            <Txt f="a" x={880} y={730} textAnchor="middle" fontSize={26} fill={c.texto}>Reputación del dominio</Txt>
          </g>
        )}
      </Toma>

      {/* 2 · señales de compra */}
      <Toma t={t} a={m('oportunidad')} b={m('fria')}>
        <Suelo y={520} isDark={isDark} x0={80} x1={1120} />
        {[170, 300, 430, 600, 770, 900, 1030].map((x, k) => <Edificio key={x} x={x} y={520} w={100} h={110 + (k % 3) * 25} color={SENAL.some((s) => s.x === x) && t >= m('senales') ? '#475569' : '#94a3b8'} op={e1(t, m('oportunidad') + k * 0.1)} />)}
        {SENAL.map((s, k) => {
          const a = m('senales') + k * 1.3;
          if (t < a) return null;
          const y = 250;
          return (
            <g key={s.n} opacity={e1(t, a)}>
              {[0, 1].map((j) => { const ph = (t * 0.8 + j / 2) % 1; return <circle key={j} cx={s.x} cy={y} r={30 + ph * 45} fill="none" stroke={NARANJA} strokeWidth={4} opacity={(1 - ph) * 0.7} />; })}
              {k === 0 && <Moneda3D x={s.x} y={y} r={24} giro={Math.cos(t * 3)} />}
              {k === 1 && <Persona id={ID} x={s.x} y={y + 30} s={0.32} cuerpo={AZUL_M} corbata />}
              {k === 2 && <Engranaje x={s.x} y={y} r={24} t={t} color={AZUL_M} hueco={c.panel} />}
              {k === 3 && <Hoja x={s.x} y={y} w={40} h={52} lineas={3} />}
              <Txt f="a" x={s.x} y={560} textAnchor="middle" fontSize={22} fill={c.texto}>{s.n}</Txt>
            </g>
          );
        })}
        <Letrero x={360} y={680} texto="Respuesta 3 a 5 veces más alta" id={ID} op={e1(t, m('veces'))} />
        <Letrero x={850} y={760} texto="Ciclos 30–50 % más cortos" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('ciclos'))} />
      </Toma>

      {/* 3 · fría frente a señales */}
      <Toma t={t} a={m('fria')} b={m('ejemplo')}>
        <rect x={250} y={700} width={700} height={5} rx={2} fill={c.apagado} />
        {[
          { n: 'Lista fría', a: 1, b: 5, x: 430, col: GRIS, k: 'fria' },
          { n: 'Por señales', a: 15, b: 25, x: 770, col: NARANJA, k: 'ajustada' },
        ].map((r) => {
          const u = sm(t, m(r.k), m(r.k) + 1.2);
          return (
            <g key={r.n} opacity={e1(t, m(r.k))}>
              <rect x={r.x - 70} y={yr(lerp(r.a, r.b, u))} width={140} height={yr(r.a) - yr(lerp(r.a, r.b, u))} rx={14} fill={r.col} />
              <rect x={r.x - 70} y={yr(r.a)} width={140} height={700 - yr(r.a)} rx={6} fill={r.col} opacity={0.2} />
              <Txt x={r.x} y={yr(lerp(r.a, r.b, u)) - 18} textAnchor="middle" fontSize={40} fill={c.texto} peso={800}>{r.a}–{r.b} %</Txt>
              <Txt f="a" x={r.x} y={745} textAnchor="middle" fontSize={28} fill={c.texto}>{r.n}</Txt>
            </g>
          );
        })}
        <Txt f="a" x={600} y={800} textAnchor="middle" fontSize={24} fill={c.tenue} opacity={e1(t, m('fria'))}>Tasa de respuesta en campañas de SmartReach</Txt>
      </Toma>

      {/* 4 · ejemplo: seguridad electrónica */}
      <Toma t={t} a={m('ejemplo')} b={m('advierte')}>
        <Suelo y={640} isDark={isDark} x0={60} x1={1140} />
        <Persona id={ID} x={160} y={638} s={0.9} cuerpo={NARANJA} />
        <Txt f="a" x={160} y={690} textAnchor="middle" fontSize={22} fill={c.tenue}>Seguridad electrónica</Txt>
        {[400, 560, 720, 880, 1040].map((x, k) => {
          const con = k === 1 || k === 3;
          return <Edificio key={x} x={x} y={640} w={110} h={150} color={con && t >= m('aviso') ? '#475569' : '#94a3b8'} op={e1(t, m('ejemplo') + 0.4 + k * 0.15) * (con || t < m('aviso') ? 1 : 0.45)} />;
        })}
        {t >= m('aviso') && (
          <g opacity={e1(t, m('aviso'))}>
            <Hoja x={560} y={400} w={70} h={90} lineas={4} />
            <Txt f="a" x={560} y={340} textAnchor="middle" fontSize={22} fill={c.texto}>Busca jefe de prevención</Txt>
            <g transform="translate(880 470)"><rect x={-4} y={-120} width={8} height={120} fill="#f5b83d" /><rect x={-4} y={-124} width={90} height={8} fill="#f5b83d" /><rect x={70} y={-116} width={3} height={40} fill="#64748b" /><rect x={62} y={-78} width={20} height={14} fill="#64748b" /></g>
            <Txt f="a" x={900} y={320} textAnchor="middle" fontSize={22} fill={c.texto}>Nueva bodega</Txt>
            {[560, 880].map((x, k) => { const u = (t * 0.5 + k / 2) % 1; const [px, py] = enArco(230, 520, x, 520, 160, u); return <Sobre key={x} x={px} y={py} s={0.5} color={NARANJA} op={Math.min(1, u * 6, (1 - u) * 6)} />; })}
          </g>
        )}
        <Letrero x={600} y={760} texto="Menos correos, en el momento justo" id={ID} op={e1(t, m('aviso') + 3)} />
      </Toma>

      {/* 5 · la regla */}
      <Toma t={t} a={m('advierte')} b={fin + 1}>
        <Letrero x={600} y={190} texto="Acumular señales no es la solución" id={ID} fondo={c.panel} color={c.texto} op={e1(t, m('advierte'))} />
        {['Verificar', 'Depurar', 'Momento justo'].map((p, k) => (
          <g key={p}>
            <Letrero x={260 + k * 340} y={330} texto={p} id={ID} op={e1(t, m('regla') + k * 1.2)} tam={30} />
            {k < 2 && <path d={`M ${390 + k * 340} 330 h 30 m -12 -10 l 12 10 l -12 10`} stroke={c.apagado} strokeWidth={5} fill="none" strokeLinecap="round" opacity={e1(t, m('regla') + k * 1.2 + 0.6)} />}
          </g>
        ))}
        <g opacity={e1(t, m('regla') + 4)}>
          <Suelo y={680} isDark={isDark} x0={200} x1={1000} />
          <PilaSobres x={380} y={672} n={3} w={100} color={NARANJA} />
          <path d="M 380 520 l -18 40 h 22 l -14 40 l 40 -54 h -22 l 16 -26 Z" fill="#f5b83d" />
          <Visto x={380} y={470} r={28} />
          <PilaSobres x={820} y={672} n={14} w={120} color={GRIS} />
          <Cruz x={820} y={400} r={28} />
          <Txt f="a" x={380} y={730} textAnchor="middle" fontSize={26} fill={c.texto}>Pequeña, con detonante</Txt>
          <Txt f="a" x={820} y={730} textAnchor="middle" fontSize={26} fill={c.texto}>Enorme, al azar</Txt>
        </g>
      </Toma>
    </Lienzo>
  );
};
