import React, { useEffect, useState } from 'react';
import { Play, Check } from 'lucide-react';
import { Evidenzia, PulsanteChiamata, ParoleCheCadono, ParoleCheCompaiono } from '../components/comuni';

// Le domande che i clienti fanno ogni giorno galleggiano intorno al titolo; una alla volta trovano la risposta del portale.
// «quando»: da quale larghezza di schermo si vede (sul telefono solo due, ai lati del titolo solo sugli schermi larghi)
type Quando = 'sempre' | 'md' | 'xl';
const DOMANDE: { t: string; r: string; pos: string; quando: Quando; rot: string; dur: string; rit: string }[] = [
  { t: '«È disponibile?»', r: 'Disponibile', pos: 'left-[4%] top-[100px]', quando: 'sempre', rot: '-3deg', dur: '9s', rit: '0.2s' },
  { t: '«A che punto è il mio ordine?»', r: 'Spedito', pos: 'left-[36%] top-[92px]', quando: 'md', rot: '-2deg', dur: '10s', rit: '1s' },
  { t: '«Mi rimandi il PDF?»', r: 'PDF scaricato', pos: 'right-[4%] top-[140px] md:top-[108px]', quando: 'sempre', rot: '3deg', dur: '12s', rit: '1.4s' },
  { t: '«Hai il listino nuovo?»', r: 'Listino aggiornato', pos: 'left-[3%] top-[350px]', quando: 'xl', rot: '2deg', dur: '11s', rit: '0.6s' },
  { t: '«Che sconto ho?»', r: 'Sconto applicato', pos: 'right-[4%] top-[320px]', quando: 'xl', rot: '2deg', dur: '10s', rit: '1.8s' },
  { t: '«Mi confermi l\'ordine?»', r: 'Ordine confermato', pos: 'right-[7%] top-[460px]', quando: 'xl', rot: '-3deg', dur: '9s', rit: '2.2s' },
];
const CLASSE_QUANDO: Record<Quando, string> = { sempre: 'inline-block', md: 'hidden md:inline-block', xl: 'hidden xl:inline-block' };

// Indice della domanda che in questo momento mostra la risposta (-1 = nessuna)
function useRispostaAttiva() {
  const [attiva, setAttiva] = useState(-1);
  useEffect(() => {
    const md = window.matchMedia('(min-width: 768px)').matches;
    const xl = window.matchMedia('(min-width: 1280px)').matches;
    const giro = DOMANDE.map((d, i) => (d.quando === 'sempre' || (d.quando === 'md' && md) || (d.quando === 'xl' && xl) ? i : -1)).filter((i) => i >= 0);
    let k = 0;
    let spegni: ReturnType<typeof setTimeout>;
    const accendi = () => {
      setAttiva(giro[k % giro.length]);
      k += 1;
      spegni = setTimeout(() => setAttiva(-1), 2200);
    };
    const avvio = setTimeout(accendi, 1800);
    const id = setInterval(accendi, 3000);
    return () => { clearTimeout(avvio); clearTimeout(spegni); clearInterval(id); };
  }, []);
  return attiva;
}

const Apertura: React.FC<{ onVideo: () => void }> = ({ onVideo }) => {
  const attiva = useRispostaAttiva();
  return (
  <section className="relative overflow-hidden pt-52 pb-24 md:pb-32 px-6">
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {DOMANDE.map((d, i) => {
        const on = attiva === i;
        return (
          <span
            key={d.t}
            className={`domanda absolute ${d.pos} ${CLASSE_QUANDO[d.quando]} px-4 py-2 rounded-full border text-sm md:text-base whitespace-nowrap transition-colors duration-500 ${on ? 'bg-[#D4AF37] border-[#D4AF37] text-black' : 'bg-[#111] border-white/15 text-gray-400'}`}
            style={{ ['--r' as any]: d.rot, ['--t' as any]: d.dur, ['--d' as any]: d.rit }}
          >
            <span className="inline-grid">
              <span className={`[grid-area:1/1] transition-opacity duration-500 ${on ? 'opacity-0' : 'opacity-100'}`}>{d.t}</span>
              <span className={`[grid-area:1/1] inline-flex items-center justify-center gap-1.5 font-bold transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}>
                <Check size={16} strokeWidth={3} /> {d.r}
              </span>
            </span>
          </span>
        );
      })}
    </div>

    {/* Tutto centrato, il video sotto, grande */}
    <div className="relative max-w-4xl mx-auto text-center">
      <p className="text-gray-400 text-base mb-5">AIXUM · Software su misura per PMI</p>
      <h1 className="font-display font-extrabold leading-[1.05] text-5xl sm:text-6xl md:text-7xl mb-8">
        <ParoleCheCadono testo="Prima il processo," /><br />
        <span className="text-[#D4AF37]"><ParoleCheCadono testo="poi il software." da={3} /></span>
      </h1>
      {/* compare parola per parola mentre il titolo finisce di cadere; data-no-compare: ha già il suo effetto */}
      <p data-no-compare="" className="testo text-lg md:text-xl max-w-2xl mx-auto mb-10">
        <ParoleCheCompaiono inizio={1.2} testo="Mappiamo i processi della tua azienda," />{' '}
        <Evidenzia><ParoleCheCompaiono inizio={1.2} da={6} testo="togliamo i passaggi inutili" /></Evidenzia>{' '}
        <ParoleCheCompaiono inizio={1.2} da={10} testo="e li automatizziamo con un programma fatto su misura: un portale dove i clienti ordinano da soli, ordini e magazzino in un posto solo, il sapere di poche persone messo per iscritto." />
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
        <PulsanteChiamata testo="Prenota 15 minuti" />
        <a href="#caso" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors">
          Guarda il caso
        </a>
      </div>
      <p className="text-sm text-gray-400 mb-8">15 minuti al telefono, gratis: ci fai le tue domande e vediamo insieme come possiamo esserti utili.</p>
      <div className="flex items-center justify-center gap-3">
        <img src="/giovanni-ballardin-piccola.jpg" alt="" className="w-10 h-10 rounded-full object-cover object-top border border-white/20" />
        <p className="text-sm text-gray-400 text-left leading-snug">
          <span className="text-white font-medium">Giovanni Ballardin</span><br />
          Ingegnere gestionale, fondatore di AIXUM
        </p>
      </div>
    </div>

    <div className="relative max-w-3xl mx-auto mt-16">
      <button
        onClick={onVideo}
        className="group relative block w-full aspect-video rounded-2xl overflow-hidden border border-white/15"
        aria-label="Guarda la presentazione di AIXUM (2 minuti)"
      >
        <img src="/video/copertina.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center group-hover:scale-105 transition-transform">
            <Play size={26} className="text-black ml-1" fill="currentColor" />
          </span>
        </span>
      </button>
      <p className="mt-3 text-sm text-gray-400 text-center">La presentazione in 2 minuti, con sottotitoli</p>
    </div>
  </section>
  );
};

export default Apertura;
