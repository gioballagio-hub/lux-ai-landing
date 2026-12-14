import React, { useEffect, useState } from 'react';
import { Search, Bell, ShoppingCart, Package, Disc, Droplet, Check, FileText, RotateCcw, Truck, PhoneCall, ClipboardList } from 'lucide-react';
import { useInVista } from './comuni';

// Ricostruzione del portale del caso, con prodotti, clienti e prezzi inventati.
// Quattro viste; quando la ricostruzione entra nello schermo le mostra una dopo l'altra una volta sola, poi resta
// ferma sull'ultima. Toccando un bottone si sceglie la vista e il giro si ferma.

type Vista = 'catalogo' | 'carrello' | 'ordine' | 'team';
const VISTE: { id: Vista; nome: string }[] = [
  { id: 'catalogo', nome: 'Catalogo' },
  { id: 'carrello', nome: 'Carrello' },
  { id: 'ordine', nome: 'Ordine' },
  { id: 'team', nome: 'Team' },
];

// Euro all'italiana, con il punto delle migliaia anche sotto i 10.000 (1.469,00 €)
const euro = (n: number) => n.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €";

const Disponibile: React.FC<{ si: boolean; testo: string }> = ({ si, testo }) => (
  <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${si ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{testo}</span>
);

const PRODOTTI = [
  { icona: Package, nome: 'Kit rialzo sospensioni 2,5"', codice: 'SO-24170', listino: 489, prezzo: 391.2, si: true, disp: 'A magazzino', promo: false },
  { icona: Disc, nome: 'Cerchio in lega 17x9, nero opaco', codice: 'CE-17905', listino: 245, prezzo: 208.25, si: false, disp: 'Su ordine · 12-15 gg', promo: false },
  { icona: Droplet, nome: 'Olio motore sintetico 5W-30, 5 l', codice: 'LU-05300', listino: 64.9, prezzo: 51.92, si: true, disp: 'A magazzino', promo: true },
];

const Catalogo: React.FC = () => (
  <div className="flex">
    <ul className="hidden md:block w-36 shrink-0 border-r border-gray-200 py-3 text-sm">
      {['Accessori', 'Cerchi', 'Ricambi', 'Lubrificanti', 'Vernici'].map((s, i) => (
        <li key={s} className={`px-4 py-2 ${i === 0 ? 'bg-gray-100 font-bold border-l-2 border-[#b5261e]' : 'text-gray-600'}`}>{s}</li>
      ))}
    </ul>
    <div className="flex-1 p-3 md:p-4 min-w-0">
      <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px]">
        <span className="px-2 py-1 rounded-full bg-gray-900 text-white">Il tuo veicolo: pick-up 2019-2024</span>
        <span className="px-2 py-1 rounded-full border border-gray-300 text-gray-600">Solo disponibili</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PRODOTTI.map((p, i) => (
          <div key={p.codice} className={`rounded-lg border border-gray-200 bg-white p-3 ${i === 2 ? 'hidden sm:block' : ''}`}>
            <div className="relative h-16 rounded bg-gray-100 flex items-center justify-center mb-2">
              <p.icona size={28} className="text-gray-400" />
              {p.promo && <span className="absolute top-1 left-1 px-1.5 rounded bg-[#D4AF37] text-black text-[10px] font-bold">Promo per te</span>}
            </div>
            <p className="font-bold text-[13px] leading-snug">{p.nome}</p>
            <p className="text-[11px] text-gray-500 mb-1.5">{p.codice}</p>
            <Disponibile si={p.si} testo={p.disp} />
            <p className="mt-2 text-[11px] text-gray-400 line-through">{euro(p.listino)}</p>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[13px]"><span className="text-gray-500 text-[11px]">Il tuo prezzo </span><b>{euro(p.prezzo)}</b></p>
              <span className="px-2 py-1 rounded bg-gray-900 text-white text-[11px] font-bold">Aggiungi</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Carrello: React.FC = () => (
  <div className="p-3 md:p-5 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_15rem] gap-4">
    <div>
      {PRODOTTI.slice(0, 2).map((p, i) => (
        <div key={p.codice} className="flex items-center gap-3 py-2.5 border-b border-gray-200 text-[13px]">
          <span className="w-9 h-9 shrink-0 rounded bg-gray-100 flex items-center justify-center"><p.icona size={18} className="text-gray-400" /></span>
          <span className="flex-1 min-w-0"><b className="block truncate">{p.nome}</b><span className="text-[11px] text-gray-500">{p.codice} · quantità {i === 0 ? 1 : 4}</span></span>
          <b className="whitespace-nowrap">{euro(p.prezzo * (i === 0 ? 1 : 4))}</b>
        </div>
      ))}
      <p className="mt-3 text-[12px] text-gray-500">Hai una lista di codici? <span className="underline">Ordine rapido</span>: la incolli e il carrello si riempie.</p>
    </div>
    <div className="rounded-lg bg-white border border-gray-200 p-4 text-[13px] self-start">
      <p className="flex justify-between"><span className="text-gray-500">Listino</span><span className="line-through text-gray-400">{euro(489 + 245 * 4)}</span></p>
      <p className="flex justify-between items-center mt-1"><span className="text-gray-500">Sconto della tua fascia</span><span className="inline-flex items-center gap-1 text-emerald-700 font-bold"><Check size={13} /> applicato</span></p>
      <p className="flex justify-between mt-3 pt-3 border-t border-gray-200 text-[15px]"><b>Totale</b><b>{euro(391.2 + 208.25 * 4)}</b></p>
      <p className="text-[11px] text-gray-500 mb-3">IVA esclusa</p>
      <span className="block text-center px-3 py-2 rounded bg-gray-900 text-white font-bold">Conferma l'ordine</span>
    </div>
  </div>
);

const STATI = ['Ricevuto', 'Confermato', 'In preparazione', 'Spedito'];

const Ordine: React.FC = () => (
  <div className="p-3 md:p-5 text-[13px]">
    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
      <p><b className="text-[15px]">Ordine 1042</b> <span className="text-gray-500">· 2 articoli</span></p>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-gray-300 font-bold text-[12px]"><RotateCcw size={13} /> Riordina</span>
    </div>
    <div className="grid grid-cols-4 gap-1.5 mb-5">
      {STATI.map((s, i) => (
        <div key={s}>
          <div className={`h-1.5 rounded-full mb-1.5 ${i < 3 ? 'bg-[#b5261e]' : 'bg-gray-200'}`} />
          <span className={`text-[10px] sm:text-[11px] ${i === 2 ? 'font-bold' : 'text-gray-500'}`}>{s}</span>
        </div>
      ))}
    </div>
    <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-2">Spedizioni</p>
    {[
      ['Spedizione 1', 'Spedita oggi', 'Tracciamento: 0123 4567 89', true],
      ['Spedizione 2', 'In preparazione', 'Parte appena arriva il cerchio', false],
    ].map(([n, s, d, ok]) => (
      <div key={n as string} className="flex items-center gap-3 py-2 border-b border-gray-200">
        <Truck size={16} className={ok ? 'text-emerald-700' : 'text-amber-700'} />
        <span className="flex-1"><b>{n}</b> · {s}<span className="block text-[11px] text-gray-500">{d}</span></span>
      </div>
    ))}
    <p className="mt-4 inline-flex items-center gap-2 text-gray-600"><FileText size={15} /> Fattura in PDF, da scaricare quando serve</p>
  </div>
);

const ORDINI_TEAM = [
  ['1045', 'Officina Esempio', 'dal cliente', 612.4, 'Da confermare', 'bg-amber-100 text-amber-800'],
  ['1044', 'Concessionaria B', 'dal cliente', 1184, 'Spedito', 'bg-emerald-100 text-emerald-800'],
  ['1043', 'Negozio C', 'dallo staff', 236.5, 'Spedito', 'bg-emerald-100 text-emerald-800'],
  ['1042', 'Officina Esempio', 'dal cliente', 1224.2, 'In preparazione', 'bg-sky-100 text-sky-800'],
] as const;

const Team: React.FC = () => (
  <div className="p-3 md:p-5 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_14rem] gap-4 text-[13px]">
    <div className="min-w-0">
      <div className="flex flex-wrap gap-1.5 mb-3 text-[11px]">
        {['Tutti', 'Da confermare', 'In preparazione', 'Spediti'].map((f, i) => (
          <span key={f} className={`px-2 py-1 rounded-full ${i === 0 ? 'bg-gray-900 text-white' : 'border border-gray-300 text-gray-600'}`}>{f}</span>
        ))}
      </div>
      {ORDINI_TEAM.map(([n, cliente, chi, tot, stato, colore]) => (
        <div key={n} className="flex items-center gap-3 py-2 border-b border-gray-200">
          <span className="text-gray-500 w-9">{n}</span>
          <span className="flex-1 min-w-0"><b className="block truncate">{cliente}</b><span className="text-[11px] text-gray-500">ordine fatto {chi}</span></span>
          <span className="hidden sm:inline whitespace-nowrap">{euro(tot)}</span>
          <span className={`px-2 py-0.5 rounded text-[11px] font-bold whitespace-nowrap ${colore}`}>{stato}</span>
        </div>
      ))}
    </div>
    <div className="rounded-lg bg-white border border-gray-200 p-4 self-start">
      <p className="flex items-start gap-2 mb-3"><PhoneCall size={15} className="mt-0.5 text-[#b5261e] shrink-0" /> <span><b className="block">Clienti da chiamare: 3</b><span className="text-[11px] text-gray-500">hanno guardato senza comprare</span></span></p>
      <p className="flex items-start gap-2"><ClipboardList size={15} className="mt-0.5 text-[#b5261e] shrink-0" /> <span><b className="block">Richieste di preventivo: 2</b><span className="text-[11px] text-gray-500">da preparare</span></span></p>
    </div>
  </div>
);

const PortaleRicostruito: React.FC = () => {
  const [ref, visto] = useInVista<HTMLDivElement>(0.35);
  const [vista, setVista] = useState<Vista>('catalogo');
  const [aMano, setAMano] = useState(false);

  // il giro delle viste, una volta sola
  useEffect(() => {
    if (!visto || aMano) return;
    const idx = VISTE.findIndex((v) => v.id === vista);
    if (idx >= VISTE.length - 1) return;
    const id = setTimeout(() => setVista(VISTE[idx + 1].id), 4200);
    return () => clearTimeout(id);
  }, [visto, aMano, vista]);

  const scegli = (v: Vista) => { setAMano(true); setVista(v); };

  return (
    <div ref={ref} data-no-compare="">
      <div className="flex justify-center mb-5">
        <div className="inline-flex flex-wrap justify-center p-1 rounded-lg border border-white/15" role="group" aria-label="Viste del portale">
          {VISTE.map((v) => (
            <button key={v.id} type="button" aria-pressed={vista === v.id} onClick={() => scegli(v.id)}
              className={`px-3 sm:px-4 py-2 rounded-md text-sm font-bold transition-colors ${vista === v.id ? (v.id === 'team' ? 'bg-[#D4AF37] text-black' : 'bg-white text-black') : 'text-gray-300'}`}>
              {v.nome}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-white/15 bg-[#f4f5f7] text-[#1f2328] text-left">
        {/* barra della finestra */}
        <div className="flex items-center gap-2 px-3 py-2 bg-[#2a2b30]">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" /><span className="w-2.5 h-2.5 rounded-full bg-white/25" /><span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="ml-2 px-3 py-0.5 rounded bg-white/10 text-[11px] text-gray-300">Portale clienti</span>
        </div>
        {/* testata del portale */}
        <div className="flex items-center gap-3 px-3 md:px-4 py-2.5 bg-white border-b border-gray-200">
          <img src="/caso/logo-magnus-su-chiaro.png" alt="Magnus" width={856} height={202} className="h-5 md:h-6 w-auto" />
          <div className="flex-1 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-100 text-[12px] text-gray-500 max-w-sm">
            <Search size={14} /> Cerca per codice, nome o veicolo
          </div>
          <div className="ml-auto flex items-center gap-3 text-gray-600">
            <span className="relative"><Bell size={17} /><span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#b5261e]" /></span>
            <span className="relative"><ShoppingCart size={17} /><span className="absolute -top-1.5 -right-2 px-1 rounded-full bg-gray-900 text-white text-[9px] font-bold">2</span></span>
            <span className="hidden md:inline text-[12px]">{vista === 'team' ? 'Staff' : 'Officina Esempio'}</span>
          </div>
        </div>
        <div key={vista} role="region" aria-label={`Portale ricostruito: ${VISTE.find((v) => v.id === vista)?.nome}`} className="vista-entra min-h-[34rem] md:min-h-[19rem]">
          {vista === 'catalogo' && <Catalogo />}
          {vista === 'carrello' && <Carrello />}
          {vista === 'ordine' && <Ordine />}
          {vista === 'team' && <Team />}
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-400 text-center">Per tutelare il know-how di Magnus, qui il portale è ricostruito: prodotti, clienti e prezzi sono inventati.</p>
    </div>
  );
};

export default PortaleRicostruito;
