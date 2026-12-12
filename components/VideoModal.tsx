import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

// La presentazione con la voce si apre in grande; parte solo quando la apre chi visita
const VideoModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const chiudi = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const suChiudi = useRef(onClose);
  suChiudi.current = onClose;
  // Su iPhone un video con l'audio parte solo se lo si chiede durante il tocco: lo si chiede subito, appena il
  // riquadro compare. Se il browser lo blocca comunque, resta il pulsante play del video.
  useLayoutEffect(() => {
    video.current?.play()?.catch(() => {});
  }, []);
  useEffect(() => {
    const prima = document.activeElement as HTMLElement | null;
    chiudi.current?.focus();
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') suChiudi.current(); };
    window.addEventListener('keydown', tasto);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', tasto);
      document.body.style.overflow = '';
      prima?.focus(); // alla chiusura si torna al pulsante da cui si era partiti
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10" role="dialog" aria-modal="true" aria-label="Presentazione di AIXUM">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative w-full max-w-5xl">
        <button ref={chiudi} onClick={onClose} className="absolute -top-12 right-0 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors" aria-label="Chiudi il video">
          <X size={24} className="text-gray-300" />
        </button>
        <video
          ref={video}
          className="w-full rounded-2xl gold-border bg-black"
          src="/video/aixum-presentazione-sito.mp4"
          poster="/video/copertina.jpg"
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
        <p className="mt-3 text-sm text-gray-500 text-right">Voce generata con AI</p>
      </div>
    </div>
  );
};

export default VideoModal;
