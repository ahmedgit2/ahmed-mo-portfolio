import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { inject } from '@vercel/analytics';
import { i18nReady } from './i18n';
import App from './App';
import ErrorBoundary from './sharedComponents/ErrorBoundary';

inject();

// After a deploy, a tab opened on the previous build still asks for that
// build's page/demo chunks, which no longer exist — the lazy import fails and
// the page goes blank. Reload once to pick up the new build. The timestamp
// guard stops a reload loop if a chunk is genuinely broken; then the error
// reaches ErrorBoundary, which shows a manual reload button instead.
const RELOAD_KEY = 'chunk-reload-at';
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
  if (Date.now() - last < 10_000) return;
  sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

import './styles/base.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/cards.css';
import './styles/demos.css';
import './styles/experience.css';
import './styles/contact.css';
import './styles/gallery.css';
import './styles/home.css';
import './styles/case.css';

// Wait for the visitor's language chunk (instant for English) so the first
// paint is already in the right language and direction — no English flash.
i18nReady.finally(() => ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>,
));
