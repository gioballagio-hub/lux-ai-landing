import React, { useEffect, useRef } from 'react';
import { giaVisibile, inScena } from './scorrimento';

// Una chat d'esempio: chi chiede a destra, chi risponde a sinistra, con la fonte sotto la risposta. Come la chat di
// «Ti riconosci?»: prima i tre puntini di chi scrive, poi il fumetto, uno dopo l'altro, quando si arriva alla chat.
export type Messaggio = { chiede?: boolean; righe: string[]; fonte?: string };

const ChatEsempio: React.FC<{ messaggi: Messaggio[]; nota?: string }> = ({ messaggi, nota }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || giaVisibile(el)) return;
    el.dataset.chat = 'attesa';
    return inScena({ el, aTempo: true, accendi: () => { el.dataset.chat = 'acceso'; } });
  }, []);
  return (
    <div className="max-w-xl mx-auto mb-8">
      {nota && <p className="mb-4 text-center"><span className="inline-block px-3 py-1 rounded-full border border-white/20 text-sm text-gray-300">{nota}</span></p>}
      <div ref={ref} data-no-compare="" className="chat flex flex-col items-start gap-3 text-left">
        {messaggi.map((m, i) => (
          <div key={i} className={`relative max-w-[90%] ${m.chiede ? 'chat-destra' : ''}`} style={{ '--i': i } as React.CSSProperties}>
            <span className="chat-scrive" aria-hidden="true"><i /><i /><i /></span>
            <div className="chat-fumetto">
              {m.righe.map((r) => <p key={r} className="m-0">{r}</p>)}
              {m.fonte && <p className="mt-2 text-sm text-gray-400">Fonte: {m.fonte}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatEsempio;
