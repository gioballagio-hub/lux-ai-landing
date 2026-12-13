import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Intestazione, PulsanteChiamata } from '../components/comuni';
import { giaVisibile, inScena } from '../components/scorrimento';

// I sintomi che il cliente vive già, anche se non li chiama problema
const SINTOMI = [
  'Gli ordini arrivano al telefono, su WhatsApp e per mail.',
  'Le stesse domande arrivano ogni giorno, e qualcuno deve rispondere.',
  'Listini e sconti si mandano a mano, un cliente alla volta.',
  'Se manca una persona, nessuno sa a che punto sono gli ordini.',
  'Qualche reso nasce da un messaggio letto male o da una chiamata dimenticata.',
  'Alcune cose si fanno su Excel perché il gestionale non le prevede.',
];

// Le frasi di chi tiene tutto in testa arrivano come messaggi in chat: prima i tre puntini di chi sta scrivendo,
// poi il fumetto. Nell'HTML preparato in anticipo i messaggi sono già visibili; si nascondono solo se sono ancora
// sotto lo schermo, e quando ci si arriva arrivano da soli, uno dopo l'altro (stato nell'attributo data-chat).
const MESSAGGI = ['Te lo rimando per mail.', 'Ti richiamo per confermare.', 'Controllo e ti faccio sapere.'];

const Chat: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || giaVisibile(el)) return;
    el.dataset.chat = 'attesa';
    return inScena({ el, aTempo: true, accendi: () => { el.dataset.chat = 'acceso'; } });
  }, []);
  return (
    <div ref={ref} data-no-compare="" className="chat max-w-sm mx-auto mt-8 flex flex-col items-start gap-2">
      {MESSAGGI.map((m, i) => (
        <div key={m} className="relative" style={{ '--i': i } as React.CSSProperties}>
          <span className="chat-scrive" aria-hidden="true"><i /><i /><i /></span>
          <p className="chat-fumetto">{m}</p>
        </div>
      ))}
    </div>
  );
};

const esito = (n: number) => {
  if (n === 0) return 'Spunta quello che succede anche da te. Le risposte restano sul tuo schermo.';
  if (n === 1) return 'Ne hai spuntata una. Spesso basta mettere ordine nel processo, anche senza software nuovo.';
  if (n === 2) return 'Ne hai spuntate due. Spesso basta mettere ordine nel processo, anche senza software nuovo.';
  return `Ne hai spuntate ${n}. Capita quando l'azienda cresce più in fretta della sua organizzazione. Parliamone.`;
};

const TiRiconosci: React.FC = () => {
  const [spuntati, setSpuntati] = useState<Set<number>>(new Set());
  const cambia = (i: number) => {
    setSpuntati((prima) => {
      const nuovi = new Set(prima);
      nuovi.has(i) ? nuovi.delete(i) : nuovi.add(i);
      return nuovi;
    });
  };
  const n = spuntati.size;

  return (
    <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="ti-riconosci">
      <div className="max-w-7xl mx-auto">
        <Intestazione
          titolo="Ti riconosci?"
          mezzo={<Chat />}
          sotto="Se tutto passa da una o due persone, basta una telefonata lunga e il resto aspetta."
        />
        <div className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-3">
            {SINTOMI.map((s, i) => {
              const attivo = spuntati.has(i);
              return (
                <button
                  key={s}
                  role="checkbox"
                  aria-checked={attivo}
                  onClick={() => cambia(i)}
                  className={`flex items-start gap-4 text-left p-5 rounded-xl border transition-colors ${attivo ? 'border-[#D4AF37] text-white bg-[#D4AF37]/[0.06]' : 'border-white/10 text-gray-300 hover:border-white/30'}`}
                >
                  <span className={`mt-0.5 w-6 h-6 shrink-0 rounded flex items-center justify-center border transition-colors ${attivo ? 'bg-[#D4AF37] border-[#D4AF37]' : 'border-white/30'}`}>
                    {attivo && <Check size={16} className="text-black" strokeWidth={3} />}
                  </span>
                  <span className="text-base leading-snug">{s}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center min-h-[6rem]" aria-live="polite">
            <p data-vivo="" className={n >= 3 ? 'text-white text-lg max-w-2xl mx-auto' : 'text-gray-400'}>{esito(n)}</p>
            {n >= 3 && <PulsanteChiamata className="mt-5" />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TiRiconosci;
