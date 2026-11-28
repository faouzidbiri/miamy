export const formatPrice = (value) => `${Number(value).toLocaleString('fr-FR')} DH`;

/** Clé unique d'une ligne de panier : produit + options choisies. */
export const lineKey = (productId, options = {}) =>
  `${productId}${Object.keys(options).length ? '|' + Object.entries(options).map(([k, v]) => `${k}:${v}`).join(';') : ''}`;

export const optionsLabel = (options = {}) => Object.entries(options).map(([k, v]) => `${k} : ${v}`).join(' · ');

/** Lecture/écriture localStorage protégées (navigation privée, stockage bloqué…). */
export const storage = {
  get(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* stockage indisponible : le panier reste en mémoire */
    }
  },
};
