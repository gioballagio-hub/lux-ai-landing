import React from 'react';
import { Evidenzia, InFila, Intestazione, useFila } from '../components/comuni';

const FONTE_POLIMI = 'https://assosoftware.it/wp-content/uploads/2024/12/RicOssPol2024.pdf';

// Perché su misura: tre colonne uguali
const SuMisura: React.FC = () => {
  const prenota = useFila(800);
  return (
  <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="su-misura">
    <div className="max-w-7xl mx-auto">
      <Intestazione titolo={<>Il software si adatta a te.<br />Non il contrario.</>} />
      <div className="grid md:grid-cols-3 gap-6">
        <InFila carta prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[#111]">
          <p className="text-sm text-gray-400 mb-4">Il problema</p>
          <p className="font-display font-extrabold text-5xl text-[#D4AF37] leading-none mb-5">1 su 2</p>
          <p className="testo mb-4">
            delle PMI italiane, più o meno, adatta i propri processi al gestionale.
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Fonte:{' '}
            <a href={FONTE_POLIMI} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#D4AF37]">
              Politecnico di Milano e AssoSoftware, 2024
            </a>
            , su 520 PMI. AssoSoftware riunisce i produttori di gestionali.
          </p>
        </InFila>
        <InFila carta prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[#111]">
          <p className="text-sm text-gray-400 mb-4">La soluzione</p>
          <h3 className="font-display font-bold text-xl mb-4">Fatto sulle tue regole.</h3>
          <p className="testo">
            Listini, sconti, passaggi: <Evidenzia>il programma segue i tuoi</Evidenzia>. Dove serve, può collegarsi al gestionale che usi già.
          </p>
        </InFila>
        <InFila carta prenota={prenota} className="p-8 rounded-2xl border border-white/10 bg-[#111]">
          <p className="text-sm text-gray-400 mb-4">Nel tempo</p>
          <h3 className="font-display font-bold text-xl mb-4">Cambia quando cambi tu.</h3>
          <p className="testo">
            Un nuovo canale di vendita, persone nuove, un altro magazzino. Il programma si modifica a pezzi, senza ripartire
            da zero.
          </p>
        </InFila>
      </div>
    </div>
  </section>
  );
};

export default SuMisura;
