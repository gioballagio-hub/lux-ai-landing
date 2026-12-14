import React, { useEffect, useState } from 'react';
import { ArrowLeft, Menu as IconaMenu, X } from 'lucide-react';
import { CALENDAR_URL } from '../components/comuni';
import type { Pagina } from '../App';

// Voci del menu: le pagine a parte e, nella home, le sezioni principali. Indirizzi con «/» davanti: funzionano da
// ogni pagina. «pagina» dice quale voce è quella aperta, in oro.
const VOCI: { href: string; testo: string; pagina?: Pagina }[] = [
  { href: '/caso-portale/', testo: 'Il caso', pagina: 'caso' },
  { href: '/metodo/', testo: 'Il metodo', pagina: 'metodo' },
  { href: '/#servizi', testo: 'Cosa facciamo' },
  { href: '/#chi-sono', testo: 'Chi c\'è dietro' },
  { href: '/#contatti', testo: 'Contatti' },
];

// Sul computer le voci stanno in riga; sul telefono e sul tablet si aprono dal pulsante del menu, a tendina.
// Nelle pagine a parte c'è anche il tasto per tornare al sito, sempre visibile; nella pagina del caso il bordo è d'oro.
const Menu: React.FC<{ pagina: Pagina }> = ({ pagina }) => {
  const [aperto, setAperto] = useState(false);
  const aParte = pagina === 'caso' || pagina === 'metodo' || pagina === 'inbreve';

  // il menu aperto si chiude con Esc
  useEffect(() => {
    if (!aperto) return;
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') setAperto(false); };
    window.addEventListener('keydown', tasto);
    return () => window.removeEventListener('keydown', tasto);
  }, [aperto]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b ${pagina === 'caso' ? 'border-[#D4AF37]/50' : 'border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        <a href="/" aria-label="AIXUM, pagina principale" className="shrink-0">
          <img src="/logo-aixum.png" alt="AIXUM - Italian AI Solutions" className="h-10 md:h-11 w-auto" />
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-300" aria-label="Menu principale">
          {VOCI.map((v) => (
            <a key={v.href} href={v.href} aria-current={v.pagina === pagina ? 'page' : undefined}
              className={`hover:text-[#D4AF37] transition-colors ${v.pagina === pagina ? 'text-[#D4AF37]' : ''}`}>{v.testo}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {aParte && (
            <a
              href="/"
              aria-label="Torna al sito"
              className="inline-flex items-center gap-2 px-2.5 md:px-4 py-2 rounded-lg border border-[#D4AF37] text-[#D4AF37] text-sm font-bold whitespace-nowrap hover:bg-[#D4AF37] hover:text-black transition-colors"
            >
              <ArrowLeft size={18} /><span className="hidden md:inline">Torna al sito</span>
            </a>
          )}
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 md:px-5 py-2.5 gold-gradient text-black rounded-lg text-sm font-bold transition-colors whitespace-nowrap"
          >
            Prenota<span className="hidden sm:inline"> una call</span>
          </a>
          <button
            type="button"
            onClick={() => setAperto((a) => !a)}
            aria-expanded={aperto}
            aria-controls="menu-tendina"
            aria-label={aperto ? 'Chiudi il menu' : 'Apri il menu'}
            className="lg:hidden w-10 h-10 shrink-0 rounded-lg border border-white/20 flex items-center justify-center text-white hover:border-[#D4AF37] transition-colors"
          >
            {aperto ? <X size={20} /> : <IconaMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu a tendina per telefono e tablet: voci grandi, facili da toccare; si chiude toccando una voce */}
      {aperto && (
        <nav id="menu-tendina" aria-label="Menu" className="lg:hidden border-t border-white/10 bg-[#0a0a0a]">
          <ul className="max-w-7xl mx-auto px-6 py-3">
            {VOCI.map((v) => (
              <li key={v.href} className="border-b border-white/5 last:border-b-0">
                <a href={v.href} onClick={() => setAperto(false)} aria-current={v.pagina === pagina ? 'page' : undefined}
                  className={`flex items-center justify-between py-4 text-lg font-display font-bold ${v.pagina === pagina ? 'text-[#D4AF37]' : 'text-white'}`}>
                  {v.testo}<span className="text-[#D4AF37]" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Menu;
