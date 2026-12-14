import React from 'react';
import Apertura from '../sezioni/Apertura';
import DalCaos from '../sezioni/DalCaos';
import TiRiconosci from '../sezioni/TiRiconosci';
import Caso from '../sezioni/Caso';
import ChiSono from '../sezioni/ChiSono';
import Servizi from '../sezioni/Servizi';
import Domande from '../sezioni/Domande';
import Contatti from '../sezioni/Contatti';

// Home corta, come una vetrina: apertura, i numeri del caso, dal caos all'ordine, ti riconosci, cosa facciamo, chi c'è
// dietro, domande, contatti. Il metodo (passi, mappa, su misura, cosa ricevi) ha la sua pagina: pagine/Metodo.tsx
const Home: React.FC<{ onVideo: () => void }> = ({ onVideo }) => (
  <>
    <Apertura onVideo={onVideo} />
    <Caso />
    <DalCaos />
    <TiRiconosci />
    <Servizi />
    <ChiSono />
    <Domande />
    <Contatti onVideo={onVideo} />
  </>
);

export default Home;
