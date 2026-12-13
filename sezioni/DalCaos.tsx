import React from 'react';
import { Evidenzia, Intestazione } from '../components/comuni';
import CaosOrdine from '../components/CaosOrdine';

// Subito dopo l'apertura: cosa c'è prima e cosa c'è dopo
const DalCaos: React.FC = () => (
  <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="dal-caos">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Dal caos all'ordine."
        riordina
        sotto={<>Quando mappiamo un processo, di solito troviamo questo: chi fa cosa, quando e come lo sanno in pochi. <Evidenzia>Poi lo mettiamo in ordine.</Evidenzia></>}
      />
      <CaosOrdine />
    </div>
  </section>
);

export default DalCaos;
