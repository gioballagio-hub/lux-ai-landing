import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { Pagina } from './App';

// Usato solo in fase di build: scrive il testo delle pagine dentro l'HTML, così Google lo legge senza JavaScript
export function render(pagina: Pagina) {
  return renderToString(<React.StrictMode><App pagina={pagina} /></React.StrictMode>);
}
