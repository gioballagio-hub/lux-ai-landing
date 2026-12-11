import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

// Prenotazione della chiamata gratuita (Google Calendar di Giovanni)
export const CALENDAR_URL = "https://calendar.app.google/uokojpnrms98Kerc6";
export const EMAIL = "info@aixum.it";

export const riduciMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  useEffect(() => { if (!riduciMovimento()) setValore(0); }, []);
  useEffect(() => {
    if (!visto) return;
    if (riduciMovimento()) { setValore(a); return; }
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
