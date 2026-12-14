import React, { useState } from 'react';
import { Evidenzia, Intestazione } from '../components/comuni';
import CaosOrdine from '../components/CaosOrdine';

// Quattro esempi tipici di «prima e dopo», uno per servizio, senza numeri: spiegano cosa vuol dire migliorare un
// processo. Ogni esempio porta alla scheda del suo servizio in «Cosa facciamo».
const ESEMPI = [
  {
    titolo: 'Un ordine',
    oggi: 'arriva al telefono o su WhatsApp, qualcuno lo ricopia nel gestionale e il cliente richiama per sapere quando arriva.',
    dopo: 'il cliente lo inserisce da solo sul portale, con i suoi prezzi, e vede in ogni momento a che punto è.',
    servizio: { id: 'servizio-rete', nome: 'Sistemi su misura' },
  },
  {
    titolo: 'Il riepilogo della settimana',
    oggi: 'ore a copiare dati da più programmi in un foglio Excel, con il rischio di sbagliare una cifra.',
    dopo: 'il riepilogo è pronto il lunedì mattina; tu lo controlli e decidi.',
    servizio: { id: 'servizio-report', nome: 'Report e ordini automatici' },
  },
  {
    titolo: 'Una domanda su come si fa',
    oggi: 'il collega nuovo chiede alla persona esperta, che deve interrompere il suo lavoro; se lei è in ferie, si aspetta.',
    dopo: 'la risposta è scritta nel Company Brain e la trova da solo, con la fonte.',
    servizio: { id: 'servizio-memoria', nome: 'Company Brain' },
  },
  {
    titolo: 'L\'AI nel team',
    oggi: 'qualcuno usa ChatGPT per conto suo, ognuno a modo suo, e nessuno sa cosa funziona davvero.',
    dopo: 'il team usa gli stessi strumenti sulle attività di tutti i giorni, con istruzioni scritte e condivise.',
    servizio: { id: 'servizio-formazione', nome: 'Formazione AI in azienda' },
  },
];

// Dal telefono si vedono i primi due esempi; gli altri due con il pulsante «Altri due esempi»
const DalCaos: React.FC = () => {
  const [tutti, setTutti] = useState(false);
  return (
  <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="dal-caos">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Dal caos all'ordine."
        riordina
        sotto={<>Un processo è il giro che fa un lavoro: da quando arriva una richiesta a quando è finito, passando da una persona all'altra. Quando lo mappiamo, di solito troviamo questo: chi fa cosa, quando e come lo sanno in pochi. <Evidenzia>Poi lo mettiamo in ordine.</Evidenzia></>}
      />
      <CaosOrdine />

      <div className="max-w-5xl mx-auto mt-20">
        <h3 className="font-display font-bold text-2xl md:text-3xl text-center mb-10">Quattro esempi tipici</h3>
        <div className="grid md:grid-cols-2 gap-x-12">
          {ESEMPI.map((e, i) => (
            <div key={e.titolo} className={`border-t border-white/10 pt-6 pb-8 ${i >= 2 && !tutti ? 'hidden md:block' : ''}`}>
              <h4 className="font-display font-bold text-xl mb-3">{e.titolo}</h4>
              <p className="testo mb-2"><span className="font-bold text-gray-400">Oggi:</span> {e.oggi}</p>
              <p className="testo mb-3"><Evidenzia>Dopo:</Evidenzia> {e.dopo}</p>
              <a href={`#${e.servizio.id}`} className="text-sm font-bold text-[#D4AF37] hover:text-white transition-colors">{e.servizio.nome} →</a>
            </div>
          ))}
        </div>
        {!tutti && (
          <div className="md:hidden text-center">
            <button
              onClick={() => setTutti(true)}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors"
            >
              Altri due esempi
            </button>
          </div>
        )}
      </div>
    </div>
  </section>
  );
};

export default DalCaos;
