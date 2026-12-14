import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Intestazione } from '../components/comuni';

// Domande frequenti, con dentro «per chi non è». Solo risposte già vere.
const DOMANDE: { d: string; r: React.ReactNode; aperta?: boolean }[] = [
  {
    d: 'A chi non serve?',
    aperta: true,
    r: (
      <ul className="space-y-2 list-disc pl-5">
        <li>Per chi cerca un programma pronto da installare domani.</li>
        <li>Per chi cerca un programma ma riceve poche richieste al mese: il tempo risparmiato non lo ripagherebbe.</li>
      </ul>
    ),
  },
  {
    d: 'Mi proponete sempre un software?',
    r: 'No. Prima mappiamo il processo e lo semplifichiamo. Se basta riorganizzare il lavoro o formare il team sull\'AI, ci fermiamo lì. Il programma su misura lo proponiamo solo quando il tempo che fa risparmiare vale più di quanto costa.',
  },
  {
    d: 'Posso fermarmi dopo la mappatura?',
    r: 'Sì. Ogni servizio si può chiedere anche da solo. Dopo la mappatura ricevi per iscritto come lavorate oggi e cosa conviene cambiare: puoi metterlo in pratica per conto tuo o andare avanti con noi.',
  },
  {
    d: 'Cosa serve dalla mia azienda?',
    r: 'Qualche ora di chi fa il lavoro, per mappare e provare. Se costruiamo un programma, anche una persona di riferimento.',
  },
  {
    d: 'Devo cambiare gestionale?',
    r: 'Di solito no. Il programma lavora accanto a quello che hai già.',
  },
  {
    d: 'Dove stanno i miei dati?',
    r: 'Lo decidiamo insieme durante la consulenza, in base a cosa serve e a quanto sono riservati. Si possono realizzare anche soluzioni con i dati in locale, sui server della tua azienda.',
  },
  {
    d: 'Quanto tempo serve?',
    r: 'Dipende dal processo. In chiamata ti diamo un ordine di grandezza per il tuo caso.',
  },
  {
    d: 'Quanto costa?',
    r: 'Lo definiamo dopo la chiamata, quando il problema è chiaro: una proposta divisa in parti, ognuna con tempi e costo.',
  },
  {
    d: 'Un programma, una volta acceso, fa tutto da solo?',
    r: 'No. Serve un periodo di avvio, cioè il tempo in cui le tue persone imparano a usarlo e noi lo sistemiamo sui casi veri.',
  },
];

const Domande: React.FC = () => (
  <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="domande">
    <div className="max-w-7xl mx-auto">
      <Intestazione titolo="Domande frequenti." />
      <div className="max-w-3xl mx-auto border-t border-white/10">
        {DOMANDE.map((q) => (
          <details key={q.d} open={q.aperta} className="group border-b border-white/10">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-6 text-lg md:text-xl font-medium [&::-webkit-details-marker]:hidden">
              {q.d}
              <ChevronDown className="text-[#D4AF37] shrink-0 transition-transform group-open:rotate-180" size={22} />
            </summary>
            <div className="pb-6 -mt-1 testo text-lg">{q.r}</div>
          </details>
        ))}
        <p className="pt-8 text-center text-gray-400">
          Devi convincere il titolare o un socio? <a href="/in-breve/" className="text-white underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]">Mandagli AIXUM in una pagina.</a>
        </p>
      </div>
    </div>
  </section>
);

export default Domande;
