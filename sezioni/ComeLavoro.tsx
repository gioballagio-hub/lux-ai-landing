import React from 'react';
import { Evidenzia, InFila, Intestazione, useFila } from '../components/comuni';
import MappaProcesso from '../components/MappaProcesso';

// Metodo e primo passo in una sola sequenza, cinque colonne uguali
const PASSI = [
  { titolo: 'Una chiamata', testo: '15 minuti al telefono, gratis. Se non possiamo esserti utili, te lo diciamo subito.' },
  { titolo: 'Mappare', testo: 'Il processo com\'è oggi, seguito insieme a chi lo fa.' },
  { titolo: 'Migliorare', testo: 'Via i passaggi che fanno perdere tempo o generano errori.' },
  { titolo: 'Provare', testo: 'Il nuovo modo di lavorare, alla prova con alcuni clienti.' },
  { titolo: 'Costruire', testo: 'Solo adesso il programma, partendo dal pezzo più utile.' },
];

// «senzaTitolo»: nella pagina del metodo titolo e frase stanno già in apertura
const ComeLavoro: React.FC<{ senzaTitolo?: boolean }> = ({ senzaTitolo }) => {
  // i passi compaiono uno alla volta e il cerchio si accende d'oro; l'ultimo si riempie
  const prenota = useFila(700);
  return (
  <section className={`px-6 ${senzaTitolo ? 'pt-16 md:pt-20 pb-24 md:pb-32' : 'py-24 md:py-32 border-t border-white/5'}`} id="come-lavoro">
    <div className="max-w-7xl mx-auto">
      {!senzaTitolo && <Intestazione titolo="Come lavoriamo." riordina sotto={<>Se automatizzi un processo senza migliorarlo, produci inefficienza in automatico. <Evidenzia>Per questo partiamo dal processo.</Evidenzia></>} />}

      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {PASSI.map((p, i) => (
          <InFila key={p.titolo} as="li" prenota={prenota} className="text-center">
            <span className={`mx-auto mb-5 w-11 h-11 rounded-full border flex items-center justify-center font-display font-bold ${i === PASSI.length - 1 ? 'luce-piena bg-[#D4AF37] border-[#D4AF37] text-black' : 'luce border-[#D4AF37] text-[#D4AF37]'}`}>{i + 1}</span>
            <h3 className="font-display font-bold text-xl mb-2">{p.titolo}</h3>
            <p className="testo">{p.testo}</p>
          </InFila>
        ))}
      </ol>

      <MappaProcesso />
    </div>
  </section>
  );
};

export default ComeLavoro;
