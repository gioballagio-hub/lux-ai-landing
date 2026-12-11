import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { riduciMovimento } from './comuni';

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

const MappaProcesso: React.FC = () => {
  const blocco = useRef<HTMLDivElement>(null);
  const [fase, setFase] = useState(0);
  const [d, setD] = useState<Disposizione>(ORIZZONTALE);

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
      setFase(Math.min(3, Math.floor(p * 4)));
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
    window.scrollTo({ top: inizio + corsa * ((f + 0.5) / 4), behavior: riduciMovimento() ? 'auto' : 'smooth' });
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
    <div ref={blocco} className="relative mt-24" style={{ height: '260vh' }}>
      <div className="sticky top-[84px] h-[calc(100vh-96px)] flex flex-col justify-center py-4">
        <div className="text-center mb-6 md:mb-8">
          <h3 className="font-display font-bold text-2xl md:text-3xl">Com'è fatta una mappa.</h3>
          <p className="text-sm text-gray-400 mt-2">Una mappa è un disegno di come gira un lavoro. Qui un ordine, semplificato. Scorri.</p>
        </div>

        {/* Telefono: i quattro passi in riga, con la linea che avanza */}
        <div className="md:hidden mb-4">
          <div className="relative flex justify-between px-2">
            <div className="absolute left-4 right-4 top-[11px] h-0.5 bg-white/15">
              <div className="h-full bg-[#D4AF37] transition-[width] duration-500" style={{ width: `${(fase / 3) * 100}%` }} />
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
              <div className="w-full bg-[#D4AF37] transition-[height] duration-500" style={{ height: `${(fase / 3) * 100}%` }} />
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
            <li className={`pl-10 pt-6 text-sm text-gray-400 flex items-center gap-2 transition-opacity ${fase < 3 ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
              <ChevronDown size={16} className="text-[#D4AF37] animate-bounce" /> Scorri per andare avanti
            </li>
          </ol>

          <div className="md:col-span-8 lg:col-span-9">
          <svg viewBox={d.vb} className="mappa w-full max-h-[56vh] md:max-h-[60vh]" role="img" aria-label={`Mappa del processo di un ordine, fase ${fase + 1}: ${FASI[fase].nome}`}>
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
              <g key={k} style={{ opacity: g.visibile ? 1 : 0, transition: 'opacity 0.6s' }}>
                {(g.visibile ? frecce(g.lista) : []).map((dd, i) => (
                  <path key={i} d={dd} fill="none" stroke={g.oro ? '#D4AF37' : '#6b6b6b'} strokeWidth={2} markerEnd={`url(#${g.oro ? 'punta-oro' : 'punta'})`} />
                ))}
              </g>
            ))}

            {/* passaggi */}
            {PASSI.map((p) => {
              const inMappa = ordine.includes(p.id) && !(p.soloAuto && fase < 3);
              const segnato = p.inutile && fase === 1;
              const auto = fase === 3 && !p.inutile && p.id !== 3; // preparare l'ordine resta un lavoro fisico
              const { x, y } = posDi(p);
              const testo = fase === 3 && p.testoAuto ? p.testoAuto : p.testo;
              const righe = aCapo(testo, d.max);
              const visibile = p.soloAuto ? fase === 3 : (p.inutile ? fase <= 1 : true);
              return (
                <g
                  key={p.id}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: visibile && (inMappa || fase <= 1) ? (segnato ? 0.55 : 1) : 0,
                    transition: 'transform 0.8s ease, opacity 0.6s ease',
                  }}
                >
                  <rect
                    width={d.w}
                    height={d.h}
                    rx={8}
                    fill={auto ? '#D4AF37' : '#1a1a1a'}
                    stroke={auto ? '#D4AF37' : segnato ? '#9a9a9a' : '#3a3a3a'}
                    strokeDasharray={segnato ? '5 4' : undefined}
                    style={{ transition: 'fill 0.6s, stroke 0.6s' }}
                  />
                  <text x={d.w / 2} y={d.h / 2 - ((righe.length - 1) * d.font * 1.15) / 2 + d.font * 0.35} textAnchor="middle" fontSize={d.font} fill={auto ? '#0a0a0a' : '#e5e5e5'} fontWeight={auto ? 700 : 500} textDecoration={segnato ? 'line-through' : undefined}>
                    {righe.map((r, i) => <tspan key={i} x={d.w / 2} dy={i === 0 ? 0 : d.font * 1.15}>{r}</tspan>)}
                  </text>
                </g>
              );
            })}
          </svg>
            <p className="md:hidden mt-3 text-white text-base min-h-[4.5rem]" aria-live="polite">{FASI[fase].testo}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MappaProcesso;
