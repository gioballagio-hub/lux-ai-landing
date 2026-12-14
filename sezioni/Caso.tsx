import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Contatore, InFila, Intestazione, PulsanteChiamata, useFila, useQuandoCompare } from '../components/comuni';

// Numeri dal cruscotto vendite del portale al 10/12/2026.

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

// Ogni numero anche da solo: la pagina del caso li divide tra clienti e azienda
export const VOCE_VALORE: VoceNumero = { prima: 'oltre', cifra: <Contatore a={110000} dopo=" €" />, testo: 'di ordini passati dal portale nei primi mesi, più di 200 in tutto' };
export const VOCE_DA_SOLI: VoceNumero = { cifra: <><Contatore a={86} /> su 100</>, testo: 'ordini fatti dai clienti da soli' };
export const VOCE_TORNANO: VoceNumero = { cifra: <><Contatore a={36} durata={900} /> su 53</>, testo: 'clienti tornati a ordinare, in media ogni nove giorni' };
export const VOCE_RESI: VoceNumero = { prima: 'circa', cifra: <>3 <ArrowRight className="inline mx-1 mb-1" size={30} /> <ResiAZero /></>, testo: 'resi a settimana per ordini sbagliati, dei clienti o dello staff' };

export const NUMERI_CASO: VoceNumero[] = [VOCE_VALORE, VOCE_DA_SOLI, VOCE_TORNANO, VOCE_RESI];

// Gli stessi numeri scritti per esteso, per la pagina «AIXUM in breve»: si aggiornano insieme a quelli sopra
export const NUMERI_CASO_TESTO = [
  'oltre 110.000 € di ordini passati dal portale nei primi mesi, più di 200 in tutto',
  '86 ordini su 100 fatti dai clienti da soli',
  '36 clienti su 53 tornati a ordinare, in media ogni nove giorni',
  'resi a settimana per ordini sbagliati, dei clienti o dello staff: da circa 3 a zero',
];

// Il caso in breve nella home: il titolo, i numeri uno alla volta e il rimando alla pagina completa.
// Il resto (persone, tappe, cosa fa il portale) sta nella pagina del caso.
const Caso: React.FC = () => (
  <section className="py-24 md:py-32 px-6 border-t border-white/5" id="caso">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Un portale dove i clienti ordinano da soli."
        sotto="Magnus importa ricambi per auto americane e li vende a officine e negozi in tutta Italia. Prima tutto passava dal telefono."
      />
      <GrigliaNumeri voci={NUMERI_CASO} />

      <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-5">
        <PulsanteChiamata />
        <a href="/caso-portale/" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border-2 border-[#D4AF37] text-[#D4AF37] font-bold text-base hover:bg-[#D4AF37] hover:text-black transition-colors">
          Leggi il caso Magnus <ArrowRight size={18} />
        </a>
      </div>
    </div>
  </section>
);

export default Caso;
