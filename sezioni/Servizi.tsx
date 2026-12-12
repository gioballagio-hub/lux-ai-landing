import React from 'react';
import { InFila, Intestazione, useFila } from '../components/comuni';

// Un servizio principale e quattro intorno. Offerta descritta in modo generico (scelta dell'11/12).
const ALTRI = [
  {
    titolo: 'Mappatura dei processi',
    testo: 'Ricevi un disegno di come lavorate oggi e di come conviene lavorare, con cosa vale la pena automatizzare.',
  },
  {
    titolo: 'Formazione AI in azienda',
    testo: 'Una giornata con il tuo team, su esempi veri della tua azienda. L\'AI nel lavoro di tutti i giorni.',
  },
  {
    titolo: 'Memoria dell\'azienda',
    testo: 'Second Brain: quello che sanno solo due o tre persone, scritto in un posto solo. Fai una domanda e trovi la risposta, con la fonte.',
  },
  {
    titolo: 'Calcoli e controlli automatici',
    testo: 'Un riepilogo delle vendite sempre aggiornato, gli ordini ai fornitori già calcolati. Tu controlli e confermi.',
  },
];

const Servizi: React.FC = () => {
  const prenota = useFila(200);
  return (
  <section id="servizi" className="py-24 md:py-32 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Cosa facciamo."
        sotto="Programmi su misura, e quello che serve per arrivarci. Ogni servizio si può chiedere anche da solo."
      />

      <InFila prenota={prenota} className="p-8 md:p-10 rounded-2xl border border-[#D4AF37]/40 bg-[#111] text-center mb-6">
        <h3 className="font-display font-bold text-2xl md:text-3xl mb-3">Portali e programmi su misura</h3>
        <p className="testo text-lg max-w-2xl mx-auto">Portali per clienti e rivenditori. Ordini, magazzino, spedizioni. Costruiti sul tuo processo.</p>
      </InFila>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ALTRI.map((s) => (
          <InFila key={s.titolo} prenota={prenota} className="p-7 rounded-2xl border border-white/10 bg-[#111]">
            <h3 className="font-display font-bold text-xl mb-3">{s.titolo}</h3>
            <p className="testo">{s.testo}</p>
          </InFila>
        ))}
      </div>
    </div>
  </section>
  );
};

export default Servizi;
