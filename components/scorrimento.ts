// Regia dello scorrimento: gli effetti non vanno a tempo, li fa avanzare chi scorre la pagina.
// Ogni «scena» è un elemento. Quando il suo bordo alto sale oltre «parte» (frazione dell'altezza dello schermo,
// contata dall'alto) si accende; da lì il suo avanzamento va da 0 a 1 mentre sale ancora di «corsa» schermi.
// Le animazioni CSS della scena (anche dei figli) restano in pausa e il loro punto segue l'avanzamento: se ci si
// ferma si fermano, se si torna su tornano indietro, se si scorre in fretta corrono. A 1 finiscono e la scena esce.
// Le animazioni che si ripetono all'infinito (linee che scorrono, puntini) restano a tempo.
// «riga»: sulla stessa riga gli elementi più a destra partono un po' dopo, per leggere da sinistra a destra.
// «aTempo»: lo scorrimento decide solo quando parte; poi l'effetto va fino in fondo da solo, alla sua velocità
// (per i titoli che piovono e le lettere che si riordinano, che a metà non devono fermarsi).

// Dove cominciano gli effetti: quando il bordo alto di un elemento sale al 70% dell'altezza dello schermo (contata
// dall'alto), cioè poco sotto la metà, vicino a dove si legge, e non appena spunta in basso. Si cambia solo qui.
export const LINEA = 0.7;

export type Scena = {
  el: Element;
  parte?: number;
  corsa?: number;
  riga?: number;
  aTempo?: boolean;
  accendi?: () => void | (() => void);
  avanza?: (p: number) => void;
};

type Viva = Scena & { acceso: boolean; animazioni: Animation[]; durata: number; pulizia?: () => void };

const scene = new Set<Viva>();
let prenotato = 0;
let inAscolto = false;

const fine = (a: Animation) => Number(a.effect?.getComputedTiming().endTime ?? 0);

function chiudi(s: Viva) {
  if (!scene.delete(s)) return;
  s.animazioni.forEach((a) => a.finish());
  s.pulizia?.();
}

function giro() {
  prenotato = 0;
  const alto = window.innerHeight;
  const largo = window.innerWidth;
  const sceso = window.scrollY;
  const fondo = Math.max(0, document.documentElement.scrollHeight - alto); // quanto si può scendere al massimo
  // prima si leggono tutte le posizioni, poi si scrive: il browser ricalcola la pagina una volta sola
  const misure = [...scene].map((s) => [s, s.el.getBoundingClientRect()] as const);
  for (const [s, r] of misure) {
    if (!scene.has(s)) continue;
    // posizione del bordo alto in cui la scena comincia (p = 0) e in cui finisce (p = 1)
    let inizio = ((s.parte ?? LINEA) - (s.riga ?? 0) * Math.max(0, r.left / largo)) * alto;
    let arrivo = inizio - (s.corsa ?? 0.3) * alto;
    // vicino al fondo della pagina non si sale abbastanza: il percorso si accorcia e finisce quando si arriva in fondo
    const piuInAlto = r.top + sceso - fondo;
    if (piuInAlto > arrivo) {
      arrivo = piuInAlto;
      inizio = Math.min(Math.max(inizio, arrivo + 0.2 * alto), alto);
    }
    const p = inizio <= arrivo ? 1 : Math.min(1, Math.max(0, (inizio - r.top) / (inizio - arrivo)));
    if (!s.acceso) {
      if (p <= 0) continue;
      s.acceso = true;
      const pulizia = s.accendi?.();
      if (pulizia) s.pulizia = pulizia;
      s.animazioni = s.el.getAnimations({ subtree: true }).filter((a) => Number.isFinite(fine(a)));
      if (s.aTempo) {
        scene.delete(s);
        Promise.allSettled(s.animazioni.map((a) => a.finished)).then(() => s.pulizia?.());
        continue;
      }
      s.animazioni.forEach((a) => a.pause());
      s.durata = Math.max(0, ...s.animazioni.map(fine));
    }
    s.animazioni.forEach((a) => { a.currentTime = p * s.durata; });
    s.avanza?.(p);
    if (p >= 1) chiudi(s);
  }
}

const prenota = () => { if (!prenotato) prenotato = requestAnimationFrame(giro); };

// Mette in regia una scena; restituisce come toglierla (a quel punto l'effetto si completa subito)
export function inScena(s: Scena): () => void {
  const viva: Viva = { ...s, acceso: false, animazioni: [], durata: 0 };
  scene.add(viva);
  if (!inAscolto) {
    inAscolto = true;
    window.addEventListener('scroll', prenota, { passive: true });
    window.addEventListener('resize', prenota);
  }
  prenota();
  return () => chiudi(viva);
}

// Già sullo schermo quando la pagina si apre: queste cose non aspettano lo scorrimento
export const giaVisibile = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
