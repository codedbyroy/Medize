import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Platform from './platform/Platform';

const root = document.getElementById('root');
if (!root) throw new Error('Root container #root not found');

createRoot(root).render(
  <StrictMode>
    <Platform />
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  void navigator.serviceWorker.register('/medize-sw.js').catch(() => {
    // Installable app support is optional; the public finder still runs.
  });
}
