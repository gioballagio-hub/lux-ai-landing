import React from 'react';
import { Printer } from 'lucide-react';
import { CALENDAR_URL, EMAIL } from '../components/comuni';
import { ALTRI, PRINCIPALE, TAPPE, nomeServizio } from '../sezioni/Servizi';
import { NUMERI_CASO_TESTO } from '../sezioni/Caso';

// AIXUM in una pagina, da inoltrare o stampare, per chi deve decidere insieme ad altri (titolare, soci). Usa gli
// stessi testi della home (servizi, tappe e numeri del caso), così restano allineati. Nessun effetto di comparsa (data-no-compare):
// è un documento, e stampato deve uscire tutto.
const Titolo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="font-display font-bold text-xl text-[#D4AF37] mt-10 mb-3">{children}</h2>
);

const InBreve: React.FC = () => (
  <section className="pagina-breve pt-36 md:pt-44 pb-24 px-6" data-no-compare="">
    <div className="max-w-3xl mx-auto">
      <p className="text-gray-400 mb-3">AIXUM · Processi e AI per le PMI · aixum.it</p>
      <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-4">AIXUM in breve</h1>
      <p className="testo text-lg">Una pagina da inoltrare o stampare, per chi deve decidere insieme ad altri.</p>
      <button
        onClick={() => window.print()}
        className="no-stampa mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 font-bold hover:border-[#D4AF37] transition-colors"
      >
        <Printer size={18} className="text-[#D4AF37]" /> Stampa o salva in PDF
      </button>

      <Titolo>Chi siamo</Titolo>
      <p className="testo mb-3">
        AIXUM aiuta le piccole e medie imprese a lavorare meglio: prima mettiamo in ordine come si lavora, poi usiamo
        l'AI dove fa risparmiare davvero.
      </p>
      <p className="testo">
        Dietro c'è Giovanni Ballardin, laureato in ingegneria gestionale e fondatore di AIXUM. Si occupa di
        organizzazione del lavoro con aziende della distribuzione e della manifattura e insegna in enti di formazione
        accreditati, tra cui l'Istituto Veneto per il Lavoro e Confartigianato.
      </p>

      <Titolo>Cosa facciamo</Titolo>
      <ul className="space-y-3">
        {[PRINCIPALE, ...ALTRI].map((s) => (
          <li key={s.id} className="testo"><strong className="text-white">{nomeServizio(s)}.</strong> {s.testo}</li>
        ))}
      </ul>
      <p className="testo mt-3">Ogni servizio si può richiedere anche da solo.</p>

      <Titolo>Come si lavora</Titolo>
      <ol className="space-y-2">
        {TAPPE.map((t, i) => (
          <li key={t.titolo} className="testo">
            <strong className="text-white">{i + 1}. {t.titolo}.</strong> {t.testo}
            {t.servizi && <> Per esempio: {t.servizi.map((x) => x.nome).join(', ')}.</>}
          </li>
        ))}
      </ol>
      <p className="testo mt-3">Si comincia da una cosa sola. Il resto si aggiunge quando serve.</p>

      <Titolo>Un esempio: Magnus</Titolo>
      <p className="testo mb-3">
        Magnus importa ricambi per auto americane e li vende a officine e negozi in tutta Italia. Prima tutto passava dal
        telefono; oggi ha un portale fatto su misura, dove i clienti ordinano da soli.
      </p>
      <ul className="testo list-disc pl-5 space-y-1">
        {NUMERI_CASO_TESTO.map((n, i) => <li key={n}>{n}{i < NUMERI_CASO_TESTO.length - 1 ? ';' : '.'}</li>)}
      </ul>
      <p className="testo mt-3">Il caso completo: <a href="/caso-portale/" className="text-white underline decoration-[#D4AF37] underline-offset-4">aixum.it/caso-portale</a></p>

      <Titolo>Le domande che fanno tutti</Titolo>
      <ul className="testo list-disc pl-5 space-y-2">
        <li><strong className="text-white">Proponete sempre un software?</strong> No. Se basta riorganizzare il lavoro o formare il team sull'AI, ci fermiamo lì.</li>
        <li><strong className="text-white">Ci si può fermare dopo la mappatura?</strong> Sì. Ricevete per iscritto come lavorate oggi e cosa conviene cambiare.</li>
        <li><strong className="text-white">Bisogna cambiare gestionale?</strong> Di solito no: il programma lavora accanto a quello che avete già.</li>
        <li><strong className="text-white">Dove stanno i dati?</strong> Lo decidiamo insieme durante la consulenza; si possono realizzare anche soluzioni con i dati in locale, sui server dell'azienda.</li>
        <li><strong className="text-white">Quanto costa?</strong> Lo definiamo dopo la chiamata, quando il problema è chiaro: una proposta divisa in parti, ognuna con tempi e costo.</li>
      </ul>

      <Titolo>Come iniziare</Titolo>
      <p className="testo">
        Una chiamata di 15 minuti, gratis: ci raccontate come lavorate oggi o di cosa avete bisogno, e vi diciamo se
        possiamo esservi utili.
      </p>
      <p className="testo mt-3">
        Per prenotare: <a href={CALENDAR_URL} className="text-white underline decoration-[#D4AF37] underline-offset-4">dal sito aixum.it, pulsante «Prenota una call»</a> · Email: <a href={`mailto:${EMAIL}`} className="text-white underline decoration-[#D4AF37] underline-offset-4">{EMAIL}</a>
      </p>
    </div>
  </section>
);

export default InBreve;
