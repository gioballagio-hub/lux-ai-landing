import React from 'react';
import { Evidenzia, Intestazione } from '../components/comuni';

const ChiSono: React.FC = () => (
  <section id="chi-sono" className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <Intestazione titolo="Chi c'è dietro." />
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 md:gap-14 items-center">
        <div className="md:col-span-4">
          <img
            src="/giovanni-ballardin-600.jpg"
            alt="Giovanni Ballardin, fondatore di AIXUM"
            className="rounded-2xl w-full max-w-[18rem] mx-auto h-auto object-cover aspect-[4/5]"
            loading="lazy"
          />
        </div>
        <div className="md:col-span-8 space-y-5 testo text-lg">
          <p>
            Sono Giovanni Ballardin, laureato in ingegneria gestionale. Mi occupo di organizzazione del lavoro con
            aziende della distribuzione e della manifattura, e insegno in enti di formazione accreditati, tra cui
            l'Istituto Veneto per il Lavoro e Confartigianato.
          </p>
          <p>
            Ho fondato AIXUM per unire questo metodo agli strumenti di intelligenza artificiale che oggi una PMI può
            usare: <Evidenzia>prima capire come lavora l'azienda, poi usare l'AI dove serve.</Evidenzia>
          </p>
          <p>Ogni soluzione la seguiamo anche dopo l'avvio, insieme a chi la usa ogni giorno.</p>
        </div>
      </div>
    </div>
  </section>
);

export default ChiSono;
