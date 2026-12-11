import React from 'react';
import Apertura from '../sezioni/Apertura';
import DalCaos from '../sezioni/DalCaos';
import CosaRicevi from '../sezioni/CosaRicevi';
import TiRiconosci from '../sezioni/TiRiconosci';
import Caso from '../sezioni/Caso';
import SuMisura from '../sezioni/SuMisura';
import ComeLavoro from '../sezioni/ComeLavoro';
import ChiSono from '../sezioni/ChiSono';
import Servizi from '../sezioni/Servizi';
import Domande from '../sezioni/Domande';
import Contatti from '../sezioni/Contatti';

// Home: apertura, dal caos all'ordine, cosa ricevi, poi i 9 blocchi scelti dopo gli audit
const Home: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <>
    <Apertura onVideo={onVideo} />
    <DalCaos />
    <CosaRicevi />
    <TiRiconosci />
    <Caso />
    <SuMisura />
    <ComeLavoro />
    <ChiSono />
    <Servizi />
    <Domande />
    <Contatti onVideo={onVideo} />
  </>
);

export default Home;
