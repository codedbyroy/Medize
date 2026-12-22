import { useEffect, useState } from 'react';

export function navigate(to: string, replace = false) {
  history[replace ? 'replaceState' : 'pushState'](null, '', to);
  window.dispatchEvent(new Event('medize:navigate'));
}

export function useLocationSnapshot() {
  const [snapshot, setSnapshot] = useState(() => ({ pathname: location.pathname, search: location.search, hash: location.hash }));
  useEffect(() => {
    const update = () => setSnapshot({ pathname: location.pathname, search: location.search, hash: location.hash });
    window.addEventListener('popstate', update);
    window.addEventListener('medize:navigate', update);
    return () => { window.removeEventListener('popstate', update); window.removeEventListener('medize:navigate', update); };
  }, []);
  useEffect(() => {
    if (snapshot.hash) document.getElementById(decodeURIComponent(snapshot.hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [snapshot.pathname, snapshot.hash]);
  return snapshot;
}
