import React, { useState } from 'react';
import { ShieldCheck, BarChartHorizontal } from 'lucide-react';

// Privacy e cookie: spostati così come erano dal vecchio App.tsx (testo legale invariato)

// --- Testo della privacy (invariato): usato dalla pagina /privacy/ ---
export const TestoPrivacy: React.FC = () => (
  <>
    <h1 className="text-3xl font-display font-bold mb-2">Privacy Policy</h1>
    <p className="text-sm text-gray-500 mb-8">Ultimo aggiornamento: 18 Febbraio 2026</p>
    
    <div className="space-y-8 text-gray-400 leading-relaxed">
      <section>
        <h3 className="text-white font-bold text-xl mb-3">Titolare del Trattamento dei Dati</h3>
        <p>Il brand AIXUM è un servizio offerto da GIBA Solutions di Giovanni Ballardin. Il Titolare del Trattamento è Giovanni Ballardin, con sede legale in VIA VESPUCCI AMERIGO N. 82, 35030 - Selvazzano Dentro (PD) - IT, P.IVA: IT05606970282, email: info@aixum.it.</p>
      </section>

      <section>
        <h3 className="text-white font-bold text-xl mb-3">Tipologie di Dati Raccolti</h3>
        <p>Raccogliamo dati personali per fornire e migliorare i nostri servizi. Le tipologie di dati raccolti includono:</p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong className="text-gray-300">Dati di Navigazione:</strong> Indirizzi IP, tipo di browser, orari di accesso e altri parametri relativi al sistema operativo e all'ambiente informatico dell'utente, raccolti tramite cookie o altre tecnologie di tracciamento.</li>
          <li><strong className="text-gray-300">Dati forniti volontariamente dall'utente:</strong> Nome, cognome, indirizzo email, numero di telefono e informazioni aziendali fornite tramite il modulo di contatto del sito o tramite servizi di terze parti come Google Calendar per la prenotazione di consulenze.</li>
        </ul>
      </section>
      
      <section>
        <h3 className="text-white font-bold text-xl mb-3">Finalità e Base Giuridica del Trattamento</h3>
        <p>I dati sono trattati per le seguenti finalità:</p>
         <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong className="text-gray-300">Erogazione del servizio:</strong> Per rispondere a richieste di informazioni e gestire le prenotazioni (base giuridica: esecuzione di misure precontrattuali).</li>
          <li><strong className="text-gray-300">Miglioramento del sito:</strong> Utilizzo di dati aggregati e anonimi per analizzare il traffico e migliorare l'esperienza utente, previo consenso (base giuridica: consenso).</li>
          <li><strong className="text-gray-300">Adempimenti di legge:</strong> Per obblighi legali e fiscali a cui il Titolare è soggetto.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-white font-bold text-xl mb-3">Cookie Policy</h3>
        <p>Questo sito utilizza cookie tecnici, necessari al funzionamento, e cookie analitici di terze parti (es. Google Analytics) per raccogliere informazioni in forma aggregata. L'installazione dei cookie non essenziali avviene solo previo tuo esplicito consenso. Puoi gestire o revocare il tuo consenso in qualsiasi momento tramite il pannello "Preferenze Cookie" accessibile dal footer del sito.</p>
      </section>

      <section>
        <h3 className="text-white font-bold text-xl mb-3">Comunicazione dei Dati e Terze Parti</h3>
        <p>I tuoi dati non saranno diffusi. Potranno essere comunicati a fornitori di servizi esterni (es. Calendar per le prenotazioni, Web3Forms per l'inoltro via email dei messaggi del modulo di contatto, fornitori di servizi tecnici, hosting provider) nominati, se necessario, Responsabili del Trattamento. Web3Forms ha i server negli Stati Uniti: i messaggi del modulo passano dai suoi server, che li inoltrano via email al Titolare e, come dichiara il servizio, non li archiviano. L'elenco aggiornato dei Responsabili potrà sempre essere richiesto al Titolare del Trattamento.</p>
      </section>
      
      <section>
        <h3 className="text-white font-bold text-xl mb-3">Periodo di Conservazione</h3>
        <p>I dati sono conservati per il tempo strettamente necessario a conseguire gli scopi per cui sono stati raccolti e nel rispetto delle normative vigenti. I dati per finalità di marketing basate sul consenso sono conservati fino a revoca dello stesso.</p>
      </section>
      
      <section>
        <h3 className="text-white font-bold text-xl mb-3">Diritti dell'Interessato (Artt. 15-22 GDPR)</h3>
        <p>In qualità di interessato, hai il diritto di:</p>
         <ul className="list-disc pl-6 mt-4 space-y-2">
          <li>Ottenere la conferma dell'esistenza o meno di dati personali che ti riguardano.</li>
          <li>Ottenere l'indicazione dell'origine dei dati, delle finalità e modalità del trattamento.</li>
          <li>Ottenere l'aggiornamento, la rettificazione o l'integrazione dei dati.</li>
          <li>Richiedere la cancellazione (diritto all'oblio), la trasformazione in forma anonima o il blocco dei dati trattati in violazione di legge.</li>
          <li>Opporti, in tutto o in parte, per motivi legittimi, al trattamento dei dati personali che ti riguardano.</li>
          <li>Revocare il consenso in qualsiasi momento senza pregiudicare la liceità del trattamento basata sul consenso prestato prima della revoca.</li>
          <li>Proporre reclamo a un'autorità di controllo (Garante per la Protezione dei Dati Personali).</li>
        </ul>
        <p className="mt-4">Per esercitare i tuoi diritti, puoi contattare il Titolare all'indirizzo email indicato.</p>
      </section>
    </div>
  </>
);

// --- GDPR & Cookie Components ---

export const CookiePreferencesModal: React.FC<{
  onClose: () => void;
  onSave: (prefs: { analytics: boolean }) => void;
}> = ({ onClose, onSave }) => {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
    let savedPrefsJSON: string | null = null;
    try { savedPrefsJSON = localStorage.getItem('cookiePreferences'); } catch { savedPrefsJSON = null; }
    if (savedPrefsJSON) {
      try {
        const savedPrefs = JSON.parse(savedPrefsJSON);
        return !!savedPrefs.analytics;
      } catch (e) {
        console.error("Failed to parse cookie preferences:", e);
        return false;
      }
    }
    return false;
  });

  const handleSave = () => {
    onSave({ analytics: analyticsEnabled });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative w-full max-w-2xl glass-card gold-border rounded-[32px] overflow-hidden">
        <div className="p-8 md:p-12">
          <h3 className="text-2xl font-display font-bold mb-4">Preferenze Cookie</h3>
          <p className="text-gray-400 mb-8">
            Per offrirti la migliore esperienza possibile, utilizziamo i cookie. Seleziona le tue preferenze qui sotto. Puoi modificarle in qualsiasi momento.
          </p>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#D4AF37]" /> Cookie Strettamente Necessari
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">Sempre attivi. Questi cookie sono essenziali per il funzionamento del sito.</p>
                </div>
                <div className="w-12 h-6 flex items-center rounded-full bg-green-500/50 p-1">
                  <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
               <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <BarChartHorizontal size={18} className="text-[#D4AF37]" /> Cookie Analitici
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">Ci aiutano a capire come usi il sito per migliorarlo.</p>
                </div>
                 <button
                   role="switch"
                   aria-checked={analyticsEnabled}
                   onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                   className={`${
                     analyticsEnabled ? 'bg-green-500' : 'bg-gray-600'
                   } relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
                 >
                   <span
                     className={`${
                       analyticsEnabled ? 'translate-x-6' : 'translate-x-1'
                     } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                   />
                 </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button onClick={handleSave} className="w-full px-8 py-4 gold-gradient text-black rounded-xl font-bold gold-glow">
              Salva Preferenze
            </button>
            <button onClick={onClose} className="w-full px-8 py-4 glass-card gold-border rounded-xl font-bold text-lg hover:bg-white/5">
              Chiudi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


export const CookieConsentBanner: React.FC<{
  onAccept: () => void;
  onReject: () => void;
  onCustomize: () => void;
}> = ({ onAccept, onReject, onCustomize }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] p-6">
       <div className="max-w-4xl mx-auto glass-card gold-border p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6">
          <p className="text-sm text-gray-300 flex-grow">
            Questo sito utilizza cookie per migliorare la tua esperienza. Rispettiamo la tua privacy e ti diamo il pieno controllo su quali cookie facoltativi abilitare.
          </p>
          <div className="flex items-center gap-4 flex-shrink-0 w-full md:w-auto">
            <button onClick={onReject} className="w-full md:w-auto px-6 py-3 glass-card gold-border rounded-xl font-bold hover:bg-white/5 transition-all">
              Rifiuta Tutti
            </button>
            <button onClick={onAccept} className="w-full md:w-auto px-6 py-3 gold-gradient text-black rounded-xl font-bold gold-glow transition-all">
              Accetta Tutti
            </button>
          </div>
          <button onClick={onCustomize} className="text-xs text-gray-500 hover:text-white underline whitespace-nowrap">
            Personalizza
          </button>
       </div>
    </div>
  );
};
