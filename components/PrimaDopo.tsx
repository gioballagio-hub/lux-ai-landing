import React, { useRef, useState } from 'react';
import { ShoppingCart } from 'lucide-react';

// «Prima/dopo da trascinare»: una maniglia d'oro sposta il confine tra il prima e il portale.
// PROVVISORIO: a destra c'è una ricostruzione del portale. Va sostituita con una schermata vera, con i dati oscurati.

const Prima: React.FC = () => (
  <div className="absolute inset-0 bg-[#141414] p-5 md:p-8 flex flex-col gap-2.5 text-sm md:text-base">
    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Prima</p>
    {[
      ['Cliente A', 'È disponibile il codice 1042?', '08:12'],
      ['Cliente B', 'Mi rimandi il listino aggiornato?', '08:40'],
      ['Cliente A', 'Allora? Mi serve per domani', '09:55'],
      ['Cliente C', 'A che punto è il mio ordine?', '10:03'],
      ['Cliente B', 'Che sconto ho su questi?', '11:21'],
    ].map(([chi, testo, ora], i) => (
      <div key={i} className={`max-w-[46%] rounded-2xl px-4 py-2 bg-[#222] ${i % 2 ? 'ml-6' : ''}`}>
        <p className="text-[11px] text-gray-400">{chi} · {ora}</p>
        <p className="text-gray-100">{testo}</p>
      </div>
    ))}
    <div className="mt-auto flex gap-3">
      <span className="px-3 py-2 rounded bg-[#e9d77a] text-black text-xs rotate-[-3deg]">richiamare B per conferma</span>
      <span className="px-3 py-2 rounded bg-[#e9d77a] text-black text-xs rotate-[2deg]">listino.pdf v3 o v4?</span>
    </div>
  </div>
);

const Dopo: React.FC = () => (
  <div className="absolute inset-0 bg-[#0e0e0e] p-5 md:p-8 flex flex-col text-sm md:text-base">
    <div className="flex items-center justify-between mb-4">
      <span className="flex items-center gap-2 text-gray-300"><ShoppingCart size={16} /> Carrello <span className="px-2 rounded-full bg-[#D4AF37] text-black text-xs font-bold">2</span></span>
      <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Con il portale</p>
    </div>
    {[['Articolo A-1042', '128,00 €', 'Disponibile'], ['Articolo B-2210', '64,50 €', 'Disponibile'], ['Articolo C-0315', '212,00 €', 'In arrivo']].map(([a, p, d]) => (
      <div key={a} className="flex items-center justify-between gap-3 py-3 border-b border-white/10">
        <span>{a}</span>
        <span className="text-gray-400 hidden sm:inline">{d}</span>
        <span className="text-gray-300">{p}</span>
      </div>
    ))}
    <p className="py-3 text-gray-400">Sconto della tua fascia <span className="text-[#D4AF37] font-bold">applicato</span></p>
    <div className="mt-auto">
      <p className="text-xs text-gray-400 mb-2">Il tuo ordine</p>
      <div className="grid grid-cols-4 gap-2 text-[11px] md:text-xs">
        {['Ricevuto', 'Confermato', 'In preparazione', 'Spedito'].map((s, i) => (
          <div key={s}><div className={`h-1.5 rounded-full mb-1.5 ${i < 3 ? 'bg-[#D4AF37]' : 'bg-white/15'}`} /><span className={i === 2 ? 'text-white font-bold' : 'text-gray-400'}>{s}</span></div>
        ))}
      </div>
    </div>
  </div>
);

const PrimaDopo: React.FC = () => {
  const [confine, setConfine] = useState(50);
  const riquadro = useRef<HTMLDivElement>(null);
  // Dove è partito il dito e se il gesto è già deciso: 'x' sposta il confine, 'y' è lo scorrimento della pagina
  const gesto = useRef<{ x: number; y: number; verso: '' | 'x' | 'y' } | null>(null);
  const portaA = (x: number) => {
    const r = riquadro.current?.getBoundingClientRect();
    if (r && r.width > 0) setConfine(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };
  // Si trascina da qualunque punto, col mouse o col dito. Con il dito il confine si muove solo se il gesto va più
  // in orizzontale che in verticale (o con un tocco secco); in verticale la pagina scorre (touch-pan-y).
  const giu = (e: React.PointerEvent<HTMLDivElement>) => {
    const mouse = e.pointerType === 'mouse';
    gesto.current = { x: e.clientX, y: e.clientY, verso: mouse ? 'x' : '' };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (mouse) portaA(e.clientX);
  };
  const muovi = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesto.current;
    if (!g) return;
    if (!g.verso) {
      const dx = Math.abs(e.clientX - g.x), dy = Math.abs(e.clientY - g.y);
      if (dx < 6 && dy < 6) return;
      g.verso = dx > dy ? 'x' : 'y';
    }
    if (g.verso === 'x') portaA(e.clientX);
  };
  const su = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gesto.current && gesto.current.verso !== 'y') portaA(e.clientX);
    gesto.current = null;
  };
  const annulla = () => { gesto.current = null; };
  return (
    <div data-no-compare="">
      <div
        ref={riquadro}
        onPointerDown={giu}
        onPointerMove={muovi}
        onPointerUp={su}
        onPointerCancel={annulla}
        className="relative h-[26rem] md:h-[24rem] rounded-xl overflow-hidden border border-white/15 select-none touch-pan-y cursor-ew-resize"
      >
        <Dopo />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - confine}% 0 0)` }}>
          <Prima />
        </div>
        {/* Per la tastiera e i lettori di schermo resta un input range invisibile; mouse e dito li gestisce il riquadro */}
        <input
          type="range"
          min={0}
          max={100}
          value={confine}
          onChange={(e) => setConfine(Number(e.target.value))}
          aria-label="Sposta il confine tra prima e con il portale"
          className="peer absolute inset-0 z-10 w-full h-full opacity-0 pointer-events-none"
        />
        <div className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] pointer-events-none peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-white" style={{ left: `${confine}%` }}>
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-10 h-10 rounded-full bg-[#D4AF37] text-black font-bold flex items-center justify-center shadow-lg">⇆</span>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-400">Trascina la maniglia. Ricostruzione a scopo illustrativo: nomi e codici sono inventati.</p>
    </div>
  );
};

export default PrimaDopo;
