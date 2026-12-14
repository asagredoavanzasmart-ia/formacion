import React from 'react';
import { Thumbnail } from '@remotion/player';
import { Shell, panelClass, textMuted, microLabel, featuredClass } from './slideKit';
import { EscenaSincronizada } from './remotion/EscenaSincronizada';
import { PisoTexto } from './remotion/comun';
import { PortadaCO } from './co/escenas/PortadaCO';
import { ValorCO } from './co/escenas/ValorCO';
import { DolorCO } from './co/escenas/DolorCO';
import { PromesaCO } from './co/escenas/PromesaCO';
import { FallasCO } from './co/escenas/FallasCO';
import { VictoriaCO } from './co/escenas/VictoriaCO';
import { GarantiaCO } from './co/escenas/GarantiaCO';
import { PrecioCO } from './co/escenas/PrecioCO';
import { SintesisCO } from './co/escenas/SintesisCO';
import { PAGINAS } from './co/paginas';
import { W, H } from './oceano/escenas/comunOA';
import type { PaginaCO } from './co/paginas';
import { guiadoCO, marcasCO, finesCO } from '../data/guiadoCO';

/**
 * Clase «Crea tu oferta B2B». Cada página tiene su escena propia de Remotion que avanza con el audio
 * (datos en ./co/paginas.ts, tiempos en guiadoCO.ts, generados por scripts/generar-guiado-co.cjs).
 */

const FPS = 30;

const tramo = (id: string) => {
  const s = guiadoCO.slides.find((x) => x.id === id);
  if (!s) return { inicio: 0, fin: 60 };
  return { inicio: s.t, fin: finesCO[id] ?? s.t + 60 };
};

const ESCENAS: Record<string, React.FC<any>> = {
  'co-portada': PortadaCO,
  'co-valor': ValorCO,
  'co-dolor': DolorCO,
  'co-promesa': PromesaCO,
  'co-fallas': FallasCO,
  'co-victoria': VictoriaCO,
  'co-garantia': GarantiaCO,
  'co-precio': PrecioCO,
  'co-sintesis': SintesisCO,
};

/* Página de contenido: escena animada a la izquierda y lo que se lee a la derecha. */
function PaginaCOV({ p, isDark }: { p: PaginaCO; isDark: boolean }) {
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
  const marcas = marcasCO[p.id] ?? [];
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

export default function ClaseCO({ slideId, isDark }: { slideId: string; isDark: boolean }) {
  const p = PAGINAS[slideId];
  return p ? <PaginaCOV key={slideId} p={p} isDark={isDark} /> : null;
}
