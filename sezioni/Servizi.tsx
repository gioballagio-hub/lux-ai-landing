import React from 'react';
import { ArrowRight, Brain, Calculator, GraduationCap, Map as Mappa, Monitor } from 'lucide-react';
import { Evidenzia, InFila, Intestazione, Prenota, useFila } from '../components/comuni';
import ChatEsempio, { Messaggio } from '../components/ChatEsempio';

// Il servizio principale in grande, gli altri sotto. Ogni servizio ha un'icona e un esempio di quando chiamarci.
// «id»: l'ancora della scheda, usata anche da «Ti riconosci?» per rimandare al servizio giusto.
// «nota»: spiegazione breve del nome, tra parentesi; «esempi»: casi concreti, in elenco sotto il testo;
// «chat»: una dimostrazione con dati inventati, prima degli esempi.
export type Servizio = { id: string; icona: React.ElementType; titolo: string; nota?: string; testo: React.ReactNode; esempi?: string[]; chat?: Messaggio[]; chiamaci: string };

export const nomeServizio = (s: Servizio) => (s.nota ? `${s.titolo} (${s.nota})` : s.titolo);

export const PRINCIPALE: Servizio = {
  id: 'servizio-rete',
  icona: Monitor,
  titolo: 'Sistemi su misura per chi vende attraverso una rete',
  testo: <>Per chi vende a distributori, rivenditori o installatori, e <Evidenzia>per chi vuole vendere direttamente ai propri clienti, senza intermediari</Evidenzia>. Portali, ordini, magazzino e spedizioni collegati tra loro, costruiti sul processo nuovo.</>,
  chiamaci: 'vuoi che i clienti ordinino da soli, con i loro prezzi, senza telefonarti.',
};

export const ALTRI: Servizio[] = [
  {
    id: 'servizio-mappatura',
    icona: Mappa,
    titolo: 'Mappatura dei processi',
    testo: 'Ricevi per iscritto come lavorate oggi, cosa togliere e cosa conviene cambiare.',
    chiamaci: 'vuoi capire dove si inceppa il lavoro prima di comprare un programma nuovo.',
  },
  {
    id: 'servizio-formazione',
    icona: GraduationCap,
    titolo: 'Formazione AI in azienda',
    testo: 'Una formazione su misura con strumenti come ChatGPT e Claude, che parte dal vostro livello di conoscenza. Quello che imparate lo potete usare da subito.',
    chiamaci: 'vuoi che il team usi l\'AI nel lavoro di tutti i giorni, non solo per curiosità.',
  },
  {
    id: 'servizio-report',
    icona: Calculator,
    titolo: 'Report e ordini automatici',
    testo: 'Vendite e scorte sempre aggiornate, ordini ai fornitori già calcolati. Tu controlli e confermi.',
    chiamaci: 'vuoi il riepilogo della settimana già pronto, senza passare ore su Excel.',
  },
  {
    id: 'servizio-memoria',
    icona: Brain,
    titolo: 'Company Brain',
    nota: 'cervello dell\'azienda',
    testo: 'Le informazioni che colleghi e dipendenti ti chiedono di continuo, scritte una volta per tutte in un unico posto: procedure, passaggi per fare ogni attività, regole e condizioni. Chi ha una domanda la fa con parole sue e trova da solo la risposta, con la fonte, senza interrompere nessuno.',
    chat: [
      { chiede: true, righe: ['Un cliente vuole restituire un articolo ordinato per sbaglio. Come apro il reso?'] },
      {
        righe: [
          '1. Controlla che dalla consegna siano passati meno di 30 giorni.',
          '2. Apri il reso nel gestionale, nella sezione Resi, con il numero dell\'ordine.',
          '3. Manda al cliente l\'etichetta per la spedizione.',
        ],
        fonte: 'procedura resi, aggiornata a marzo.',
      },
      { chiede: true, righe: ['Che condizioni ha il cliente con codice 1042?'] },
      { righe: ['Listino B: 15% di sconto sui prodotti, trasporto gratis sopra i 300 €.'], fonte: 'scheda cliente 1042.' },
    ],
    esempi: [
      'Come si prepara un preventivo',
      'I passaggi per inserire un ordine nel gestionale',
      'Cosa deve sapere chi arriva in azienda il primo giorno',
    ],
    chiamaci: 'vuoi che quello che sanno due o tre persone sia a disposizione di tutti.',
  },
];

const Chiamaci: React.FC<{ testo: string; className?: string }> = ({ testo, className = '' }) => (
  <p className={`pt-5 border-t border-white/10 leading-snug ${className}`}>
    <Evidenzia>Chiamaci se</Evidenzia> <span className="text-gray-300">{testo}</span>
  </p>
);

// Da dove si parte: un percorso in quattro tappe, da ciò che urge oggi a un'azienda che dipende meno dalle
// singole persone. Le tappe si accendono una dopo l'altra; i servizi nominati portano alla loro scheda.
type Tappa = { titolo: string; testo?: string; servizi?: { id: string; nome: string }[]; arrivo?: boolean };
export const TAPPE: Tappa[] = [
  {
    titolo: 'Si parte da ciò che urge',
    testo: 'Un problema preciso che pesa adesso, oppure il team che vuole imparare a usare l\'AI.',
    servizi: [{ id: 'servizio-formazione', nome: 'Formazione AI in azienda' }],
  },
  {
    titolo: 'Si capisce e si migliora il processo',
    testo: 'Insieme a chi fa il lavoro, si vede dove si perde tempo.',
    servizi: [{ id: 'servizio-mappatura', nome: 'Mappatura dei processi' }],
  },
  {
    titolo: 'Si aggiungono gli strumenti giusti',
    servizi: [
      { id: 'servizio-rete', nome: 'Sistemi su misura' },
      { id: 'servizio-report', nome: 'Report e ordini automatici' },
      { id: 'servizio-memoria', nome: 'Company Brain' },
    ],
  },
  {
    titolo: 'L\'azienda dipende meno dalle singole persone',
    testo: 'Un team che usa l\'AI, il sapere scritto, i processi in ordine.',
    arrivo: true,
  },
];

// Stesso disegno dei passi della pagina «Il metodo»: cerchi numerati che si accendono d'oro (l'ultimo si riempie),
// senza riquadri. Una linea sottile unisce i cerchi: in orizzontale sul computer, in verticale sul telefono.
const Percorso: React.FC = () => {
  const prenota = useFila(700);
  return (
    <div className="mt-20">
      <h3 className="font-display font-bold text-2xl md:text-3xl text-center mb-12">Da dove si parte?</h3>
      <ol className="grid gap-4 lg:grid-cols-4 lg:gap-8">
        {TAPPE.map((t, i) => {
          const ultima = i === TAPPE.length - 1;
          return (
            <InFila as="li" key={t.titolo} prenota={prenota} className="relative text-center">
              {!ultima && <span aria-hidden="true" className="hidden lg:block absolute top-[22px] left-[calc(50%+34px)] w-[calc(100%+2rem-68px)] h-px bg-[#D4AF37]/50" />}
              <span className={`mx-auto mb-5 w-11 h-11 rounded-full border flex items-center justify-center font-display font-bold ${ultima ? 'luce-piena bg-[#D4AF37] border-[#D4AF37] text-black' : 'luce border-[#D4AF37] text-[#D4AF37]'}`}>{i + 1}</span>
              <h4 className="font-display font-bold text-xl mb-2 max-w-[18rem] mx-auto">{t.titolo}</h4>
              {t.testo && <p className="testo max-w-[18rem] mx-auto">{t.testo}</p>}
              {t.servizi && (
                <ul className="mt-3 space-y-1">
                  {t.servizi.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} className="font-bold text-[#D4AF37] hover:text-white transition-colors">{x.nome}</a>
                    </li>
                  ))}
                </ul>
              )}
              {!ultima && <span aria-hidden="true" className="lg:hidden block w-px h-8 mx-auto mt-6 bg-[#D4AF37]/50" />}
            </InFila>
          );
        })}
      </ol>
      <p className="text-center text-lg md:text-xl mt-12">
        <Evidenzia>Si comincia da una cosa sola. Il resto si aggiunge quando serve.</Evidenzia>
      </p>
    </div>
  );
};

// Scheda grande, centrata e con il bordo d'oro: il servizio principale e il Company Brain
const SchedaGrande: React.FC<{ s: Servizio; prenota: Prenota; className?: string; children?: React.ReactNode }> = ({ s, prenota, className = '', children }) => {
  const Icona = s.icona;
  return (
    <InFila carta prenota={prenota} className={`p-8 md:p-10 rounded-2xl border border-[#D4AF37]/40 bg-[#111] text-center ${className}`}>
      <Icona size={36} strokeWidth={1.6} className="text-[#D4AF37] mx-auto mb-5" aria-hidden="true" />
      <h3 id={s.id} className="scroll-mt-32 font-display font-bold text-2xl md:text-3xl mb-3">
        {s.titolo}
        {s.nota && <span className="block mt-1 font-sans font-normal text-lg text-gray-400">({s.nota})</span>}
      </h3>
      <p className="testo text-lg max-w-2xl mx-auto mb-6">{s.testo}</p>
      {s.chat && <ChatEsempio messaggi={s.chat} nota="Esempio con dati inventati" />}
      {s.esempi && (
        <div className="max-w-2xl mx-auto mb-8">
          <p className="font-bold text-white mb-4">{s.chat ? 'Altre domande, per esempio:' : 'Per esempio:'}</p>
          <ul className="w-fit mx-auto space-y-2 text-left text-gray-300">
            {s.esempi.map((e) => (
              <li key={e} className="flex gap-3"><span className="mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden="true" />{e}</li>
            ))}
          </ul>
        </div>
      )}
      <Chiamaci testo={s.chiamaci} className="text-lg max-w-2xl mx-auto [text-wrap:balance]" />
      {children}
    </InFila>
  );
};

const Servizi: React.FC = () => {
  const prenota = useFila(800);
  return (
  <section id="servizi" className="py-24 md:py-32 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <Intestazione
        titolo="Cosa facciamo."
        sotto="Prima capiamo come lavora la tua azienda, poi ti proponiamo solo ciò che serve. Ogni servizio si può richiedere anche singolarmente."
      />

      <SchedaGrande s={PRINCIPALE} prenota={prenota} className="mb-6">
        <a href="/caso-portale/" className="mt-6 inline-flex items-center gap-2 font-bold text-[#D4AF37] hover:text-white transition-colors">
          Guarda il caso Magnus <ArrowRight size={18} />
        </a>
      </SchedaGrande>

      <div className="grid gap-6 lg:grid-cols-3">
        {ALTRI.filter((s) => !s.esempi).map((s) => {
          const IconaServizio = s.icona;
          return (
            <InFila carta key={s.id} prenota={prenota} className="flex flex-col p-7 rounded-2xl border border-white/10 bg-[#111]">
              <IconaServizio size={30} strokeWidth={1.6} className="text-[#D4AF37] mb-5" aria-hidden="true" />
              <h3 id={s.id} className="scroll-mt-32 font-display font-bold text-xl mb-3">{s.titolo}</h3>
              <p className="testo mb-6">{s.testo}</p>
              <Chiamaci testo={s.chiamaci} className="mt-auto" />
            </InFila>
          );
        })}
      </div>

      {ALTRI.filter((s) => s.esempi).map((s) => <SchedaGrande key={s.id} s={s} prenota={prenota} className="mt-6" />)}

      <Percorso />
    </div>
  </section>
  );
};

export default Servizi;
