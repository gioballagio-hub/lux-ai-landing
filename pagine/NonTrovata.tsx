import React from 'react';

// Pagina per gli indirizzi che non esistono (Vercel la usa al posto della sua pagina d'errore)
const NonTrovata: React.FC = () => (
  <section className="pt-44 pb-32 px-6">
    <div className="max-w-2xl mx-auto text-center">
      <p className="font-display font-extrabold text-7xl text-[#D4AF37] mb-6">404</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl mb-6">Questa pagina non c'è.</h1>
      <p className="testo text-lg mb-10">Forse l'indirizzo è sbagliato, o la pagina è stata spostata.</p>
      <a href="/" className="inline-flex items-center justify-center px-7 py-4 gold-gradient text-black rounded-xl font-bold transition-colors">
        Torna alla pagina principale
      </a>
    </div>
  </section>
);

export default NonTrovata;
