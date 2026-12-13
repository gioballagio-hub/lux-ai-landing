import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CALENDAR_URL } from '../components/comuni';

// Indirizzi con «/» davanti: funzionano anche dalla pagina del caso
const VOCI = [
  { href: '/#caso', testo: 'Il caso' },
  { href: '/#come-lavoro', testo: 'Come lavoriamo' },
  { href: '/#chi-sono', testo: 'Chi c\'è dietro' },
  { href: '/#servizi', testo: 'Cosa facciamo' },
];

// Nella pagina del caso il menu ha il tasto per tornare al sito, sempre visibile, e il bordo d'oro
const Menu: React.FC<{ caso?: boolean }> = ({ caso = false }) => (
  <header className={`fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b ${caso ? 'border-[#D4AF37]/50' : 'border-white/5'}`}>
    <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
      <a href="/" aria-label="AIXUM, pagina principale">
        <img src="/logo-aixum.png" alt="AIXUM - Italian AI Solutions" className="h-10 md:h-11 w-auto" />
      </a>
      <nav className={`hidden ${caso ? 'lg:flex' : 'md:flex'} items-center gap-8 text-sm font-medium text-gray-300`}>
        {VOCI.map((v) => (
          <a key={v.href} href={v.href} className="hover:text-[#D4AF37] transition-colors">{v.testo}</a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        {caso && (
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
          Prenota 15 minuti
        </a>
      </div>
    </div>
  </header>
);

export default Menu;
