import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// «La mappa che si pulisce»: il processo di un ordine a corsie (come nella notazione BPMN).
// Mentre si scorre: 1 com'è oggi, 2 si segnano i passaggi inutili, 3 spariscono, 4 quello che resta si automatizza.
// È un esempio semplificato e lo dice.

const CORSIE = ['Cliente', 'Commerciale', 'Magazzino', 'Amministrazione'];

type Passo = { id: number; corsia: number; testo: string; testoAuto?: string; inutile?: boolean; soloAuto?: boolean };
const PASSI: Passo[] = [
  { id: 0, corsia: 0, testo: 'Ordina al telefono o su WhatsApp', testoAuto: 'Ordina dal portale' },
  { id: 1, corsia: 1, testo: "Ricopia l'ordine nel gestionale", inutile: true },
  { id: 2, corsia: 1, testo: "Chiama il magazzino per sapere se c'è", inutile: true },
  { id: 3, corsia: 2, testo: 'Controlla e prepara', testoAuto: "Prepara l'ordine" },
  { id: 4, corsia: 1, testo: 'Richiama il cliente per confermare', inutile: true },
  { id: 5, corsia: 3, testo: 'Manda conferma e fattura', testoAuto: 'Conferma e fattura partono da sole' },
  { id: 6, corsia: 0, testo: "Chiede a che punto è l'ordine", inutile: true },
  { id: 7, corsia: 0, testo: "Vede da solo lo stato dell'ordine", soloAuto: true },
];
const ORDINE_OGGI = [0, 1, 2, 3, 4, 5, 6];
const ORDINE_DOPO = [0, 3, 5, 7];
const INUTILI = [1, 2, 4, 6];

// I box cambiano uno alla volta: secondi tra un box e il successivo
const PASSO = 0.45;
// Quanto aspetta ogni box prima di cambiare, quando si scorre in avanti (indietro tutto cambia subito)
type Tempi = { opacita: number; sposta: number; aspetto: number };
const tempiDi = (id: number, fase: number, entrata: boolean): Tempi => {
  const t = { opacita: 0, sposta: 0, aspetto: 0 };
  if (fase === 0 && entrata) t.opacita = Math.max(0, ORDINE_OGGI.indexOf(id)) * PASSO; // compaiono in ordine
  if (fase === 1 && INUTILI.includes(id)) t.opacita = t.aspetto = INUTILI.indexOf(id) * PASSO; // si segnano
  if (fase === 2) {
    if (INUTILI.includes(id)) t.opacita = INUTILI.indexOf(id) * 0.3; // spariscono
    else t.sposta = 1.2 + Math.max(0, ORDINE_DOPO.indexOf(id)) * 0.15; // poi gli altri si avvicinano
  }
  if (fase === 3) t.opacita = t.aspetto = Math.max(0, ORDINE_DOPO.indexOf(id)) * PASSO; // diventano d'oro
  return t;
};
// Ritardo della freccia k di ogni gruppo: si disegna dopo il box da cui parte
const ritardoFreccia = (gruppo: number, k: number, entrata: boolean) =>
  gruppo === 1 ? 2.1 + k * 0.3 : gruppo === 2 || entrata ? k * PASSO + 0.25 : 0;

const FASI = [
  { nome: 'Mappare', testo: 'Sette passaggi, tre persone e tre telefonate per un solo ordine.' },
  { nome: 'Migliorare', testo: 'Si segnano i passaggi che non servono.' },
  { nome: 'Più corto', testo: 'Si tolgono, e il processo si accorcia.' },
  { nome: 'Costruire', testo: 'Quello che si può automatizzare passa al programma.' },
];

// Va a capo per parole entro un numero massimo di caratteri
const aCapo = (t: string, max: number) => {
  const righe: string[] = [];
  let riga = '';
  t.split(' ').forEach((p) => {
    if ((riga + ' ' + p).trim().length > max && riga) { righe.push(riga); riga = p; } else riga = (riga + ' ' + p).trim();
  });
  if (riga) righe.push(riga);
  return righe;
};

type Disposizione = {
  vb: string; w: number; h: number; font: number; max: number;
  pos: (corsia: number, colonna: number, dopo: boolean) => { x: number; y: number };
  freccia: (a: { x: number; y: number }, b: { x: number; y: number }) => string;
  corsia: (i: number) => { x: number; y: number; w: number; h: number; lx: number; ly: number; verticale: boolean };
};

// Computer: corsie orizzontali, il tempo va da sinistra a destra
const ORIZZONTALE: Disposizione = {
  vb: '0 0 1000 440', w: 100, h: 60, font: 12, max: 14,
  pos: (c, col, dopo) => ({ x: dopo ? 160 + col * 220 : 150 + col * 122, y: 30 + c * 100 + 20 }),
  freccia: (a, b) => {
    const ax = a.x + 100, ay = a.y + 30, bx = b.x, by = b.y + 30, m = (ax + bx) / 2;
    return `M${ax},${ay} H${m} V${by} H${bx - 4}`;
  },
  corsia: (i) => ({ x: 0, y: 30 + i * 100, w: 1000, h: 100, lx: 12, ly: 30 + i * 100 + 55, verticale: false }),
};

// Telefono: corsie verticali, il tempo va dall'alto in basso
const VERTICALE: Disposizione = {
  vb: '0 0 360 560', w: 82, h: 56, font: 12, max: 11,
  pos: (c, col, dopo) => ({ x: 7 + c * 88, y: dopo ? 48 + col * 130 : 48 + col * 72 }),
  freccia: (a, b) => {
    const ax = a.x + 41, ay = a.y + 56, bx = b.x + 41, by = b.y, m = (ay + by) / 2;
    return `M${ax},${ay} V${m} H${bx} V${by - 4}`;
  },
  corsia: (i) => ({ x: 4 + i * 88, y: 0, w: 88, h: 560, lx: 4 + i * 88 + 44, ly: 26, verticale: true }),
};

// Titolo della mappa: sul telefono sta sopra il blocco fisso e scorre via, così la mappa ha tutto lo spazio
const Titolo: React.FC<{ className: string }> = ({ className }) => (
  <div className={`text-center ${className}`}>
    <h3 className="font-display font-bold text-2xl md:text-3xl">Com'è fatta una mappa.</h3>
    <p className="text-sm text-gray-400 mt-2">Una mappa è un disegno di come gira un lavoro. Qui un ordine, semplificato. Scorri.</p>
  </div>
);

const MappaProcesso: React.FC = () => {
  const blocco = useRef<HTMLDivElement>(null);
  const disegno = useRef<SVGSVGElement>(null);
  // fase e verso dello scorrimento: in avanti i box cambiano uno alla volta, indietro subito
  const [stato, setStato] = useState({ fase: 0, avanti: true });
  const { fase, avanti } = stato;
  // «fermo» com'è nell'HTML; «attesa» box nascosti finché la mappa non entra nello schermo; «via» compaiono in fila
  const [entrata, setEntrata] = useState<'fermo' | 'attesa' | 'via'>('fermo');
  const [d, setD] = useState<Disposizione>(ORIZZONTALE);
  // vero mentre la mappa è ferma sullo schermo: lì compare l'indicazione «Scorri per andare avanti»
  const [ferma, setFerma] = useState(false);

  useEffect(() => {
    const el = disegno.current;
    if (!el || !('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return;
    setEntrata('attesa');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setEntrata('via'); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const aggiorna = () => setD(mq.matches ? ORIZZONTALE : VERTICALE);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    // Calcolo diretto a ogni scorrimento: è leggero, e React non ridisegna se la fase non cambia
    const scorri = () => {
      const el = blocco.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const corsa = r.height - window.innerHeight;
      const p = corsa > 0 ? Math.min(1, Math.max(0, -r.top / corsa)) : 0;
      const f = Math.min(3, Math.floor(p * 4));
      setStato((s) => (s.fase === f ? s : { fase: f, avanti: f > s.fase }));
      // avanzamento continuo (da 0 a 1) per le linee e la barra: si vede che scorrendo si va avanti anche dentro una fase
      el.style.setProperty('--mappa-avanzamento', p.toFixed(4));
      const ora = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight;
      setFerma((x) => (x === ora ? x : ora));
    };
    scorri();
    window.addEventListener('scroll', scorri, { passive: true });
    window.addEventListener('resize', scorri);
    return () => { mq.removeEventListener('change', aggiorna); window.removeEventListener('scroll', scorri); window.removeEventListener('resize', scorri); };
  }, []);

  // Clic su una fase: porta lo scorrimento al punto giusto
  const vaiA = (f: number) => {
    const el = blocco.current;
    if (!el) return;
    const inizio = el.getBoundingClientRect().top + window.scrollY;
    const corsa = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: inizio + corsa * ((f + 0.5) / 4), behavior: 'smooth' });
  };

  const dopo = fase >= 2;
  const ordine = dopo ? ORDINE_DOPO : ORDINE_OGGI;
  // I passaggi tolti restano dov'erano mentre spariscono; quello nuovo entra dalla sua colonna
  const posDi = (p: Passo) => {
    if (dopo && ORDINE_DOPO.includes(p.id)) return d.pos(p.corsia, ORDINE_DOPO.indexOf(p.id), true);
    if (!dopo && p.soloAuto) return d.pos(p.corsia, ORDINE_DOPO.indexOf(p.id), true);
    return d.pos(p.corsia, Math.max(0, ORDINE_OGGI.indexOf(p.id)), false);
  };
  const frecce = (lista: number[]) =>
    lista.slice(1).map((id, i) => d.freccia(posDi(PASSI[lista[i]]), posDi(PASSI[id])));

  return (
    <>
    <Titolo className="md:hidden mt-24" />
    <div ref={blocco} className="relative mt-2 md:mt-24" style={{ height: '260vh' }}>
      {/* Indicazione ben visibile in basso, su telefono e computer, mentre la mappa è ferma: dice di scorrere, a che
          passo si è, e la barra d'oro si riempie man mano che si scorre. Sparisce all'ultimo passo */}
      <div aria-hidden="true" className={`fixed left-1/2 -translate-x-1/2 bottom-5 z-40 transition-opacity duration-300 ${ferma && fase < 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="relative overflow-hidden flex items-center gap-2 pl-4 pr-5 py-2.5 rounded-full border border-[#D4AF37]/70 bg-[#0a0a0a] text-white font-bold text-sm md:text-base whitespace-nowrap shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          <ChevronDown size={20} className="text-[#D4AF37] animate-bounce" />
          Scorri per andare avanti
          <span className="text-[#D4AF37] tabular-nums">{fase + 1}/4</span>
          <span className="absolute left-0 bottom-0 h-[3px] bg-[#D4AF37]" style={{ width: 'calc(var(--mappa-avanzamento, 0) * 100%)' }} />
        </div>
      </div>
      <div className="mappa-fissa sticky top-[84px] flex flex-col justify-center py-4">
        <Titolo className="hidden md:block mb-8" />

        {/* Telefono: i quattro passi in riga, con la linea che avanza */}
        <div className="md:hidden mb-4">
          <div className="relative flex justify-between px-2">
            <div className="absolute left-4 right-4 top-[11px] h-0.5 bg-white/15">
              <div className="h-full bg-[#D4AF37] transition-[width] duration-150" style={{ width: 'calc(min(1, var(--mappa-avanzamento, 0) * 4 / 3) * 100%)' }} />
            </div>
            {FASI.map((f, i) => (
              <button key={f.nome} onClick={() => vaiA(i)} className="relative flex flex-col items-center gap-1.5 w-16" aria-label={`Passo ${i + 1}: ${f.nome}`}>
                <span className={`w-6 h-6 rounded-full border-2 transition-colors ${i <= fase ? 'bg-[#D4AF37] border-[#D4AF37]' : 'bg-[#0e0e0e] border-white/30'}`} />
                <span className={`text-[11px] leading-tight text-center ${i === fase ? 'text-white font-bold' : 'text-gray-400'}`}>{f.nome}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-center">
          {/* Computer: i quattro passi in colonna; il pallino scende mentre si scorre */}
          <ol className="hidden md:block md:col-span-4 lg:col-span-3 relative" aria-label="Passi della mappa">
            <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-white/15">
              <div className="w-full bg-[#D4AF37] transition-[height] duration-150" style={{ height: 'calc(min(1, var(--mappa-avanzamento, 0) * 4 / 3) * 100%)' }} />
            </div>
            {FASI.map((f, i) => (
              <li key={f.nome} className="relative pl-10 pb-7 last:pb-0">
                <button onClick={() => vaiA(i)} className="text-left w-full" aria-current={i === fase ? 'step' : undefined}>
                  <span className={`absolute left-0 top-0.5 w-6 h-6 rounded-full border-2 transition-all duration-300 ${i < fase ? 'bg-[#D4AF37] border-[#D4AF37]' : i === fase ? 'bg-[#D4AF37] border-[#D4AF37] ring-4 ring-[#D4AF37]/25' : 'bg-[#0e0e0e] border-white/30'}`} />
                  <span className={`block font-display font-bold transition-colors ${i === fase ? 'text-white text-lg' : 'text-gray-400'}`}>{f.nome}</span>
                  <span className={`block testo text-sm mt-1 overflow-hidden transition-all duration-500 ${i === fase ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>{f.testo}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="md:col-span-8 lg:col-span-9">
          <svg ref={disegno} viewBox={d.vb} className="mappa mappa-svg w-full" role="img" aria-label={`Mappa del processo di un ordine, fase ${fase + 1}: ${FASI[fase].nome}`}>
            <defs>
              <marker id="punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill="#8a8a8a" />
              </marker>
              <marker id="punta-oro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill="#D4AF37" />
              </marker>
            </defs>

            {/* corsie */}
            {CORSIE.map((nome, i) => {
              const c = d.corsia(i);
              return (
                <g key={nome}>
                  <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={i % 2 ? '#0f0f0f' : '#131313'} stroke="#222" />
                  <text x={c.lx} y={c.ly} fill="#8f8f8f" fontSize={c.verticale ? 11 : 13} fontWeight={600} textAnchor={c.verticale ? 'middle' : 'start'}>{nome}</text>
                </g>
              );
            })}

            {/* frecce: un gruppo per ogni versione del processo, si passa dall'uno all'altro */}
            {[
              { lista: ORDINE_OGGI, visibile: fase <= 1, oro: false },
              { lista: [0, 3, 5], visibile: fase === 2, oro: false },
              { lista: ORDINE_DOPO, visibile: fase === 3, oro: true },
            ].map((g, k) => (
              <g key={k} style={{ opacity: g.visibile && entrata !== 'attesa' ? 1 : 0, transition: 'opacity 0.6s' }}>
                {(g.visibile ? frecce(g.lista) : []).map((dd, i) => (
                  <path
                    key={i} d={dd} fill="none" stroke={g.oro ? '#D4AF37' : '#6b6b6b'} strokeWidth={2} markerEnd={`url(#${g.oro ? 'punta-oro' : 'punta'})`}
                    pathLength={1}
                    className={entrata === 'attesa' ? undefined : 'disegna'}
                    style={{ animationDelay: `${avanti ? ritardoFreccia(k, i, entrata === 'via' && fase === 0) : 0}s` }}
                  />
                ))}
              </g>
            ))}

            {/* passaggi */}
            {PASSI.map((p) => {
              const inMappa = ordine.includes(p.id) && !(p.soloAuto && fase < 3);
              const segnato = p.inutile && fase === 1;
              const auto = fase === 3 && !p.inutile && p.id !== 3; // preparare l'ordine resta un lavoro fisico
              const { x, y } = posDi(p);
              const visibile = p.soloAuto ? fase === 3 : (p.inutile ? fase <= 1 : true);
              const t = avanti ? tempiDi(p.id, fase, entrata === 'via') : { opacita: 0, sposta: 0, aspetto: 0 };
              // testo di oggi e testo con il programma, uno sopra l'altro: si passa dall'uno all'altro con il box
              const scritta = (s: string, mostra: boolean, colore: string, peso: number) => {
                const righe = aCapo(s, d.max);
                return (
                  <text
                    x={d.w / 2} y={d.h / 2 - ((righe.length - 1) * d.font * 1.15) / 2 + d.font * 0.35} textAnchor="middle" fontSize={d.font} fill={colore} fontWeight={peso}
                    style={{ opacity: mostra ? 1 : 0, transition: `opacity 0.4s ease ${t.aspetto}s, fill 0.6s ease ${t.aspetto}s` }}
                  >
                    {righe.map((r, i) => <tspan key={i} x={d.w / 2} dy={i === 0 ? 0 : d.font * 1.15}>{r}</tspan>)}
                  </text>
                );
              };
              return (
                <g
                  key={p.id}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: entrata !== 'attesa' && visibile && (inMappa || fase <= 1) ? (segnato ? 0.55 : 1) : 0,
                    transition: `transform 0.8s ease ${t.sposta}s, opacity 0.5s ease ${t.opacita}s`,
                  }}
                >
                  <rect
                    width={d.w}
                    height={d.h}
                    rx={8}
                    fill={auto ? '#D4AF37' : '#1a1a1a'}
                    stroke={auto ? '#D4AF37' : segnato ? '#9a9a9a' : '#3a3a3a'}
                    style={{ strokeDasharray: segnato ? '5 4' : '400 0', transition: `fill 0.6s ease ${t.aspetto}s, stroke 0.6s ease ${t.aspetto}s, stroke-dasharray 0.3s ease ${t.aspetto}s` }}
                  />
                  {scritta(p.testo, !(fase === 3 && p.testoAuto), auto && !p.testoAuto ? '#0a0a0a' : '#e5e5e5', auto && !p.testoAuto ? 700 : 500)}
                  {p.testoAuto && scritta(p.testoAuto, fase === 3, auto ? '#0a0a0a' : '#e5e5e5', auto ? 700 : 500)}
                  {/* il passaggio inutile si cancella con una riga che si disegna */}
                  {segnato && (
                    <line x1={6} y1={6} x2={d.w - 6} y2={d.h - 6} stroke="#bdbdbd" strokeWidth={1.5} pathLength={1} className="disegna" style={{ animationDelay: `${t.aspetto + 0.15}s`, animationDuration: '0.35s' }} />
                  )}
                </g>
              );
            })}
          </svg>
            <p className="md:hidden mt-3 text-white text-base min-h-[4.5rem]" aria-live="polite">{FASI[fase].testo}</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default MappaProcesso;
