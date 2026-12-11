import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { Pagina } from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Ogni file HTML dice quale pagina mostrare (data-pagina sul body)
const pagina = (document.body.dataset.pagina as Pagina) || 'home';
const app = (
  <React.StrictMode>
    <App pagina={pagina} />
  </React.StrictMode>
);

// In produzione il testo è già nell'HTML (scritto in fase di build): React lo riprende senza ridisegnarlo
if (rootElement.firstElementChild) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
