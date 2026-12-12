import React, { useEffect, useState } from 'react';
import { useInVista } from './comuni';

// «Dal caos all'ordine» (idea di Giovanni dell'11/12): una rete di informazioni aggrovigliata, dove il processo è
// mescolato a Excel, post-it e messaggi, diventa una sequenza ordinata di passaggi numerati.
// Esempio generico a scopo illustrativo.

const PASSI = ['Cliente', 'Listino', 'Disponibilità', 'Conferma', 'Ordine', 'Preparazione', 'Spedizione', 'Fattura'];
const RUMORE = ['Excel', 'Post-it', 'WhatsApp', 'Mail', 'Telefono', 'Lo sa solo lui'];

// posizioni nel caos, da 0 a 1 (prima i passi, poi il rumore)
const CAOS: [number, number][] = [
  [0.08, 0.32], [0.55, 0.14], [0.3, 0.72], [0.8, 0.56], [0.2, 0.12], [0.64, 0.86], [0.43, 0.42], [0.9, 0.2],
  [0.36, 0.1], [0.12, 0.8], [0.72, 0.34], [0.5, 0.64], [0.24, 0.47], [0.86, 0.84],
];
// fili che si incrociano (indici: 0-7 passi, 8-13 rumore)
const FILI_CAOS: [number, number][] = [
  [0, 12], [0, 11], [0, 10], [1, 8], [1, 12], [1, 13], [2, 9], [2, 6], [2, 11], [3, 10], [3, 13], [3, 5],
  [4, 8], [4, 12], [4, 6], [5, 9], [5, 11], [6, 10], [6, 13], [7, 8], [7, 10], [7, 3], [1, 6], [2, 12], [9, 12], [0, 4],
];

// Con il programma i pallini, già in fila, si accendono uno al secondo; la freccia verso il successivo si disegna
// appena prima che si accenda (secondi dal passaggio all'ordine)
const accende = (i: number) => 1.2 + i;

type Disposizione = { vb: string; caos: (i: number) => [number, number]; ordine: (i: number) => [number, number]; verticale: boolean };

const ORIZZONTALE: Disposizione = {
  vb: '0 0 1000 400', verticale: false,
  caos: (i) => [40 + CAOS[i][0] * 920, 30 + CAOS[i][1] * 330],
  ordine: (i) => [70 + i * 123, 190],
};
const VERTICALE: Disposizione = {
  vb: '0 0 360 640', verticale: true,
  caos: (i) => [40 + Math.min(0.85, Math.max(0.1, CAOS[i][0])) * 260, 40 + CAOS[i][1] * 560],
  ordine: (i) => [70, 50 + i * 76],
};

const CaosOrdine: React.FC = () => {
  const [ordine, setOrdine] = useState(false);
  const [toccato, setToccato] = useState(false);
  const [d, setD] = useState<Disposizione>(ORIZZONTALE);
  const [ref, visto] = useInVista<HTMLDivElement>(0.45);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const aggiorna = () => setD(mq.matches ? ORIZZONTALE : VERTICALE);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);

  // Quando compare passa da sola all'ordine, una volta; l'interruttore la fa rivedere
  useEffect(() => {
    if (!visto || toccato) return;
    const id = setTimeout(() => setOrdine(true), 2200);
    return () => clearTimeout(id);
  }, [visto, toccato]);

  const scegli = (v: boolean) => { setToccato(true); setOrdine(v); };
  const pos = (i: number): [number, number] => (ordine && i < PASSI.length ? d.ordine(i) : d.caos(i));

  return (
    <div ref={ref} className="max-w-5xl mx-auto">
      <div className="flex justify-center mb-5">
        <div className="inline-flex p-1 rounded-lg border border-white/15" role="tablist" aria-label="Prima o con il programma">
          <button role="tab" aria-selected={!ordine} onClick={() => scegli(false)} className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${!ordine ? 'bg-white text-black' : 'text-gray-300'}`}>Prima</button>
          <button role="tab" aria-selected={ordine} onClick={() => scegli(true)} className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${ordine ? 'bg-[#D4AF37] text-black' : 'text-gray-300'}`}>Con il programma</button>
        </div>
      </div>

      <div className={`rounded-2xl border transition-colors duration-700 ${ordine ? 'border-[#D4AF37]/40 bg-[#101010]' : 'border-white/10 bg-[#121212]'}`}>
        <svg
          viewBox={d.vb}
          className="caos w-full block"
          role="img"
          aria-label={ordine
            ? `Con il programma: i passaggi in fila, ${PASSI.join(', ')}; Excel, post-it e messaggi non servono più.`
            : 'Prima: una rete di informazioni aggrovigliata, con il processo mescolato a Excel, post-it, WhatsApp, mail, telefono e cose che sa solo una persona.'}
        >
          <defs>
            <marker id="punta-caos" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#D4AF37" />
            </marker>
          </defs>

          {/* i fili del caos */}
          <g style={{ opacity: ordine ? 0 : 1, transition: 'opacity 0.7s' }}>
            {FILI_CAOS.map(([a, b]) => {
              const [x1, y1] = d.caos(a), [x2, y2] = d.caos(b);
              return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a5a5a" strokeWidth={1.4} className="flusso" />;
            })}
          </g>

          {/* la sequenza: le frecce si disegnano una dopo l'altra */}
          {PASSI.slice(1).map((_, k) => {
            const [x1, y1] = d.ordine(k), [x2, y2] = d.ordine(k + 1);
            const r = 18;
            const a = d.verticale ? [x1, y1 + r, x2, y2 - r - 4] : [x1 + r, y1, x2 - r - 4, y2];
            return (
              <line
                key={k}
                x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]}
                stroke="#D4AF37" strokeWidth={2.5} markerEnd="url(#punta-caos)"
                pathLength={1} strokeDasharray={1}
                style={{ strokeDashoffset: ordine ? 0 : 1, opacity: ordine ? 1 : 0, transition: `stroke-dashoffset 0.5s ease ${accende(k) + 0.45}s, opacity 0.2s ease ${ordine ? accende(k) + 0.45 : 0}s` }}
              />
            );
          })}

          {/* i punti */}
          {[...PASSI, ...RUMORE].map((nome, i) => {
            const passo = i < PASSI.length;
            const [x, y] = pos(i);
            const visibile = passo || !ordine;
            const etichettaSotto = !(ordine && d.verticale);
            const inFila = ordine && passo;
            // ritardo dell'accensione di questo pallino (le classi «accendi…» sono in index.css)
            const ritardo = { animationDelay: `${accende(i)}s` };
            return (
              <g key={nome} style={{ transform: `translate(${x}px, ${y}px)`, opacity: visibile ? 1 : 0, transition: `transform 1s ease ${passo ? i * 0.05 : 0}s, opacity 0.6s ease` }}>
                {inFila && (
                  <>
                    <circle r={23} fill="none" stroke="#D4AF37" strokeOpacity={0.35} strokeWidth={1} className="accendi-anello" style={ritardo} />
                    <circle r={18} fill="none" stroke="#D4AF37" strokeWidth={2} className="accendi-onda" style={ritardo} />
                  </>
                )}
                <circle
                  r={inFila ? 18 : passo ? 10 : 8}
                  fill={inFila ? '#D4AF37' : passo ? '#2a2a2a' : '#1a1a1a'}
                  stroke={inFila ? '#D4AF37' : passo ? '#8a8a8a' : '#4a4a4a'}
                  strokeWidth={1.5}
                  strokeDasharray={!passo ? '3 3' : undefined}
                  className={inFila ? 'accendi-cerchio' : undefined}
                  style={{ transition: 'r 0.8s ease, fill 0.8s ease, stroke 0.8s ease', ...(inFila ? ritardo : {}) }}
                />
                {inFila && (
                  <text y={5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#0a0a0a" className="accendi-numero" style={ritardo}>{i + 1}</text>
                )}
                <text
                  x={etichettaSotto ? 0 : 34}
                  y={etichettaSotto ? (inFila ? 44 : 26) : 5}
                  textAnchor={etichettaSotto ? 'middle' : 'start'}
                  fontSize={d.verticale ? 15 : 14}
                  fontWeight={inFila ? 700 : 500}
                  fill={inFila ? '#ffffff' : passo ? '#bdbdbd' : '#8a8a8a'}
                  className={inFila ? 'accendi-etichetta' : undefined}
                  style={inFila ? ritardo : undefined}
                >
                  {nome}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-5 text-center text-white text-lg min-h-[3.5rem]" aria-live="polite">
        {ordine
          ? 'Le regole sono scritte e i passaggi sono in fila. A ricordare ci pensa il programma: si lavora meglio, e con più calma.'
          : 'Le informazioni sono sparse tra persone, file e messaggi, e ognuno le collega a modo suo.'}
      </p>
    </div>
  );
};

export default CaosOrdine;
