import React, { useEffect, useState } from 'react';
import Menu from './sezioni/Menu';
import { useTestoCheCompare } from './components/comuni';
import Piede from './sezioni/Piede';
import Home from './pagine/Home';
import CasoPortale from './pagine/CasoPortale';
import Metodo from './pagine/Metodo';
import InBreve from './pagine/InBreve';
import Privacy from './pagine/Privacy';
import NonTrovata from './pagine/NonTrovata';
import VideoModal from './components/VideoModal';
import { CookiePreferencesModal, CookieConsentBanner } from './components/Legale';
import { GA_ID, attivaAnalisi, disattivaAnalisi, evento } from './components/analisi';

// Con i cookie bloccati dal browser, localStorage può dare errore: non deve far sparire la pagina
const leggi = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const scrivi = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* scelta valida solo per questa visita */ } };

export type Pagina = 'home' | 'caso' | 'metodo' | 'inbreve' | 'privacy' | 'nontrovata';
type Consenso = 'loading' | 'pending' | 'accepted' | 'rejected' | 'custom';

const App: React.FC<{ pagina: Pagina }> = ({ pagina }) => {
  const [showVideo, setShowVideo] = useState(false);
  useTestoCheCompare(pagina);
  const [showCookiePrefs, setShowCookiePrefs] = useState(false);
  // «loading» finché non si legge la scelta salvata: così il banner non lampeggia a chi ha già scelto
  const [cookieConsent, setCookieConsent] = useState<Consenso>('loading');
  // cambia a ogni nuova scelta, anche se lo stato resta «custom»: così l'analisi si riaccende o si spegne
  const [sceltaCookie, setSceltaCookie] = useState(0);

  useEffect(() => {
    // Senza Google Analytics il sito usa solo cookie tecnici: il banner non serve
    if (!GA_ID) { setCookieConsent('rejected'); return; }
    const consent = leggi('cookieConsent');
    setCookieConsent((consent as Consenso) || 'pending');
  }, []);

  // Google Analytics parte solo se nelle preferenze salvate i cookie analitici sono accettati
  useEffect(() => {
    if (cookieConsent === 'loading' || cookieConsent === 'pending') return;
    let analytics = false;
    try { analytics = !!JSON.parse(leggi('cookiePreferences') || '{}').analytics; } catch { analytics = false; }
    if (analytics) attivaAnalisi(); else disattivaAnalisi();
  }, [cookieConsent, sceltaCookie]);

  // Conta i clic su «Prenota» (con la sezione da cui arrivano), solo se l'analisi è attiva
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="calendar.app.google"]');
      if (a) evento('prenota_chiamata', { sezione: a.closest('section')?.id || (a.closest('header') ? 'menu' : 'apertura'), pagina });
    };
    document.addEventListener('click', clic);
    return () => document.removeEventListener('click', clic);
  }, [pagina]);

  const handleAcceptAll = () => {
    scrivi('cookieConsent', 'accepted');
    scrivi('cookiePreferences', JSON.stringify({ analytics: true }));
    setCookieConsent('accepted');
    setSceltaCookie((n) => n + 1);
  };

  const handleRejectAll = () => {
    scrivi('cookieConsent', 'rejected');
    scrivi('cookiePreferences', JSON.stringify({ analytics: false }));
    setCookieConsent('rejected');
    setSceltaCookie((n) => n + 1);
  };

  const handleSavePreferences = (prefs: { analytics: boolean }) => {
    scrivi('cookieConsent', 'custom');
    scrivi('cookiePreferences', JSON.stringify(prefs));
    setCookieConsent('custom');
    setSceltaCookie((n) => n + 1);
    setShowCookiePrefs(false);
  };

  const apriVideo = () => { setShowVideo(true); evento('apri_video', { pagina }); };

  return (
    <div className="min-h-screen">
      <Menu pagina={pagina} />
      <main>
        {pagina === 'caso' ? <CasoPortale onVideo={apriVideo} />
          : pagina === 'metodo' ? <Metodo onVideo={apriVideo} />
          : pagina === 'inbreve' ? <InBreve />
          : pagina === 'privacy' ? <Privacy />
          : pagina === 'nontrovata' ? <NonTrovata />
          : <Home onVideo={apriVideo} />}
      </main>
      <Piede onCookiePrefsClick={() => setShowCookiePrefs(true)} />

      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}
      {showCookiePrefs && <CookiePreferencesModal onClose={() => setShowCookiePrefs(false)} onSave={handleSavePreferences} />}

      {cookieConsent === 'pending' && (
        <CookieConsentBanner
          onAccept={handleAcceptAll}
          onReject={handleRejectAll}
          onCustomize={() => setShowCookiePrefs(true)}
        />
      )}
    </div>
  );
};

export default App;
