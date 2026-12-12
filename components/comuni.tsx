import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

// Prenotazione della chiamata gratuita (Google Calendar di Giovanni)
export const CALENDAR_URL = "https://calendar.app.google/uokojpnrms98Kerc6";
export const EMAIL = "info@aixum.it";

// Vero quando l'elemento entra nello schermo (una volta sola)
export function useInVista<T extends HTMLElement>(soglia = 0.2) {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setVisto(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisto(true); io.disconnect(); }
    }, { threshold: soglia });
    io.observe(el);
    return () => io.disconnect();
  }, [soglia]);
  return [ref, visto] as const;
}

// Elementi che compaiono uno alla volta: ognuno parte quando entra nello schermo, ma almeno «passo» ms dopo il
// precedente dello stesso gruppo (sul computer, dove sono in riga, si accendono in fila; sul telefono man mano che
// si scorre). Quelli che entrano insieme si mettono in fila nell'ordine della pagina.
export type Prenota = (el: Element, avvia: () => void) => void;
export function useFila(passo = 600): Prenota {
  const ultimo = useRef(0);
  const coda = useRef<{ el: Element; avvia: () => void }[]>([]);
  return useCallback((el: Element, avvia: () => void) => {
    coda.current.push({ el, avvia });
    if (coda.current.length > 1) return;
    requestAnimationFrame(() => {
      const lista = coda.current.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      coda.current = [];
      const ora = performance.now();
      lista.forEach(({ avvia }) => {
        const quando = Math.max(ora, ultimo.current + passo);
        ultimo.current = quando;
        window.setTimeout(avvia, quando - ora);
      });
    });
  }, [passo]);
}

// Stato di un elemento in fila: «fermo» è com'è nell'HTML (visibile, senza animazione), «attesa» è nascosto finché
// non arriva il suo turno, «acceso» è l'animazione d'entrata (classi in-fila-… in index.css)
type StatoFila = 'fermo' | 'attesa' | 'acceso';
export const InFila: React.FC<{ prenota: Prenota; as?: 'div' | 'li'; className?: string; children: React.ReactNode }> = ({ prenota, as = 'div', className = '', children }) => {
  const ref = useRef<HTMLElement>(null);
  const [stato, setStato] = useState<StatoFila>('fermo');
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    // già sullo schermo quando la pagina si apre: resta com'è
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setStato('attesa');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      prenota(el, () => setStato('acceso'));
      // parte quando il bordo alto supera l'ultimo ottavo dello schermo: gli elementi sulla stessa riga partono
      // insieme e si mettono in fila nell'ordine della pagina
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [prenota]);
  const Tag = as as any;
  return <Tag ref={ref} className={`${className} ${stato === 'fermo' ? '' : `in-fila-${stato}`}`}>{children}</Tag>;
};

// Gruppo in fila dentro un componente senza hook: <Fila>{(prenota) => …}</Fila>
export const Fila: React.FC<{ passo?: number; children: (prenota: Prenota) => React.ReactNode }> = ({ passo, children }) => {
  const prenota = useFila(passo);
  return <>{children(prenota)}</>;
};

// Intestazione di sezione, uguale in tutto il sito: titolo e una riga di sottotitolo, centrati
export const Intestazione: React.FC<{ sopra?: string; titolo: React.ReactNode; sotto?: React.ReactNode; className?: string }> = ({ sopra, titolo, sotto, className = '' }) => (
  <div className={`max-w-3xl mx-auto text-center mb-14 md:mb-16 ${className}`}>
    {sopra && <p className="text-gray-400 mb-3">{sopra}</p>}
    <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">{titolo}</h2>
    {sotto && <p className="testo text-lg md:text-xl mt-5 max-w-2xl mx-auto">{sotto}</p>}
  </div>
);

// Chiamata gratuita di 15 minuti (scelta di Giovanni dell'11/12)
export const PulsanteChiamata: React.FC<{ testo?: string; className?: string }> = ({ testo = 'Prenota 15 minuti', className = '' }) => (
  <a
    href={CALENDAR_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-7 py-4 gold-gradient text-black rounded-xl font-bold text-base transition-colors ${className}`}
  >
    {testo} <ChevronRight size={18} />
  </a>
);

// Numero che sale da zero quando compare
export const Contatore: React.FC<{ a: number; durata?: number; prima?: string; dopo?: string; decimali?: number }> = ({ a, durata = 1400, prima = '', dopo = '', decimali = 0 }) => {
  const [ref, visto] = useInVista<HTMLSpanElement>(0.4);
  // Parte dal valore vero (così è giusto nell'HTML letto da Google); appena la pagina si apre torna a zero,
  // fuori dallo schermo, e sale quando ci si arriva scorrendo
  const [valore, setValore] = useState(a);
  useEffect(() => { setValore(0); }, []);
  useEffect(() => {
    if (!visto) return;
    let id = 0;
    const inizio = performance.now();
    const passo = (ora: number) => {
      const p = Math.min(1, (ora - inizio) / durata);
      const morbido = 1 - Math.pow(1 - p, 3);
      setValore(a * morbido);
      if (p < 1) id = requestAnimationFrame(passo);
    };
    id = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(id);
  }, [visto, a, durata]);
  const testo = valore.toLocaleString('it-IT', { minimumFractionDigits: decimali, maximumFractionDigits: decimali });
  return <span ref={ref}>{prima}{testo}{dopo}</span>;
};
