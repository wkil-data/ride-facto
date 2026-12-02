import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root')!;

// Les pages sont pré-rendues au build (scripts/prerender.mjs) : on hydrate le HTML existant.
const prerenderedPath = container.dataset.path;
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

if (container.hasChildNodes() && prerenderedPath === currentPath) {
  hydrateRoot(container, <App />);
} else {
  container.textContent = '';
  createRoot(container).render(<App />);
}
