import React from 'react';
import { Play, ArrowLeft, Search, Scissors, FlaskConical, Hammer, Tags, Megaphone, PackageCheck, Users } from 'lucide-react';
import { Contatore, Fila, InFila, Intestazione, PulsanteChiamata } from '../components/comuni';
import { GrigliaNumeri, NUMERI_CASO, VoceNumero } from '../sezioni/Caso';
import PrimaDopo from '../components/PrimaDopo';
import Pilastri from '../components/Pilastri';
import Tappe from '../components/Tappe';

// Pagina del caso completo (aixum.it/caso-portale): da mettere nei post e da mandare dopo le chiamate.
// Solo numeri approvati, al 10/12/2026. Mai il nome dell'azienda.

const PASSI = [
  { icona: Search, titolo: 'Abbiamo seguito come si vendeva', testo: 'Passo per passo, con chi prendeva gli ordini.' },
  { icona: Scissors, titolo: 'Abbiamo tolto i passaggi inutili', testo: 'Ricopiare ordini, rimandare listini, richiamare per confermare. Automatizzarli avrebbe solo velocizzato gli sprechi.' },
  { icona: FlaskConical, titolo: 'Abbiamo provato il nuovo modo', testo: 'Con alcuni clienti, prima di scrivere il software.' },
  { icona: Hammer, titolo: 'Poi abbiamo costruito il portale', testo: 'Su quel processo, migliorandolo a pezzi.' },
];

const COSE_DEL_PORTALE = [
  { icona: Tags, titolo: 'Il listino di ogni cliente', testo: 'Prezzi, sconti e condizioni di consegna concordate. A ogni cliente, i suoi.' },
  { icona: Megaphone, titolo: 'Un posto solo per le novità', testo: 'Prezzi, promozioni e articoli nuovi si cambiano una volta. Chi è interessato riceve un avviso.' },
  { icona: PackageCheck, titolo: 'L\'ordine si segue da solo', testo: 'Ricevuto, confermato, in preparazione, spedito. Senza telefonare.' },
  { icona: Users, titolo: 'Il team vede tutto', testo: 'Gli ordini in una schermata comune. Al commerciale, un avviso con le cose da fare.' },
];

const NUMERI_IN_PIU: VoceNumero[] = [
  { cifra: <><Contatore a={407} /> → <Contatore a={616} /> €</>, testo: 'valore medio di un ordine, più 51 per cento' },
  { cifra: <>−1/3</>, testo: 'ricerche senza risultato, in un mese' },
];

const CasoPortale: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <div className="pagina-caso">
    {/* fascia d'oro: dice subito che questa è un'altra pagina */}
    <div className="mt-[72px] gold-gradient text-black">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <p className="font-display font-extrabold uppercase tracking-[0.18em] text-xs md:text-sm">
          Caso studio<span className="hidden sm:inline"> · Portale per gli ordini</span>
        </p>
        <a href="/" className="md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-black/80 text-sm font-bold whitespace-nowrap hover:bg-black hover:text-[#D4AF37] transition-colors">
          <ArrowLeft size={16} /> Torna al sito
        </a>
      </div>
    </div>

    <section id="caso-storia" className="pt-16 md:pt-20 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 mb-3">Un caso vero, con i suoi numeri.</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-tight mb-8">Un portale dove i clienti ordinano da soli.</h1>
          <p className="testo text-lg md:text-xl">
            Un'azienda che vende a una rete di clienti professionali. Prima ordini al telefono e su WhatsApp. Da maggio 2026,
            un portale.
          </p>
        </div>
      </div>
    </section>

    <section id="caso-prima-dopo" className="pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <PrimaDopo />
      </div>
    </section>

    <section id="caso-cosa-ho-fatto" className="py-24 md:py-32 px-6 bg-[var(--fondo-2)] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <Intestazione titolo="Cosa abbiamo fatto, in ordine." />
        <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {/* linea tratteggiata che unisce i passi (sul computer) */}
          <span className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t border-dashed border-[#D4AF37]/40" aria-hidden="true" />
          <Fila passo={600}>{(prenota) => PASSI.map((p, i) => (
            <InFila key={p.titolo} as="li" prenota={prenota} className="relative text-center">
              <span className="onda mx-auto mb-6 w-16 h-16 rounded-full border border-[#D4AF37]/60 bg-[var(--fondo-2)] flex items-center justify-center">
                <p.icona size={26} className="text-[#D4AF37]" />
                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#D4AF37] text-black text-xs font-bold flex items-center justify-center">{i + 1}</span>
              </span>
              <h3 className="font-display font-bold text-xl mb-2">{p.titolo}</h3>
              <p className="testo max-w-[17rem] mx-auto">{p.testo}</p>
            </InFila>
          ))}</Fila>
        </ol>

        <Intestazione titolo="Siamo partiti dalla vendita." sotto="Lo stesso programma si sta allargando al magazzino e alla logistica, un pezzo alla volta." />
        <div className="mb-24"><Tappe /></div>

        <Intestazione titolo="Cosa fa il portale." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Fila passo={800}>{(prenota) => COSE_DEL_PORTALE.map((c) => (
            <InFila carta key={c.titolo} prenota={prenota} className="p-7 rounded-2xl border border-white/10 bg-[var(--scheda)] hover:border-[#D4AF37]/40 transition-colors">
              <span className="mb-5 w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center">
                <c.icona size={24} className="text-[#D4AF37]" />
              </span>
              <h3 className="font-display font-bold text-xl mb-3">{c.titolo}</h3>
              <p className="testo">{c.testo}</p>
            </InFila>
          ))}</Fila>
        </div>
      </div>
    </section>

    <section id="caso-numeri" className="py-24 md:py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <Intestazione titolo="I numeri." sotto="Dal primo ordine, il 19 maggio 2026, al 10 dicembre 2026." />
        <GrigliaNumeri voci={[...NUMERI_CASO, ...NUMERI_IN_PIU]} colonne={3} />
      </div>
    </section>

    <section id="caso-persone" className="py-24 md:py-32 px-6 border-t border-white/5">
      <Intestazione titolo="Chi lo usa ogni giorno." sotto="Un programma serve se le persone lo usano volentieri." />
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        <Fila passo={800}>{(prenota) => (<>
        <InFila carta prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[var(--scheda)]">
          <h3 className="font-display font-bold text-2xl mb-3">Il team</h3>
          <p className="testo text-lg">L'ha usato da subito, perché le schermate sono semplici e pulite. Tutti i suggerimenti delle persone sono stati ascoltati, e il portale è cresciuto con loro.</p>
        </InFila>
        <InFila carta prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[var(--scheda)]">
          <h3 className="font-display font-bold text-2xl mb-3">I clienti</h3>
          <p className="testo text-lg">Vedono che i loro suggerimenti vengono presi in considerazione, e che il servizio migliora anche grazie a loro.</p>
        </InFila>
        </>)}</Fila>
      </div>
    </section>

    <section id="caso-valore" className="py-24 md:py-32 px-6 bg-[var(--fondo-2)] border-t border-white/5">
      <Intestazione titolo="Il valore che resta all'azienda." sotto="Gli ordini sono solo la parte che si vede." />
      <Pilastri />
    </section>

    <section id="caso-contatti" className="py-24 md:py-32 px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display font-extrabold text-4xl md:text-5xl mb-6">Hai voglia di approfondire?</h2>
        <p className="testo text-lg mb-10">Raccontaci come lavorate oggi. 15 minuti al telefono, gratis.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <PulsanteChiamata />
          <button onClick={onVideo} className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors">
            <Play size={18} className="text-[#D4AF37]" /> Guarda il video
          </button>
        </div>
      </div>
    </section>
  </div>
);

export default CasoPortale;
