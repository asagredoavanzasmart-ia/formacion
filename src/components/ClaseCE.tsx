import React from 'react';
import { Thumbnail } from '@remotion/player';
import { Shell, panelClass, textMuted, microLabel, featuredClass, Quiz } from './slideKit';
import { EscenaSincronizada } from './remotion/EscenaSincronizada';
import { PisoTexto } from './remotion/comun';
import { PortadaCE } from './ce/escenas/PortadaCE';
import { FuentesCE } from './ce/escenas/FuentesCE';
import { BrechaCE } from './ce/escenas/BrechaCE';
import { EmbudoCE } from './ce/escenas/EmbudoCE';
import { EntregaCE } from './ce/escenas/EntregaCE';
import { ListaCE } from './ce/escenas/ListaCE';
import { AsuntoCE } from './ce/escenas/AsuntoCE';
import { LargoCE } from './ce/escenas/LargoCE';
import { PersonalCE } from './ce/escenas/PersonalCE';
import { PalabrasCE } from './ce/escenas/PalabrasCE';
import { CierreCE } from './ce/escenas/CierreCE';
import { CuantosCE } from './ce/escenas/CuantosCE';
import { EmpujonCE } from './ce/escenas/EmpujonCE';
import { MulticanalCE } from './ce/escenas/MulticanalCE';
import { AgenciasCE } from './ce/escenas/AgenciasCE';
import { SemaforoCE } from './ce/escenas/SemaforoCE';
import { PAGINAS } from './ce/paginas';
import RecetaCE from './ce/RecetaCE';
import type { PaginaCE } from './ce/paginas';
import { CE_BASICO, CE_AVANZADO } from './ce/tests';
import { W, H } from './oceano/escenas/comunOA';
import { guiadoCE, marcasCE, finesCE } from '../data/guiadoCE';

/**
 * Clase «Correo en frío B2B». Cada página tiene su escena propia de Remotion que avanza con el audio
 * (datos en ./ce/paginas.ts, tiempos en guiadoCE.ts, generados por scripts/generar-guiado-ce.cjs).
 */

const FPS = 30;

const tramo = (id: string) => {
  const s = guiadoCE.slides.find((x) => x.id === id);
  if (!s) return { inicio: 0, fin: 60 };
  return { inicio: s.t, fin: finesCE[id] ?? s.t + 60 };
};

const ESCENAS: Record<string, React.FC<any>> = {
  'ce-portada': PortadaCE,
  'ce-fuentes': FuentesCE,
  'ce-brecha': BrechaCE,
  'ce-embudo': EmbudoCE,
  'ce-entrega': EntregaCE,
  'ce-lista': ListaCE,
  'ce-asunto': AsuntoCE,
  'ce-largo': LargoCE,
  'ce-personal': PersonalCE,
  'ce-palabras': PalabrasCE,
  'ce-cierre': CierreCE,
  'ce-cuantos': CuantosCE,
  'ce-empujon': EmpujonCE,
  'ce-multicanal': MulticanalCE,
  'ce-agencias': AgenciasCE,
  'ce-semaforo': SemaforoCE,
};

/* Página de contenido: escena animada a la izquierda y lo que se lee a la derecha. */
function PaginaCEV({ p, isDark }: { p: PaginaCE; isDark: boolean }) {
  const caja = React.useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = React.useState(0);
  React.useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setAncho(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [p.id]);
  // En pantallas angostas ningún texto de la escena baja de 13 px reales; en PC se respeta el diseño.
  const piso = ancho > 0 && ancho < 520 ? (13 * W) / ancho : 0;
  const { inicio, fin } = tramo(p.id);
  const marcas = marcasCE[p.id] ?? [];
  const componente = ESCENAS[p.id];
  const props = { isDark, marcas, pregunta: p.pregunta.texto || undefined };
  const total = Math.max(1, Math.ceil((fin - inicio) * FPS));
  const completo = marcas.length ? Math.min(total - 1, Math.max(0, Math.round((marcas[marcas.length - 1] - 0.6) * FPS))) : 0;
  return (
    <Shell isDark={isDark} title={p.titulo} highlight={p.destaque} subtitle={p.bajada}>
      <div className="h-full flex flex-col min-h-0">
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-5">
          <div ref={caja} className="lg:w-[58%] min-w-0 min-h-0 flex items-center justify-center overflow-hidden rounded-2xl">
            {componente && (
              <PisoTexto.Provider value={piso}>
                <EscenaSincronizada componente={componente} props={props} inicio={inicio} fin={fin} ancho={W} alto={H} respaldo={
                  <Thumbnail component={componente} inputProps={props} compositionWidth={W} compositionHeight={H} frameToDisplay={completo} durationInFrames={total} fps={FPS}
                    style={{ width: '100%', aspectRatio: `${W} / ${H}`, maxHeight: '100%' }} />
                } />
              </PisoTexto.Provider>
            )}
          </div>
          <div className="lg:w-[42%] min-w-0 flex flex-col gap-3 justify-center">
            {p.tarjetas.map((tj) => (
              <div key={tj.rotulo} className={`p-4 rounded-2xl ${tj.destacada ? featuredClass(isDark) : panelClass(isDark)}`}>
                <p className={microLabel(isDark)}>{tj.rotulo}</p>
                <p className={`text-sm leading-snug mt-1 [overflow-wrap:anywhere] ${textMuted(isDark)}`}>{tj.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

export default function ClaseCE({ slideId, isDark }: { slideId: string; isDark: boolean }) {
  if (slideId === 'ce-test-basico') return (
    <Shell isDark={isDark} title="Test 1 ·" highlight="Fundamentos" subtitle="Diez preguntas sobre medición, entregabilidad, el correo y la secuencia. Al final verás tu puntaje y una recomendación.">
      <Quiz isDark={isDark} nivel="Nivel principiante" questions={CE_BASICO} />
    </Shell>
  );
  if (slideId === 'ce-test-avanzado') return (
    <Shell isDark={isDark} title="Test 2 ·" highlight="Aplicación" subtitle="Diez preguntas sobre cifras, comparaciones entre fuentes y decisiones de una campaña real.">
      <Quiz isDark={isDark} nivel="Nivel avanzado" questions={CE_AVANZADO} />
    </Shell>
  );
  if (slideId === 'ce-receta') return <RecetaCE isDark={isDark} />;
  const p = PAGINAS[slideId];
  return p ? <PaginaCEV key={slideId} p={p} isDark={isDark} /> : null;
}
