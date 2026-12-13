import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Contatore, Fila, InFila, Intestazione, PulsanteChiamata, useFila, useQuandoCompare } from '../components/comuni';
import Groviglio from '../components/Groviglio';
import Tappe from '../components/Tappe';
import { Users, MessageSquareHeart } from 'lucide-react';

// Numeri approvati, dal cruscotto vendite del portale al 10/12/2026. Mai il nome dell'azienda.

// I resi scendono da 3 a 0, da soli, quando compare la loro scheda
export const ResiAZero: React.FC = () => {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => { setN(3); }, []);
  useQuandoCompare(ref, () => {
    let attuale = 3;
    const id = setInterval(() => { attuale -= 1; setN(attuale); if (attuale <= 0) clearInterval(id); }, 450);
    return () => clearInterval(id);
  });
  return <span ref={ref}>{n}</span>;
};

// Ogni blocco ha la stessa forma: la cifra sopra (stessa altezza per tutti), una riga sotto
export type VoceNumero = { cifra: React.ReactNode; prima?: string; testo: string };

// I numeri compaiono uno alla volta e ognuno sale fino al suo valore prima che arrivi il successivo
export const GrigliaNumeri: React.FC<{ voci: VoceNumero[]; colonne?: 3 | 4 }> = ({ voci, colonne = 4 }) => {
  const prenota = useFila(1800);
  return (
  <div className={`grid sm:grid-cols-2 ${colonne === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-x-6 gap-y-10`}>
    {voci.map((v, i) => (
      <InFila key={i} prenota={prenota} className="text-center">
        {/* la cifra sta in un solo span: in un contenitore flex gli spazi tra i pezzi sparirebbero */}
        <p className="h-14 flex items-end justify-center font-display font-extrabold text-[2.6rem] lg:text-[2.2rem] xl:text-[2.3rem] leading-none text-[#D4AF37] tabular-nums">
          <span className="whitespace-nowrap">
            {v.prima && <span className="text-lg font-bold mr-2">{v.prima}</span>}
            {v.cifra}
          </span>
        </p>
        <p className="testo mt-3 max-w-[16rem] mx-auto">{v.testo}</p>
      </InFila>
    ))}
  </div>
  );
};

export const NUMERI_CASO: VoceNumero[] = [
  { prima: 'oltre', cifra: <Contatore a={110000} dopo=" €" />, testo: 'di ordini passati dal portale in meno di sette mesi, più di 200 in tutto' },
  { cifra: <><Contatore a={86} /> su 100</>, testo: 'ordini fatti dai clienti da soli' },
  { cifra: <><Contatore a={36} durata={900} /> su 53</>, testo: 'clienti tornati a ordinare, in media ogni nove giorni' },
  { prima: 'circa', cifra: <>3 <ArrowRight className="inline mx-1 mb-1" size={30} /> <ResiAZero /></>, testo: 'resi a settimana' },
];

const Caso: React.FC = () => (
  <section className="py-24 md:py-32 px-6 border-t border-white/5" id="caso">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Un portale dove i clienti ordinano da soli."
        sotto="Un'azienda che vende a una rete di clienti professionali. Prima tutto passava dal telefono."
      />
      <div className="max-w-2xl mx-auto">
        <Groviglio />
      </div>

      <h3 className="font-display font-bold text-2xl text-center mt-24 mb-12">Cosa è cambiato</h3>
      <GrigliaNumeri voci={NUMERI_CASO} />

      {/* Chi lo usa: il team e i clienti */}
      <div className="grid md:grid-cols-2 gap-6 mt-20 max-w-5xl mx-auto">
        <Fila passo={800}>{(prenota) => [
          { icona: Users, titolo: 'Il team l\'ha usato da subito.', testo: 'Schermate semplici e pulite. Tutti i suggerimenti delle persone sono stati ascoltati, e il programma è cresciuto con loro.' },
          { icona: MessageSquareHeart, titolo: 'I clienti vedono che contano.', testo: 'I loro suggerimenti vengono presi in considerazione, e il servizio migliora anche grazie a loro.' },
        ].map((c) => (
          <InFila carta key={c.titolo} prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[var(--scheda)] flex gap-5">
            <span className="shrink-0 w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center"><c.icona size={24} className="text-[#D4AF37]" /></span>
            <div>
              <h3 className="font-display font-bold text-xl mb-2">{c.titolo}</h3>
              <p className="testo">{c.testo}</p>
            </div>
          </InFila>
        ))}</Fila>
      </div>

      {/* Il programma si allarga: dalla vendita al magazzino e alla logistica */}
      <div className="mt-24">
        <h3 className="font-display font-bold text-2xl text-center mb-3">Siamo partiti dalla vendita.</h3>
        <p className="testo text-lg text-center max-w-2xl mx-auto mb-12">Lo stesso programma si sta allargando al magazzino e alla logistica, un pezzo alla volta.</p>
        <Tappe />
      </div>

      <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-5">
        <PulsanteChiamata />
        <a href="/caso-portale/" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border-2 border-[#D4AF37] text-[#D4AF37] font-bold text-base hover:bg-[#D4AF37] hover:text-black transition-colors">
          Leggi il caso completo <ArrowRight size={18} />
        </a>
      </div>
    </div>
  </section>
);

export default Caso;
