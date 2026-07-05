import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';
import { QualityProvider } from '@/hooks/useQuality';

// Own scroll position ourselves — stop the browser from restoring the previous
// position on refresh (which, with async 3D/lazy content, jumps mid-page).
if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Note: StrictMode is intentionally omitted. Its dev-only double-mounting
// causes multiple WebGL contexts to be created and disposed across the many
// canvases here, which can transiently exceed the browser context limit.
createRoot(document.getElementById('root')!).render(
  <QualityProvider>
    <App />
  </QualityProvider>,
);
