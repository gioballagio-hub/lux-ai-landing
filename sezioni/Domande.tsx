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
        <li>Per chi riceve poche richieste al mese: il tempo risparmiato non ripagherebbe il programma.</li>
      </ul>
    ),
  },
  {
    d: 'Cosa serve dalla mia azienda?',
    r: 'Qualche ora di chi fa il lavoro, per mappare e provare, e una persona di riferimento mentre costruiamo il programma.',
  },
  {
    d: 'Devo cambiare gestionale?',
    r: 'Di solito no. Il programma lavora accanto a quello che hai già.',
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
    d: 'Una volta acceso, fa tutto da solo?',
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
      </div>
    </div>
  </section>
);

export default Domande;
