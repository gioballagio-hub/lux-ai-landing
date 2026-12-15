import React from 'react';
import { EMAIL } from '../components/comuni';

const Piede: React.FC<{ onCookiePrefsClick: () => void }> = ({ onCookiePrefsClick }) => (
  <footer className="py-12 px-6 border-t border-white/5 bg-[#0a0a0a]">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <img src="/logo-aixum.png" alt="AIXUM - Italian AI Solutions" className="h-12 w-auto" />
      <p className="text-sm text-gray-400 text-center md:text-left order-3 md:order-2 leading-relaxed">
        AIXUM è un marchio di GIBA Solutions di Giovanni Ballardin, Selvazzano Dentro (PD), P.IVA IT05606970282<br />
        <a href={`mailto:${EMAIL}`} className="hover:text-[#D4AF37]">{EMAIL}</a>{', '}<span suppressHydrationWarning>© {new Date().getFullYear()}</span> AIXUM
      </p>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400 order-2 md:order-3">
        <a href="/in-breve/" className="hover:text-[#D4AF37]">AIXUM in breve</a>
        <a href="/privacy/" className="hover:text-[#D4AF37]">Privacy Policy</a>
        <button onClick={onCookiePrefsClick} className="hover:text-[#D4AF37] cursor-pointer">Preferenze Cookie</button>
      </div>
    </div>
  </footer>
);

export default Piede;
