import React from 'react';
import { Check, ShoppingCart, Warehouse, Truck, Layers } from 'lucide-react';
import { InFila, useFila } from './comuni';

// Il programma del caso è partito dalla vendita e si sta allargando
const TAPPE = [
  { icona: ShoppingCart, nome: 'Vendita', stato: 'fatto', fatto: true, nota: 'Ordini, preventivi, clienti' },
  { icona: Warehouse, nome: 'Magazzino', stato: 'fatto', fatto: true, nota: 'Giacenze dal gestionale, spedizioni in più parti' },
  { icona: Truck, nome: 'Logistica', stato: 'in corso', fatto: false, nota: 'Dall\'arrivo della merce alla consegna' },
  { icona: Layers, nome: 'Le altre aree', stato: 'poi', fatto: false, dopo: true, nota: 'Un processo alla volta' },
];

const Tappe: React.FC = () => {
  // le tappe compaiono una alla volta, ognuna con un'onda d'oro intorno al cerchio
  const prenota = useFila(600);
  return (
  <div className="relative max-w-4xl mx-auto">
    {/* linea che unisce le tappe (sul computer) */}
    <span className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#D4AF37] via-[#D4AF37] to-white/10" aria-hidden="true" />
    <ol className="relative grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4">
      {TAPPE.map((t) => (
        <InFila key={t.nome} as="li" prenota={prenota} className="relative text-center">
          <span className={`onda mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${t.fatto ? 'bg-[#D4AF37]' : t.dopo ? 'border border-dashed border-white/30 bg-[var(--fondo-2)]' : 'border-2 border-[#D4AF37]/70 bg-[var(--fondo-2)]'}`}>
            <t.icona size={26} className={t.fatto ? 'text-black' : t.dopo ? 'text-gray-400' : 'text-[#D4AF37]'} />
            {t.fatto && (
              <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white text-black flex items-center justify-center"><Check size={14} strokeWidth={3} /></span>
            )}
          </span>
          <p className="font-display font-bold text-lg">{t.nome}</p>
          <p className={`text-sm ${t.fatto ? 'text-[#D4AF37]' : 'text-gray-400'}`}>{t.stato}</p>
          <p className="text-sm text-gray-400 mt-2 max-w-[11rem] mx-auto">{t.nota}</p>
        </InFila>
      ))}
    </ol>
  </div>
  );
};

export default Tappe;
