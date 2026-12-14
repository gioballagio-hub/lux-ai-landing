import React, { useEffect, useState } from 'react';
import { PulsanteChiamata } from './comuni';

// Quanto costa in un anno il tempo passato su attività ripetitive: persone × ore a settimana × costo orario × 46
// settimane. I numeri li mette chi legge; il costo orario parte dalla media italiana del 2025 (Eurostat, tabella
// lc_lci_lev, industria, costruzioni e servizi esclusa la pubblica amministrazione: 32 euro l'ora).
const SETTIMANE = 46;
// Punto delle migliaia sempre, anche a quattro cifre (in italiano toLocaleString scrive «8800» ma «17.700»)
const conPunti = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const COSTO_MEDIO = 32;

// «max» è la fine della barra; nel campo si può scrivere fino a «maxCampo» (per esempio un'azienda con più persone)
type Campo = { id: string; etichetta: string; min: number; max: number; maxCampo: number; valore: number; cambia: (v: number) => void; unita: string };

// Il numero si può scrivere liberamente; si corregge (dentro i limiti) quando si esce dal campo
const Riga: React.FC<{ c: Campo }> = ({ c }) => {
  const [testo, setTesto] = useState(String(c.valore));
  useEffect(() => { setTesto(String(c.valore)); }, [c.valore]);
  const conferma = () => {
    const n = Math.round(Number(testo));
    const giusto = Number.isFinite(n) && testo.trim() !== '' ? Math.min(c.maxCampo, Math.max(c.min, n)) : c.valore;
    c.cambia(giusto);
    setTesto(String(giusto));
  };
  return (
  <div>
    <label htmlFor={c.id} className="block text-white font-medium mb-2">{c.etichetta}</label>
    <div className="flex items-center gap-4">
      <input
        type="range"
        min={c.min}
        max={c.max}
        value={Math.min(c.valore, c.max)}
        onChange={(e) => c.cambia(Number(e.target.value))}
        aria-label={c.etichetta}
        className="flex-1 [accent-color:#D4AF37] cursor-pointer"
      />
      <span className="flex items-center gap-1.5 shrink-0">
        <input
          id={c.id}
          type="number"
          inputMode="numeric"
          min={c.min}
          max={c.maxCampo}
          value={testo}
          onChange={(e) => {
            setTesto(e.target.value);
            const n = Number(e.target.value);
            if (e.target.value.trim() === '' || !Number.isFinite(n)) return;
            if (n > c.maxCampo) c.cambia(c.maxCampo);
            else if (n >= c.min) c.cambia(Math.round(n));
          }}
          onBlur={conferma}
          className="w-16 px-2 py-1.5 rounded-lg bg-[#111] border border-white/15 text-white text-right tabular-nums"
        />
        <span className="text-gray-400 text-sm w-12">{c.unita}</span>
      </span>
    </div>
  </div>
  );
};

// Chiuso all'inizio: si apre con il pulsante, così chi non lo vuole non lo vede
const Calcolatore: React.FC = () => {
  const [aperto, setAperto] = useState(false);
  const [persone, setPersone] = useState(2);
  const [ore, setOre] = useState(3);
  const [costo, setCosto] = useState(COSTO_MEDIO);
  const oreAnno = persone * ore * SETTIMANE;
  const euroAnno = Math.round((oreAnno * costo) / 100) * 100;
  const campi: Campo[] = [
    { id: 'calc-persone', etichetta: 'Quante persone fanno queste attività?', min: 1, max: 30, maxCampo: 500, valore: persone, cambia: setPersone, unita: 'persone' },
    { id: 'calc-ore', etichetta: 'Quante ore a settimana ci passa ognuna?', min: 1, max: 40, maxCampo: 40, valore: ore, cambia: setOre, unita: 'ore' },
    { id: 'calc-costo', etichetta: 'Quanto costa all\'azienda un\'ora di lavoro, con stipendio, contributi e spese?', min: 15, max: 100, maxCampo: 200, valore: costo, cambia: setCosto, unita: '€ l\'ora' },
  ];
  return (
    <div className="mt-20 max-w-3xl mx-auto" id="calcolatore">
      <h3 className="font-display font-bold text-2xl md:text-3xl text-center mb-4">Quanto vi costa il tempo perso?</h3>
      <p className="testo text-lg text-center max-w-2xl mx-auto">
        Pensa alle attività che hai spuntato: lavori ripetitivi, informazioni da cercare, conti a mano. Inserisci i
        tuoi numeri e vedi quanto valgono in un anno.
      </p>
      {!aperto && (
        <div className="text-center mt-8">
          <button
            onClick={() => setAperto(true)}
            aria-expanded={false}
            aria-controls="calcolatore-campi"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border-2 border-[#D4AF37] text-[#D4AF37] font-bold hover:bg-[#D4AF37] hover:text-black transition-colors"
          >
            Calcola quanto vi costa
          </button>
        </div>
      )}
      {aperto && (
      <div id="calcolatore-campi" className="vista-entra mt-10">
      <div className="space-y-7">
        {campi.map((c) => <Riga key={c.id} c={c} />)}
      </div>
      <p className="mt-3 text-sm text-gray-400">
        Il valore di partenza, {COSTO_MEDIO} € l'ora, è il costo medio di un'ora di lavoro in Italia nel 2025 secondo
        Eurostat. Metti quello della tua azienda.
      </p>

      {/* data-no-compare: il risultato cambia mentre si muovono le barre, deve restare sempre visibile */}
      <div className="mt-10 text-center" aria-live="polite" data-no-compare="">
        <p data-vivo="" className="font-display font-extrabold text-3xl md:text-4xl text-[#D4AF37] tabular-nums">
          Ogni anno: circa {conPunti(euroAnno)} € e {conPunti(oreAnno)} ore.
        </p>
        <p className="testo mt-5 max-w-2xl mx-auto">
          Il calcolo conta {SETTIMANE} settimane di lavoro l'anno. Non tutto questo tempo si può recuperare: la mappatura
          serve proprio a capire quanta parte si può togliere o automatizzare.
        </p>
        <p className="mt-3 text-sm text-gray-400">Nessun dato viene inviato: il calcolo si fa solo qui, nella pagina.</p>
        <PulsanteChiamata testo="Parliamone" className="mt-8" />
      </div>
      </div>
      )}
    </div>
  );
};

export default Calcolatore;
