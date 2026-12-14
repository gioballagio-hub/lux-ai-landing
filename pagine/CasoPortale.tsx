import React from 'react';
import { Play, ArrowLeft, Tags, ClipboardList, Megaphone, PackageCheck, Users } from 'lucide-react';
import { Contatore, Evidenzia, Fila, InFila, Intestazione, ParoleCheCadono, ParoleCheCompaiono, PulsanteChiamata, useFila } from '../components/comuni';
import { GrigliaNumeri, VOCE_DA_SOLI, VOCE_RESI, VOCE_TORNANO, VOCE_VALORE, VoceNumero } from '../sezioni/Caso';
import Groviglio from '../components/Groviglio';
import PortaleRicostruito from '../components/PortaleRicostruito';
import Tappe from '../components/Tappe';

// Pagina del caso completo (aixum.it/caso-portale): com'era prima, cosa abbiamo fatto in ordine, cosa abbiamo
// costruito, i numeri e come continua. Numeri dal portale, dal 19/5 al 10/12/2026.

const IDENTITA = [
  { voce: 'Settore', valore: 'Ricambi per auto americane' },
  { voce: 'Sede', valore: 'Cittadella (Padova)' },
  { voce: 'Persone', valore: '7' },
  { voce: 'Catalogo', valore: 'Decine di migliaia di prodotti' },
];

const PARTENZA = [
  'Gli ordini arrivavano al telefono e su WhatsApp, spesso a persone diverse: il cliente rispiegava tutto da capo.',
  'Per un preventivo il cliente chiamava, anche più volte al giorno. La richiesta si capiva a voce, e se mancava un dato bisognava richiamarlo.',
  'Le domande erano sempre le stesse: quanto costa, c\'è, quando arriva. In una sola chat con un cliente, tra il 2024 e il 2026, «quando arriva?» compare circa 150 volte.',
  'Ogni cliente ha i suoi sconti. Quando uno non veniva applicato, quasi sempre se ne accorgeva il cliente.',
  'Copie di DDT e conferme d\'ordine chieste di continuo: con lo stesso cliente, circa 50 volte.',
  'Da tre anni Magnus lavorava con altri fornitori a un portale per i clienti, senza riuscire a farlo funzionare come serviva.',
];

const PERCORSO: { quando: string; titolo: string; testo: React.ReactNode }[] = [
  {
    quando: 'Prima del codice',
    titolo: 'Partire dal processo',
    testo: 'Abbiamo mappato come si vendeva: come arrivano le richieste, chi risponde, come si forma il prezzo di ogni cliente. Poi abbiamo messo in fila le domande che tornavano ogni giorno e i passaggi che facevano perdere tempo.',
  },
  {
    quando: 'Marzo 2026',
    titolo: 'Il primo prototipo, in due settimane',
    testo: <>Su quel processo abbiamo costruito un primo prototipo, con l'aiuto dell'AI. <Evidenzia>Due settimane sono bastate perché il processo era già chiaro.</Evidenzia></>,
  },
  {
    quando: 'Primavera 2026',
    titolo: 'La prova con alcuni clienti',
    testo: 'Lo abbiamo provato con prudenza con alcuni clienti disponibili, sapendo che poteva ancora non funzionare. Sono stati contenti, e i loro pareri ci hanno aiutato a migliorarlo.',
  },
  {
    quando: 'Maggio 2026',
    titolo: 'Online per tutti',
    testo: 'Il 19 maggio il primo ordine. Poi il team ha accompagnato i clienti sul portale, uno alla volta.',
  },
  {
    quando: 'Da allora',
    titolo: 'Migliorare ogni mese',
    testo: 'Preventivi, avvisi ai clienti, ordini che si modificano, una ricerca che trova di più. Ogni novità si prova prima su una copia del portale, poi arriva ai clienti con una nota che la spiega.',
  },
];

const COSE_DEL_PORTALE = [
  { icona: Tags, titolo: 'Il listino di ogni cliente', testo: 'Prezzi, sconti e condizioni di consegna concordate. A ogni cliente, i suoi.' },
  { icona: ClipboardList, titolo: 'Un solo canale per i preventivi', testo: 'Il cliente chiede il preventivo dal portale. Il modulo chiede subito tutti i dati che servono: la richiesta arriva completa e già divisa per tipo.' },
  { icona: Megaphone, titolo: 'Un posto solo per le novità', testo: 'Prezzi, promozioni e articoli nuovi si cambiano una volta sola, e ogni cliente li vede subito.' },
  { icona: PackageCheck, titolo: 'L\'ordine si segue da solo', testo: 'Ricevuto, confermato, in preparazione, spedito. Senza telefonare.' },
  { icona: Users, titolo: 'Il team vede tutto', testo: 'Gli ordini di tutti i clienti in una schermata comune, divisi per stato.' },
];

const NUMERI_CLIENTI: VoceNumero[] = [
  VOCE_DA_SOLI,
  VOCE_TORNANO,
  { cifra: <>−1/3</>, testo: 'ricerche senza risultato, in un mese' },
];

const NUMERI_AZIENDA: VoceNumero[] = [
  VOCE_VALORE,
  { cifra: <><Contatore a={407} /> → <Contatore a={616} /> €</>, testo: 'valore medio di un ordine, più 51 per cento' },
  VOCE_RESI,
];

// Il percorso: una linea d'oro verticale, i passi si accendono uno alla volta, l'ultimo si riempie
const Percorso: React.FC = () => {
  const prenota = useFila(700);
  return (
    <div className="relative max-w-3xl mx-auto">
      <span className="absolute left-[21px] top-3 bottom-3 w-px bg-[#D4AF37]/40" aria-hidden="true" />
      <ol>
        {PERCORSO.map((p, i) => (
          <InFila key={p.titolo} as="li" prenota={prenota} className="relative pl-16 md:pl-20 pb-12 last:pb-0">
            <span className={`absolute left-0 top-0 w-11 h-11 rounded-full border flex items-center justify-center font-display font-bold ${i === PERCORSO.length - 1 ? 'luce-piena bg-[#D4AF37] border-[#D4AF37] text-black' : 'luce bg-[var(--fondo)] border-[#D4AF37] text-[#D4AF37]'}`}>{i + 1}</span>
            <p className="text-sm uppercase tracking-wider text-[#D4AF37] mb-1 pt-2.5">{p.quando}</p>
            <h3 className="font-display font-bold text-2xl mb-2">{p.titolo}</h3>
            <p className="testo text-lg">{p.testo}</p>
          </InFila>
        ))}
      </ol>
    </div>
  );
};

const CasoPortale: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <div className="pagina-caso">
    {/* fascia d'oro: dice subito che questa è un'altra pagina */}
    <div className="mt-[72px] gold-gradient text-black">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <p className="font-display font-extrabold uppercase tracking-[0.18em] text-xs md:text-sm">
          Caso studio · Magnus<span className="hidden sm:inline"> · Portale B2B</span>
        </p>
        <a href="/" className="md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-black/80 text-sm font-bold whitespace-nowrap hover:bg-black hover:text-[#D4AF37] transition-colors">
          <ArrowLeft size={16} /> Torna al sito
        </a>
      </div>
    </div>

    <section id="caso-apertura" className="pt-14 md:pt-20 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <img src="/caso/logo-magnus-su-scuro.png" alt="Magnus" width={856} height={202} className="h-9 md:h-11 w-auto mx-auto mb-10" />
        <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-tight mb-8">
          <ParoleCheCadono testo="Sul portale, 86 ordini su 100 li fanno i clienti da soli." />
        </h1>
        {/* compare parola per parola mentre il titolo cade; data-no-compare: ha già il suo effetto */}
        <p data-no-compare="" className="testo text-lg md:text-xl max-w-3xl mx-auto">
          <ParoleCheCompaiono inizio={1.0} testo="Magnus importa ricambi e accessori per auto americane e li vende a officine e negozi in tutta Italia. Da maggio 2026 ha un portale fatto su misura, dove i clienti ordinano da soli." />
        </p>
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {IDENTITA.map((d) => (
            <div key={d.voce} className="rounded-xl border border-white/10 bg-[var(--scheda)] px-4 py-3">
              <dt className="text-xs uppercase tracking-wider text-gray-400">{d.voce}</dt>
              <dd className="font-bold mt-1">{d.valore}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="caso-partenza" className="py-24 md:py-32 px-6 bg-[var(--fondo-2)] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <Intestazione titolo="Il punto di partenza." sotto="Un catalogo enorme, un listino per ogni cliente, e ogni risposta che passava da una persona." />
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Groviglio />
          <ul className="space-y-5">
            <Fila passo={500}>{(prenota) => PARTENZA.map((f) => (
              <InFila key={f} as="li" prenota={prenota} className="flex gap-4">
                <span className="mt-2.5 w-2 h-2 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                <span className="testo text-lg">{f}</span>
              </InFila>
            ))}</Fila>
          </ul>
        </div>
        <p className="testo text-lg text-center mt-14 max-w-3xl mx-auto"><Evidenzia>Serviva un posto dove ogni cliente vede da solo il suo prezzo, la disponibilità, lo stato dell'ordine e i documenti.</Evidenzia></p>
      </div>
    </section>

    <section id="caso-percorso" className="py-24 md:py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <Intestazione titolo="Cosa abbiamo fatto, in ordine." sotto="Dal processo al portale di oggi." />
        <Percorso />
      </div>
    </section>

    <section id="caso-costruito" className="py-24 md:py-32 px-6 bg-[var(--fondo-2)] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <Intestazione titolo="Cosa abbiamo costruito." sotto="Una parte per i clienti e una per il team, nello stesso programma." />
        <div className="max-w-5xl mx-auto mb-20"><PortaleRicostruito /></div>
        <div className="flex flex-wrap justify-center gap-6">
          <Fila passo={800}>{(prenota) => COSE_DEL_PORTALE.map((c) => (
            <InFila carta key={c.titolo} prenota={prenota} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] p-7 rounded-2xl border border-white/10 bg-[var(--scheda)] hover:border-[#D4AF37]/40 transition-colors">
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
        <Intestazione titolo="I numeri." sotto="I primi mesi del portale, dal primo ordine." />
        <h3 className="font-display font-bold text-2xl text-center mb-10">Per i clienti</h3>
        <GrigliaNumeri voci={NUMERI_CLIENTI} colonne={3} />
        <h3 className="font-display font-bold text-2xl text-center mt-20 mb-10">Per l'azienda</h3>
        <GrigliaNumeri voci={NUMERI_AZIENDA} colonne={3} />
        <p className="testo text-lg text-center mt-16 max-w-2xl mx-auto">E chi guarda senza comprare <Evidenzia>diventa l'elenco dei clienti da chiamare.</Evidenzia></p>
      </div>
    </section>

    <section id="caso-continua" className="py-24 md:py-32 px-6 bg-[var(--fondo-2)] border-t border-white/5">
      <Intestazione titolo="Come continua." sotto="Siamo partiti dalla vendita. Lo stesso programma si allarga un pezzo alla volta." />
      <Tappe />
    </section>

    <section id="caso-contatti" className="py-24 md:py-32 px-6 border-t border-white/5">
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
  </div>
);

export default CasoPortale;
