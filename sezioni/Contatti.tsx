import React from 'react';
import { Play } from 'lucide-react';
import { EMAIL, Evidenzia, PulsanteChiamata } from '../components/comuni';
import ModuloContatto from '../components/ModuloContatto';

// Tre strade di contatto: scrivere con il modulo, prenotare subito la chiamata, oppure informarsi prima con il video
const Contatti: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <section className="py-24 md:py-32 px-6 border-t border-white/5" id="contatti">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="font-display font-extrabold text-5xl md:text-6xl leading-tight mb-6">Parliamone.</h2>
      <p className="testo text-lg md:text-xl mb-10">
        Raccontaci come lavorate oggi o di cosa avete bisogno. Ti ricontattiamo per <Evidenzia>15 minuti al telefono, gratis</Evidenzia>: ci fai
        le domande che hai e vediamo insieme dove possiamo esserti utili.
      </p>
      <ModuloContatto />
      <p className="mt-12 mb-5 text-gray-400">Preferisci scegliere subito il giorno della chiamata?</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <PulsanteChiamata />
        <button
          onClick={onVideo}
          className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors"
        >
          <Play size={18} className="text-[#D4AF37]" /> Prima guardo il video
        </button>
      </div>
      <p className="mt-10 text-gray-400">
        Oppure scrivici a <a href={`mailto:${EMAIL}`} className="text-white underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]">{EMAIL}</a>
      </p>
      <p className="mt-4 text-gray-400">
        Devi parlarne con il titolare o con un socio? <a href="/in-breve/" className="text-white underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]">Ecco AIXUM in una pagina, da inoltrare o stampare.</a>
      </p>
    </div>
  </section>
);

export default Contatti;
