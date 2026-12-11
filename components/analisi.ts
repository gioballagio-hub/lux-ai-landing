// Google Analytics 4, solo dopo il consenso nel banner dei cookie (scelta di Giovanni dell'11/12).
// L'ID (G-…) lo crea Giovanni in Google Analytics e va scritto qui: finché è vuoto non si carica niente.
// L'ID non è un segreto: chi visita il sito lo vede comunque nella pagina.
export const GA_ID = '';

type FinestraConGA = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [k: string]: unknown };
const w = () => window as FinestraConGA;
let caricato = false;

export function attivaAnalisi() {
  if (!GA_ID) return;
  w()[`ga-disable-${GA_ID}`] = false;
  if (caricato) return;
  caricato = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  w().dataLayer = w().dataLayer || [];
  // gtag vuole l'oggetto «arguments», non un array
  w().gtag = function gtag() { (w().dataLayer as unknown[]).push(arguments); };
  w().gtag!('js', new Date());
  w().gtag!('config', GA_ID);
}

// Se il consenso viene tolto, Google Analytics smette di raccogliere (vale fino al prossimo caricamento)
export function disattivaAnalisi() {
  if (GA_ID) w()[`ga-disable-${GA_ID}`] = true;
}

// Eventi utili: prenotazioni e video. Senza consenso gtag non esiste e non parte nulla.
export function evento(nome: string, dati?: Record<string, unknown>) {
  w().gtag?.('event', nome, dati);
}
