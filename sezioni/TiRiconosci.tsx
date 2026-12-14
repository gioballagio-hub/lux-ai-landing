import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Intestazione, PulsanteChiamata } from '../components/comuni';
import { giaVisibile, inScena } from '../components/scorrimento';
import { ALTRI, PRINCIPALE, nomeServizio } from './Servizi';
import Calcolatore from '../components/Calcolatore';

// I sintomi che il cliente vive già, anche se non li chiama problema: uno per tipo di problema, ognuno con il
// servizio di «Cosa facciamo» che lo affronta (l'id della sua scheda)
const SINTOMI: { testo: string; servizio: string }[] = [
  { testo: 'Passi ore su attività che si ripetono uguali ogni settimana.', servizio: 'servizio-report' },
  { testo: 'C\'è un passaggio dove il lavoro si ferma sempre, e nessuno sa bene perché.', servizio: 'servizio-mappatura' },
  { testo: 'Se manca una persona, nessuno sa a che punto sono le cose.', servizio: 'servizio-memoria' },
  { testo: 'I clienti chiamano per chiedere prezzi, disponibilità e tempi.', servizio: 'servizio-rete' },
  { testo: 'I conti e i riepiloghi si fanno a mano, su Excel.', servizio: 'servizio-report' },
  { testo: 'Il team ha sentito parlare dell\'AI, ma non sa come usarla nel suo lavoro.', servizio: 'servizio-formazione' },
];
const SERVIZI = [PRINCIPALE, ...ALTRI];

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
  if (n === 0) return '';
  if (n === 1) return 'Ne hai spuntata una. Spesso basta rivedere il processo, prima ancora di qualsiasi strumento.';
  if (n === 2) return 'Ne hai spuntate due. Spesso basta rivedere il processo, prima ancora di qualsiasi strumento.';
  return `Ne hai spuntate ${n}. Problemi diversi ma collegati: si parte da quello che pesa di più e si guarda tutto il processo. Parliamone.`;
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
  // i servizi che rispondono ai sintomi spuntati, senza ripetizioni e nell'ordine di «Cosa facciamo»
  const scelti = new Set([...spuntati].map((i) => SINTOMI[i].servizio));
  const utili = SERVIZI.filter((s) => scelti.has(s.id));

  return (
    <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] border-t border-white/5" id="ti-riconosci">
      <div className="max-w-7xl mx-auto">
        <Intestazione
          titolo="Ti riconosci?"
          mezzo={<Chat />}
          sotto="Spunta quello che succede anche da te. Le risposte restano sul tuo schermo."
        />
        <div className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-3">
            {SINTOMI.map(({ testo: s }, i) => {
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
            {utili.length > 0 && (
              <p data-vivo="" className="mt-3 text-gray-400">
                Cosa può aiutarti:{' '}
                {utili.map((s, k) => (
                  <React.Fragment key={s.id}>
                    {k > 0 && ' · '}
                    <a href={`#${s.id}`} className="font-bold text-[#D4AF37] hover:text-white transition-colors">{nomeServizio(s)}</a>
                  </React.Fragment>
                ))}
              </p>
            )}
            {n >= 3 && <PulsanteChiamata className="mt-5" />}
          </div>
        </div>

        <Calcolatore />
      </div>
    </section>
  );
};

export default TiRiconosci;
