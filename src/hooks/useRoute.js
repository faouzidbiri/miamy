import { useEffect, useState } from 'react';

// Routeur minimal basé sur le hash (#/menu, #/produit/brownie…),
// compatible avec n'importe quel hébergement statique.
const parse = () => {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = hash.split('?');
  const parts = path.split('/').filter(Boolean);
  return { path, parts, page: parts[0] || 'home', param: parts[1] ? decodeURIComponent(parts[1]) : null, query: new URLSearchParams(query) };
};

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const navigate = (to) => {
  window.location.hash = to;
};
