import React from 'react';
import { MonitorSmartphone, Users, Link2 } from 'lucide-react';
import { Evidenzia, InFila, Intestazione, useFila } from '../components/comuni';

// Cosa ricevi, detto in modo concreto: spiega cos'è il «programma su misura» a chi non sa niente
const VOCI = [
  {
    icona: MonitorSmartphone,
    titolo: 'Un programma su misura',
    testo: 'Si apre dal computer e dal telefono, senza installare niente. Segue le regole della tua azienda.',
  },
  {
    icona: Users,
    titolo: 'Lo usa chi deve usarlo',
    testo: 'I tuoi clienti, i tuoi agenti, il tuo team. Ognuno vede la sua parte.',
  },
  {
    icona: Link2,
    titolo: 'Accanto al gestionale',
    testo: 'Lavora con quello che hai già. Dove serve, si collega.',
  },
];

const CosaRicevi: React.FC = () => {
  const prenota = useFila(800);
  return (
  <section className="py-24 md:py-32 px-6 border-t border-white/5" id="cosa-ricevi">
    <div className="max-w-7xl mx-auto">
      <Intestazione titolo="Cosa ricevi." sotto={<>Un programma tuo, <Evidenzia>costruito su come lavori</Evidenzia>. Per esempio per gli ordini, il magazzino o le spedizioni.</>} />
      <div className="grid md:grid-cols-3 gap-6">
        {VOCI.map((v) => (
          <InFila carta key={v.titolo} prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[#111] text-center">
            <span className="mx-auto mb-6 w-16 h-16 rounded-full border border-[#D4AF37]/60 bg-[#0a0a0a] flex items-center justify-center">
              <v.icona size={28} className="text-[#D4AF37]" />
            </span>
            <h3 className="font-display font-bold text-xl mb-3">{v.titolo}</h3>
            <p className="testo">{v.testo}</p>
          </InFila>
        ))}
      </div>
    </div>
  </section>
  );
};

export default CosaRicevi;
