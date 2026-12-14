import React, { useState } from 'react';
import { Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { EMAIL } from './comuni';
import { evento } from './analisi';

// Il modulo manda la richiesta a Web3Forms, che la inoltra per email e non la conserva.
// Il codice di accesso è pubblico per natura (sta nella pagina): lo dice il servizio stesso.
const CHIAVE_MODULO = '76a656da-b58c-4468-a2c5-6d5786db953e';
const INDIRIZZO = 'https://api.web3forms.com/submit';

const BISOGNI = [
  'Un programma su misura',
  'Mappatura dei processi',
  'Formazione AI in azienda',
  'Company Brain (cervello dell\'azienda)',
  'Report e ordini automatici',
  'Non lo so ancora',
];

// Dipendenti: fasce della definizione europea di PMI (Raccomandazione UE 2003/361).
// Fatturato annuo in milioni di euro, senza buchi tra una fascia e l'altra.
const DIPENDENTI = ['1-9 dipendenti', '10-49 dipendenti', '50-249 dipendenti', '250 dipendenti o più'];
const FATTURATO = ['< 1M', '1M - 5M', '5M - 10M', '10M - 20M', '> 20M'];

const etichetta = 'block text-xs font-bold uppercase tracking-[0.12em] text-gray-400 mb-2';
const campo = 'w-full rounded-xl border border-white/10 bg-[var(--scheda)] px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors';

type Stato = 'pronto' | 'invio' | 'inviato' | 'errore';

const ModuloContatto: React.FC = () => {
  const [stato, setStato] = useState<Stato>('pronto');

  const invia = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dati = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (dati.botcheck) return; // campo nascosto: lo riempiono solo i programmi automatici
    setStato('invio');
    try {
      if (!CHIAVE_MODULO) throw new Error('manca il codice di accesso');
      const risposta = await fetch(INDIRIZZO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...dati,
          access_key: CHIAVE_MODULO,
          subject: `Nuova richiesta dal sito: ${dati.azienda || dati.nome}`,
          from_name: 'Sito AIXUM',
        }),
      });
      const esito = await risposta.json();
      if (!esito.success) throw new Error(esito.message || 'invio non riuscito');
      setStato('inviato');
      evento('invia_modulo', { bisogno: dati.bisogno });
    } catch {
      setStato('errore');
    }
  };

  if (stato === 'inviato') {
    return (
      <div className="rounded-2xl border border-[#D4AF37]/40 bg-[var(--scheda)] p-8 md:p-10 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto mb-4 text-[#D4AF37]" />
        <p className="font-display font-bold text-2xl mb-2">Grazie, abbiamo ricevuto la tua richiesta.</p>
        <p className="testo">Ti ricontattiamo per fissare la chiamata.</p>
      </div>
    );
  }

  return (
    <form onSubmit={invia} className="text-left rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
        <div>
          <label htmlFor="m-nome" className={etichetta}>Nome e cognome *</label>
          <input id="m-nome" name="nome" required autoComplete="name" className={campo} />
        </div>
        <div>
          <label htmlFor="m-email" className={etichetta}>Email aziendale *</label>
          <input id="m-email" name="email" type="email" required autoComplete="email" className={campo} />
        </div>
        <div>
          <label htmlFor="m-telefono" className={etichetta}>Telefono</label>
          <input id="m-telefono" name="telefono" type="tel" autoComplete="tel" placeholder="+39" className={campo} />
        </div>
        <div>
          <label htmlFor="m-azienda" className={etichetta}>Azienda *</label>
          <input id="m-azienda" name="azienda" required autoComplete="organization" className={campo} />
        </div>
        <div>
          <label htmlFor="m-ruolo" className={etichetta}>Il tuo ruolo in azienda *</label>
          <input id="m-ruolo" name="ruolo" required autoComplete="organization-title" placeholder="Es. titolare o commerciale" className={campo} />
        </div>
        <div>
          {/* testo e non «url»: così si può scrivere anche solo www.azienda.it */}
          <label htmlFor="m-sito" className={etichetta}>Sito dell'azienda</label>
          <input id="m-sito" name="sito" inputMode="url" autoComplete="url" placeholder="www.azienda.it" className={campo} />
        </div>
        <div>
          <label htmlFor="m-dipendenti" className={etichetta}>Dimensione dell'azienda *</label>
          <div className="relative">
            <select id="m-dipendenti" name="dipendenti" required defaultValue="" className={`${campo} appearance-none pr-12`}>
              <option value="" disabled>Quanti dipendenti?</option>
              {DIPENDENTI.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" aria-hidden="true" />
          </div>
        </div>
        <div>
          <label htmlFor="m-fatturato" className={etichetta}>Fatturato annuale</label>
          <div className="relative">
            <select id="m-fatturato" name="fatturato" defaultValue="" className={`${campo} appearance-none pr-12`}>
              <option value="">Preferisco non dirlo</option>
              {FATTURATO.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" aria-hidden="true" />
          </div>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="m-bisogno" className={etichetta}>Di cosa pensate di aver bisogno?</label>
          <div className="relative">
            <select id="m-bisogno" name="bisogno" defaultValue={BISOGNI[0]} className={`${campo} appearance-none pr-12`}>
              {BISOGNI.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" aria-hidden="true" />
          </div>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="m-messaggio" className={etichetta}>Descrivici in modo specifico il progetto o il bisogno *</label>
          <textarea
            id="m-messaggio"
            name="messaggio"
            required
            rows={5}
            placeholder="Per esempio: gli ordini arrivano al telefono e su WhatsApp e li ricopiamo a mano nel gestionale."
            className={`${campo} resize-y`}
          />
        </div>
      </div>

      {/* campo trappola, invisibile alle persone */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="mt-6 flex items-start gap-3 text-sm text-gray-300">
        <input type="checkbox" name="privacy" value="letta" required className="mt-0.5 w-5 h-5 shrink-0 accent-[#D4AF37]" />
        <span>Ho letto l'<a href="/privacy/" className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]">informativa sulla privacy</a>. *</span>
      </label>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={stato === 'invio'}
          className="inline-flex items-center justify-center gap-2 px-7 py-4 gold-gradient text-black rounded-xl font-bold text-base disabled:opacity-60"
        >
          {stato === 'invio' ? 'Invio in corso…' : <>Invia la richiesta <Send size={18} /></>}
        </button>
        <p className="text-sm text-gray-500">* campi obbligatori</p>
      </div>

      {stato === 'errore' && (
        <p className="mt-5 text-sm text-red-300" role="alert">
          Non siamo riusciti a inviare la richiesta. Scrivici a{' '}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>.
        </p>
      )}
    </form>
  );
};

export default ModuloContatto;
