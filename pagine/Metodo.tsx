import React from 'react';
import { Play } from 'lucide-react';
import { Evidenzia, ParoleCheCadono, ParoleCheCompaiono, PulsanteChiamata } from '../components/comuni';
import ComeLavoro from '../sezioni/ComeLavoro';
import SuMisura from '../sezioni/SuMisura';
import CosaRicevi from '../sezioni/CosaRicevi';

// Pagina «Il metodo»: come lavoriamo passo per passo, la mappa di un processo, perché su misura e cosa si riceve.
// Sta a parte per tenere corta la home; ci si arriva dal menu.
const Metodo: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <>
    <section className="pt-36 md:pt-44 pb-4 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-gray-400 text-base mb-5">Il metodo</p>
        <h1 className="font-display font-extrabold leading-[1.05] text-5xl md:text-6xl mb-8">
          <ParoleCheCadono testo="Come lavoriamo." />
        </h1>
        {/* compare parola per parola mentre il titolo cade; data-no-compare: ha già il suo effetto */}
        <p data-no-compare="" className="testo text-lg md:text-xl max-w-2xl mx-auto">
          <ParoleCheCompaiono inizio={1.0} testo="Se automatizzi un processo senza migliorarlo, produci inefficienza in automatico." />{' '}
          <Evidenzia><ParoleCheCompaiono inizio={1.0} da={10} testo="Per questo partiamo dal processo." /></Evidenzia>
        </p>
      </div>
    </section>

    <ComeLavoro senzaTitolo />
    <SuMisura />
    <CosaRicevi />

    <section id="metodo-contatti" className="py-24 md:py-32 px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display font-extrabold text-4xl md:text-5xl mb-6">Hai voglia di approfondire?</h2>
        <p className="testo text-lg mb-10">Raccontaci come lavorate oggi o di cosa avete bisogno. 15 minuti al telefono, gratis.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <PulsanteChiamata />
          <button onClick={onVideo} className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors">
            <Play size={18} className="text-[#D4AF37]" /> Guarda il video
          </button>
        </div>
      </div>
    </section>
  </>
);

export default Metodo;
