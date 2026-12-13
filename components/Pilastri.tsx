import React from 'react';
import { HeartHandshake, LineChart, Landmark } from 'lucide-react';
import { Fila, InFila } from './comuni';

// I tre pilastri del valore, disegnati come le colonne di un tempio: frontone, colonne, basamento.
// Sul telefono le colonne vanno una sotto l'altra e il frontone sparisce.
const PILASTRI = [
  {
    icona: HeartHandshake,
    titolo: 'Più servizio ai clienti',
    testo: 'Listino, disponibilità e stato dell\'ordine, quando servono. Quello che era un costo interno diventa un servizio.',
  },
  {
    icona: LineChart,
    titolo: 'Decisioni sui dati',
    testo: 'Cosa cercano i clienti, cosa manca, chi guarda e non compra. Si decide sui numeri, e chi non compra diventa l\'elenco da chiamare.',
  },
  {
    icona: Landmark,
    titolo: 'Il sapere resta in azienda',
    testo: 'Processi e storico non dipendono più da una persona. Il know-how diventa un patrimonio, che può contare anche per clienti, fornitori e banche.',
  },
];

const Pilastri: React.FC = () => (
  <div className="max-w-5xl mx-auto">
    {/* frontone e architrave */}
    <div className="hidden md:block" aria-hidden="true">
      <svg viewBox="0 0 1000 110" className="w-full block">
        <polygon points="10,104 500,8 990,104" style={{ fill: 'var(--scheda)' }} stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="500" cy="70" r="18" fill="none" stroke="#D4AF37" strokeOpacity="0.8" strokeWidth="2" />
        <circle cx="500" cy="70" r="5" fill="#D4AF37" />
      </svg>
      <div className="h-3 bg-[#D4AF37]/70 rounded-sm" />
    </div>

    {/* colonne */}
    <div className="grid md:grid-cols-3 gap-6 md:gap-10 md:px-6">
      <Fila passo={350}>{(prenota) => PILASTRI.map((p) => (
        <InFila key={p.titolo} prenota={prenota} className="flex flex-col items-center">
          <div className="w-full h-2.5 bg-[#D4AF37]/60 rounded-sm" />
          <div className="relative w-[90%] flex-1 border-x border-[#D4AF37]/35 bg-[var(--scheda)] px-5 py-10 text-center overflow-hidden">
            {/* scanalature della colonna */}
            <span className="absolute inset-y-0 left-1/4 border-l border-white/[0.04]" aria-hidden="true" />
            <span className="absolute inset-y-0 left-1/2 border-l border-white/[0.04]" aria-hidden="true" />
            <span className="absolute inset-y-0 left-3/4 border-l border-white/[0.04]" aria-hidden="true" />
            <span className="onda mx-auto mb-5 w-14 h-14 rounded-full border border-[#D4AF37]/60 bg-[var(--fondo)] flex items-center justify-center">
              <p.icona size={26} className="text-[#D4AF37]" />
            </span>
            <h3 className="relative font-display font-bold text-xl mb-3">{p.titolo}</h3>
            <p className="relative testo">{p.testo}</p>
          </div>
          <div className="w-full h-2.5 bg-[#D4AF37]/60 rounded-sm" />
        </InFila>
      ))}</Fila>
    </div>

    {/* basamento a due gradini */}
    <div className="hidden md:block mt-3" aria-hidden="true">
      <div className="h-3 bg-[#D4AF37]/50 rounded-sm mx-2" />
      <div className="h-3 bg-[#D4AF37]/30 rounded-sm mt-1.5" />
    </div>
  </div>
);

export default Pilastri;
