import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { giaVisibile, inScena, LINEA } from './scorrimento';

// Prenotazione della chiamata gratuita (Google Calendar)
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
// si scorre). Quelli che entrano insieme si mettono in fila nell'ordine della pagina. Poi l'animazione va da sola.
export type Prenota = (el: Element, avvia: () => void) => void;
export function useFila(passo = 600): Prenota {
  const ultimo = useRef(0);
  const coda = useRef<{ el: Element; avvia: () => void }[]>([]);
  return useCallback((el: Element, avvia: () => void) => {
    coda.current.push({ el, avvia });
    if (coda.current.length > 1) return;
    requestAnimationFrame(() => {
      const lista = coda.current.sort((x, y) => (x.el.compareDocumentPosition(y.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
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

// Stato di un elemento in fila, nell'attributo data-fila (React non lo cambia): vuoto è com'è nell'HTML (visibile,
// senza animazione), «attesa» è nascosto finché non arriva il suo turno, «acceso» è l'animazione d'entrata
// (regole [data-fila=…] in index.css). Parte quando il bordo alto arriva alla LINEA degli effetti (scorrimento.ts).
// «carta»: la scheda compare come una carta che gira sullo spigolo, cade e rimbalza, invece di salire.
export const InFila: React.FC<{ prenota: Prenota; as?: 'div' | 'li'; carta?: boolean; className?: string; children: React.ReactNode }> = ({ prenota, as = 'div', carta, className = '', children }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || giaVisibile(el)) return;
    el.dataset.fila = 'attesa';
    return inScena({ el, aTempo: true, accendi: () => prenota(el, () => { el.dataset.fila = 'acceso'; }) });
  }, [prenota]);
  const Tag = as as any;
  return <Tag ref={ref} data-fila="" data-carta={carta ? '' : undefined} className={className}>{children}</Tag>;
};

// Chiama «avvia» quando l'elemento si vede davvero: entrato nello schermo e, se sta in un elemento in fila, quando
// quello si è acceso (così un numero sale solo quando compare la sua scheda). «avvia» può restituire come fermarsi.
export function useQuandoCompare(ref: React.RefObject<HTMLElement>, avvia: () => void | (() => void)) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ferma: void | (() => void);
    let attesa = 0;
    let mo: MutationObserver | undefined;
    const parti = () => { ferma = avvia(); };
    if (!('IntersectionObserver' in window)) { parti(); return () => { if (ferma) ferma(); }; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const fila = el.closest<HTMLElement>('[data-fila]');
      if (fila?.dataset.fila !== 'attesa') { parti(); return; }
      mo = new MutationObserver(() => {
        if (fila.dataset.fila !== 'acceso') return;
        mo?.disconnect();
        attesa = window.setTimeout(parti, 250);
      });
      mo.observe(fila, { attributes: true, attributeFilter: ['data-fila'] });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); mo?.disconnect(); window.clearTimeout(attesa); if (ferma) ferma(); };
  }, []);
}

// Divide il testo di un elemento in parole, ognuna in un <span class="parola">, e restituisce come rimetterlo
// com'era: a fine animazione tornano i nodi di testo originali, quelli che React conosce.
// Restano testo semplice gli spazi, la punteggiatura da sola, il testo dentro flex o grid (lì gli spazi sparirebbero)
// e quello che cambia da solo, come i numeri che contano (segnati con data-vivo).
// Con «lettere» ogni parola contiene una <span class="lettera"> per lettera, e restituisce le lettere.
function spezzaInParole(el: HTMLElement, lettere = false) {
  const nodi: Text[] = [];
  const giro = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (giro.nextNode()) nodi.push(giro.currentNode as Text);
  const parole: HTMLElement[] = [];
  const scambi: [Text, ChildNode[]][] = [];
  nodi.forEach((nodo) => {
    const padre = nodo.parentElement;
    if (!padre || padre.closest('[data-vivo]') || /flex|grid/.test(getComputedStyle(padre).display) || !/[\p{L}\p{N}]/u.test(nodo.data)) return;
    const nuovi = nodo.data.split(/(\s+)/).filter(Boolean).map((pezzo) => {
      if (!/[\p{L}\p{N}]/u.test(pezzo)) return document.createTextNode(pezzo);
      const span = document.createElement('span');
      span.className = 'parola';
      if (lettere) {
        [...pezzo].forEach((c) => {
          const l = document.createElement('span');
          l.className = 'lettera';
          l.textContent = c;
          span.append(l);
          parole.push(l);
        });
      } else {
        span.textContent = pezzo;
        parole.push(span);
      }
      return span;
    });
    nodo.replaceWith(...nuovi);
    scambi.push([nodo, nuovi]);
  });
  const ripristina = () => scambi.forEach(([nodo, nuovi]) => { nuovi[0].before(nodo); nuovi.forEach((n) => n.remove()); });
  return { parole, ripristina };
}

// Titolo con data-riordina: le lettere compaiono mescolate, ognuna al posto di un'altra, poi scivolano al loro posto.
// Restituisce come rimettere il titolo com'era, o niente se non ci sono lettere.
function riordinaLettere(el: HTMLElement) {
  const { parole: lettere, ripristina } = spezzaInParole(el, true);
  if (!lettere.length) return null;
  el.dataset.compare = 'lettere'; // lettere già nella loro forma finale ma invisibili, per misurarne il posto
  const posti = lettere.map((l) => l.getBoundingClientRect());
  const mescolate = lettere.map((_, i) => i).sort(() => Math.random() - 0.5);
  lettere.forEach((l, i) => {
    const da = posti[mescolate[i]];
    l.style.setProperty('--dx', `${Math.round(da.left - posti[i].left)}px`);
    l.style.setProperty('--dy', `${Math.round(da.top - posti[i].top)}px`);
    l.style.setProperty('--giro', `${Math.round((Math.random() - 0.5) * 30)}deg`);
    l.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
  });
  el.dataset.compare = 'riordina';
  return () => { ripristina(); delete el.dataset.compare; };
}

// Accende un testo: le parole dei titoli piovono dall'alto in ordine sparso e atterrano al loro posto,
// quelle dei paragrafi si compongono una dopo l'altra. Il ritmo lo dà lo scorrimento: i ritardi qui sotto sono
// solo l'ordine e le distanze tra le parole. Restituisce come rimettere il testo com'era alla fine.
function accendiTesto(el: HTMLElement) {
  if (el.hasAttribute('data-riordina')) {
    const pulizia = riordinaLettere(el);
    if (pulizia) return pulizia;
  }
  const { parole, ripristina } = el.closest('[aria-live]') ? { parole: [], ripristina: () => {} } : spezzaInParole(el);
  el.dataset.compare = 'acceso';
  const pulizia = () => { ripristina(); delete el.dataset.compare; };
  if (!parole.length) return pulizia;
  const r = el.getBoundingClientRect();
  // da dove cadono: dall'alto dello schermo appena sotto il menu, o dal bordo del riquadro che taglia ciò che esce
  let cima = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
    const st = getComputedStyle(a);
    if (st.overflowX !== 'visible' || st.overflowY !== 'visible') { cima = Math.max(cima, a.getBoundingClientRect().top); break; }
  }
  const caduta = r.top - cima;
  const piove = /^H[23]$/.test(el.tagName) && caduta > 120;
  parole.forEach((p, i) => {
    if (piove) {
      p.style.setProperty('--da', `${-Math.round(caduta * (0.75 + Math.random() * 0.25))}px`);
      p.style.setProperty('--giro', `${Math.round((Math.random() - 0.5) * 40)}deg`);
    }
    p.style.animationDelay = `${(piove ? Math.random() * 0.4 : Math.min(i * 0.04, 1)).toFixed(2)}s`;
  });
  el.dataset.compare = piove ? 'pioggia' : 'parole';
  return pulizia;
}

// Titoli e paragrafi compaiono mentre si scorre, al ritmo dello scorrimento (components/scorrimento.ts). Solo quelli
// sotto lo schermo all'apertura: il resto resta com'è, e senza JavaScript tutto è visibile. Si usa un attributo
// «data-compare» che React non tocca. Esclusi: gli elementi in fila (hanno la loro animazione), i disegni e i
// blocchi segnati con data-no-compare. I titoli partono un po' prima dei paragrafi, così si leggono per primi, e
// vanno a tempo: appena arrivano le parole piovono (o le lettere si riordinano) fino in fondo, senza fermarsi a metà.
export function useTestoCheCompare(chiave: string) {
  useEffect(() => {
    const radice = document.querySelector('main');
    if (!radice) return;
    const testi = [...radice.querySelectorAll<HTMLElement>('h2, h3, p')].filter((el) =>
      !el.closest('svg, [data-fila], [data-no-compare], [aria-hidden="true"]') && !giaVisibile(el));
    const scelti = testi.filter((el) => !testi.some((altro) => altro !== el && altro.contains(el)));
    const uscite = scelti.map((el) => {
      el.dataset.compare = 'attesa';
      const titolo = /^H[23]$/.test(el.tagName);
      return inScena({ el, parte: titolo ? LINEA + 0.04 : LINEA, corsa: 0.25, aTempo: titolo, accendi: () => accendiTesto(el) });
    });
    return () => uscite.forEach((esci) => esci());
  }, [chiave]);
}

// Gruppo in fila dentro un componente senza hook: <Fila>{(prenota) => …}</Fila>
export const Fila: React.FC<{ passo?: number; children: (prenota: Prenota) => React.ReactNode }> = ({ passo, children }) => {
  const prenota = useFila(passo);
  return <>{children(prenota)}</>;
};

// Parole che cadono dall'alto appena si apre la pagina. L'animazione è solo CSS, così parte subito, anche prima del
// JavaScript; ritardi e rotazioni sono fissi perché l'HTML preparato in anticipo e la pagina devono coincidere.
// «da» sposta il punto di partenza nella serie, per continuare da una riga all'altra.
const CADE_RITARDO = [0.1, 0.45, 0.25, 0.6, 0.35, 0.7, 0.5];
const CADE_GIRO = [-14, 10, -6, 16, -10, 8, -4];
const CADE_ALTEZZA = [24, 19, 28, 21, 26, 18, 23]; // da quanto in alto, in percentuale dell'altezza dello schermo
export const ParoleCheCadono: React.FC<{ testo: string; da?: number }> = ({ testo, da = 0 }) => (
  <>
    {testo.split(' ').map((parola, i) => (
      <React.Fragment key={i}>
        {i > 0 && ' '}
        <span className="parola-cade" style={{ animationDelay: `${CADE_RITARDO[(da + i) % 7]}s`, '--giro': `${CADE_GIRO[(da + i) % 7]}deg`, '--da': `-${CADE_ALTEZZA[(da + i) % 7]}vh` } as React.CSSProperties}>{parola}</span>
      </React.Fragment>
    ))}
  </>
);

// Parole che compaiono una dopo l'altra appena si apre la pagina, con lo stesso effetto dei paragrafi più in basso
// (solo CSS, come le parole che cadono). «inizio»: secondi prima della prima parola; «da»: quante parole della frase
// sono già comparse prima di queste, per continuare il ritmo dopo una parte in evidenza.
export const ParoleCheCompaiono: React.FC<{ testo: string; inizio?: number; da?: number }> = ({ testo, inizio = 0, da = 0 }) => (
  <>
    {testo.split(' ').map((parola, i) => (
      <React.Fragment key={i}>
        {i > 0 && ' '}
        <span className="parola-appare" style={{ animationDelay: `${(inizio + (da + i) * 0.035).toFixed(3)}s` }}>{parola}</span>
      </React.Fragment>
    ))}
  </>
);

// Intestazione di sezione, uguale in tutto il sito: titolo e una riga di sottotitolo, centrati
// «riordina»: le lettere del titolo compaiono mescolate e si rimettono in ordine; «mezzo»: qualcosa tra titolo e sottotitolo
export const Intestazione: React.FC<{ sopra?: string; titolo: React.ReactNode; sotto?: React.ReactNode; mezzo?: React.ReactNode; riordina?: boolean; className?: string }> = ({ sopra, titolo, sotto, mezzo, riordina, className = '' }) => (
  <div className={`max-w-3xl mx-auto text-center mb-14 md:mb-16 ${className}`}>
    {sopra && <p className="text-gray-400 mb-3">{sopra}</p>}
    <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight" data-riordina={riordina ? '' : undefined}>{titolo}</h2>
    {mezzo}
    {sotto && <p className="testo text-lg md:text-xl mt-5 max-w-2xl mx-auto">{sotto}</p>}
  </div>
);

// Frase chiave: in oro e in grassetto (stile .evidenzia in index.css)
export const Evidenzia: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="evidenzia">{children}</span>
);

// Chiamata gratuita di 15 minuti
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
  const ref = useRef<HTMLSpanElement>(null);
  // Parte dal valore vero (così è giusto nell'HTML letto da Google); appena la pagina si apre torna a zero e sale da
  // solo, in «durata» ms, quando compare (se sta in una scheda in fila, quando la scheda si accende)
  const [valore, setValore] = useState(a);
  useEffect(() => { setValore(0); }, []);
  useQuandoCompare(ref, () => {
    let id = 0;
    const inizio = performance.now();
    const passo = (ora: number) => {
      const p = Math.min(1, (ora - inizio) / durata);
      setValore(a * (1 - Math.pow(1 - p, 3)));
      if (p < 1) id = requestAnimationFrame(passo);
    };
    id = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(id);
  });
  const testo = valore.toLocaleString('it-IT', { minimumFractionDigits: decimali, maximumFractionDigits: decimali });
  // data-vivo: testo che cambia da solo, le parole che compaiono non lo dividono
  return <span ref={ref} data-vivo="">{prima}{testo}{dopo}</span>;
};
