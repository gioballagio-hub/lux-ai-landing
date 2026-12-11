import React from 'react';
import { Intestazione } from '../components/comuni';
import MappaProcesso from '../components/MappaProcesso';

// Metodo e primo passo in una sola sequenza, cinque colonne uguali
const PASSI = [
  { titolo: 'Una chiamata', testo: '15 minuti al telefono, gratis. Se non possiamo esserti utili, te lo diciamo subito.' },
  { titolo: 'Mappare', testo: 'Il processo com\'è oggi, seguito insieme a chi lo fa.' },
  { titolo: 'Migliorare', testo: 'Via i passaggi che fanno perdere tempo o generano errori.' },
  { titolo: 'Provare', testo: 'Il nuovo modo di lavorare, alla prova con alcuni clienti.' },
  { titolo: 'Costruire', testo: 'Solo adesso il programma, partendo dal pezzo più utile.' },
];

const ComeLavoro: React.FC = () => (
  <section className="py-24 md:py-32 px-6 border-t border-white/5" id="come-lavoro">
    <div className="max-w-7xl mx-auto">
      <Intestazione titolo="Come lavoriamo." sotto="Se automatizzi un processo senza migliorarlo, produci inefficienza in automatico. Per questo partiamo dal processo." />

      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {PASSI.map((p, i) => (
          <li key={p.titolo} className="text-center">
            <span className={`mx-auto mb-5 w-11 h-11 rounded-full flex items-center justify-center font-display font-bold ${i === PASSI.length - 1 ? 'bg-[#D4AF37] text-black' : 'border border-white/25 text-gray-200'}`}>{i + 1}</span>
            <h3 className="font-display font-bold text-xl mb-2">{p.titolo}</h3>
            <p className="testo">{p.testo}</p>
          </li>
        ))}
      </ol>

      <MappaProcesso />
    </div>
  </section>
);

export default ComeLavoro;
