import React from 'react';
import { Check, Share2 } from 'lucide-react';

interface BotonCompartirProps {
  id: string;
  /** Enlace a compartir (relativo a la página actual o absoluto). */
  enlace: string;
  titulo: string;
  texto?: string;
}

/**
 * Botón redondo de compartir para las tarjetas de la portada: menú nativo si existe (teléfono),
 * si no copia el enlace y avisa con un rótulo breve. No dispara el clic de la tarjeta.
 */
export default function BotonCompartir({ id, enlace, titulo, texto }: BotonCompartirProps) {
  const [copiado, setCopiado] = React.useState(false);

  const compartir = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = new URL(enlace, window.location.href.split(/[?#]/)[0]).href;
    try {
      if (navigator.share) { await navigator.share({ title: titulo, text: texto, url }); return; }
    } catch (err) { if ((err as Error).name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); } catch { window.prompt('Copia el enlace:', url); return; }
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <span className="relative shrink-0">
      <button
        type="button"
        id={id}
        onClick={compartir}
        onKeyDown={(e) => e.stopPropagation()}
        className="portada-icon-button w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
        title={copiado ? 'Enlace copiado' : 'Compartir'}
        aria-label={`Compartir «${titulo}»`}
      >
        {copiado ? <Check size={16} style={{ color: 'var(--portada-brand-pink)' }} /> : <Share2 size={16} />}
      </button>
      {copiado && (
        <span role="status" className="portada-chip absolute right-0 top-full mt-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold z-10">
          Enlace copiado
        </span>
      )}
    </span>
  );
}
