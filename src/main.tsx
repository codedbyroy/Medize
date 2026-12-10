import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { HealthResponse } from '../shared/types';
import './styles.css';

function App(): JSX.Element {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((r) => r.json() as Promise<HealthResponse>)
      .then((data) => {
        if (!cancelled) setHealth(data);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'API unreachable');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="app">
      <h1>Medize — Swasthya Setu</h1>
      <p className="tagline">
        Government health schemes, empanelled hospitals, Jan Aushadhi Kendras, blood banks and
        emergency helplines — in one place, in English and हिंदी.
      </p>
      <p className="status" role="status">
        API:{' '}
        {error ? `offline (${error})` : health ? `${health.service} v${health.version} · ${health.db}` : 'connecting…'}
      </p>
    </main>
  );
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root container #root not found');
}
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
