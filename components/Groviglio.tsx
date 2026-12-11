import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Mail, User, Users, Sheet, Database, LayoutDashboard } from 'lucide-react';
import { riduciMovimento, useInVista } from './comuni';

// «Il groviglio che si ordina»: prima ogni cliente passa da telefono, WhatsApp e mail e tutto arriva a una persona;
// con il portale i clienti ordinano in un posto solo e gli ordini arrivano in una schermata che vede tutto il team.
// Non disegnare un collegamento automatico al gestionale: nel caso raccontato non c'è.

type Nodo = { id: string; nome: string; prima: [number, number, number]; dopo: [number, number, number]; icona?: React.ElementType; oro?: boolean; soloPrima?: boolean; soloDopo?: boolean };
const CLIENTI = [0, 1, 2, 3, 4].map((i) => `c${i}`);
const NODI: Nodo[] = [
  ...CLIENTI.map((id, i) => ({ id, nome: '', prima: [34, 40 + i * 80, 13] as [number, number, number], dopo: [34, 40 + i * 80, 13] as [number, number, number] })),
  { id: 'tel', nome: 'Telefono', prima: [170, 90, 24], dopo: [235, 200, 8], icona: Phone, soloPrima: true },
  { id: 'wa', nome: 'WhatsApp', prima: [170, 200, 24], dopo: [235, 200, 8], icona: MessageCircle, soloPrima: true },
  { id: 'mail', nome: 'Mail', prima: [170, 310, 24], dopo: [235, 200, 8], icona: Mail, soloPrima: true },
  { id: 'persona', nome: 'Una persona', prima: [300, 200, 30], dopo: [400, 250, 22], icona: User },
  { id: 'excel', nome: 'Excel', prima: [430, 110, 22], dopo: [410, 290, 8], icona: Sheet, soloPrima: true },
  { id: 'gest', nome: 'Gestionale', prima: [430, 300, 24], dopo: [400, 345, 20], icona: Database },
  { id: 'pannello', nome: 'Schermata del team', prima: [235, 200, 8], dopo: [400, 120, 26], icona: Users, soloDopo: true },
  { id: 'portale', nome: 'Portale', prima: [235, 200, 8], dopo: [235, 200, 34], icona: LayoutDashboard, oro: true, soloDopo: true },
];
const LINEE_PRIMA: [string, string][] = [
  ['c0', 'tel'], ['c0', 'wa'], ['c1', 'wa'], ['c1', 'mail'], ['c2', 'tel'], ['c2', 'mail'], ['c3', 'wa'], ['c3', 'tel'], ['c4', 'mail'], ['c4', 'wa'],
  ['tel', 'persona'], ['wa', 'persona'], ['mail', 'persona'], ['persona', 'excel'], ['persona', 'gest'], ['excel', 'gest'],
];
const LINEE_DOPO: [string, string][] = [...CLIENTI.map((c) => [c, 'portale'] as [string, string]), ['portale', 'pannello']];

const pos = (id: string, dopo: boolean) => {
  const n = NODI.find((x) => x.id === id)!;
  return dopo ? n.dopo : n.prima;
};

const Groviglio: React.FC = () => {
  const [dopo, setDopo] = useState(false);
  const [toccato, setToccato] = useState(false);
  const [ref, visto] = useInVista<HTMLDivElement>(0.5);

  // È un disegno, non un testo da leggere: quando compare passa da solo a «con il portale», una volta
  useEffect(() => {
    if (!visto || toccato || riduciMovimento()) return;
    const id = setTimeout(() => setDopo(true), 1800);
    return () => clearTimeout(id);
  }, [visto, toccato]);

  const scegli = (v: boolean) => { setToccato(true); setDopo(v); };

  return (
    <div ref={ref} className="text-center">
      <div className="inline-flex p-1 rounded-lg border border-white/15 mb-4" role="tablist" aria-label="Prima o con il portale">
        <button role="tab" aria-selected={!dopo} onClick={() => scegli(false)} className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${!dopo ? 'bg-white text-black' : 'text-gray-300'}`}>Prima</button>
        <button role="tab" aria-selected={dopo} onClick={() => scegli(true)} className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${dopo ? 'bg-[#D4AF37] text-black' : 'text-gray-300'}`}>Con il portale</button>
      </div>

      <svg viewBox="0 0 480 400" className="groviglio w-full max-w-xl mx-auto" role="img" aria-label={dopo ? 'Con il portale: i clienti ordinano in un posto solo, gli ordini arrivano in una schermata che vede tutto il team, alla persona arrivano gli avvisi e il gestionale resta quello di prima' : 'Prima: i clienti passano da telefono, WhatsApp e mail, e tutto arriva a una persona che usa Excel e il gestionale'}>
        {/* linee di prima: il groviglio */}
        <g style={{ opacity: dopo ? 0 : 1, transition: 'opacity 0.6s' }}>
          {LINEE_PRIMA.map(([a, b]) => {
            const [x1, y1] = pos(a, false), [x2, y2] = pos(b, false);
            return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5c5c5c" strokeWidth={1.6} className="flusso" />;
          })}
        </g>
        {/* linee con il portale: ordinate */}
        <g style={{ opacity: dopo ? 1 : 0, transition: 'opacity 0.6s 0.3s' }}>
          {LINEE_DOPO.map(([a, b]) => {
            const [x1, y1] = pos(a, true), [x2, y2] = pos(b, true);
            return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth={2} className="flusso" />;
          })}
          {(() => { const [x1, y1] = pos('pannello', true), [x2, y2] = pos('persona', true); return (
            <g>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8a8a8a" strokeWidth={1.4} strokeDasharray="3 5" />
              <text x={x1 + 10} y={(y1 + y2) / 2 + 4} fontSize={14} fill="#9a9a9a">avvisi</text>
              {(() => { const [gx, gy] = pos('gest', true); return <line x1={x2} y1={y2 + 22} x2={gx} y2={gy - 20} stroke="#8a8a8a" strokeWidth={1.4} strokeDasharray="3 5" />; })()}
            </g>
          ); })()}
        </g>

        {/* nodi */}
        {NODI.map((n) => {
          const [x, y, r] = dopo ? n.dopo : n.prima;
          const visibile = dopo ? !n.soloPrima : !n.soloDopo;
          const Icona = n.icona;
          return (
            <g key={n.id} style={{ transform: `translate(${x}px, ${y}px)`, opacity: visibile ? 1 : 0, transition: 'transform 0.9s ease, opacity 0.6s ease' }}>
              <circle r={r} fill={n.oro ? '#D4AF37' : '#161616'} stroke={n.oro ? '#D4AF37' : '#4a4a4a'} strokeWidth={1.5} style={{ transition: 'r 0.9s ease' }} />
              {Icona && r > 12 && <Icona x={-r * 0.45} y={-r * 0.45} width={r * 0.9} height={r * 0.9} color={n.oro ? '#0a0a0a' : '#c9c9c9'} strokeWidth={2} />}
              {n.nome && <text y={r + 18} textAnchor="middle" fontSize={15} fill={n.oro ? '#D4AF37' : '#bdbdbd'} fontWeight={n.oro ? 700 : 500}>{n.nome}</text>}
            </g>
          );
        })}
        <text x={34} y={392} textAnchor="middle" fontSize={15} fill="#bdbdbd">Clienti</text>
      </svg>
    </div>
  );
};

export default Groviglio;
