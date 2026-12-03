import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/menu';
import { useReveal } from '../hooks/useReveal';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function MenuPage({ query }) {
  const initialCat = categories.some((c) => c.id === query.get('cat')) ? query.get('cat') : 'all';
  const [active, setActive] = useState(initialCat);
  const [search, setSearch] = useState('');

  useEffect(() => setActive(initialCat), [initialCat]);

  const selectCategory = (id) => {
    setActive(id);
    const hash = id === 'all' ? '#/menu' : `#/menu?cat=${id}`;
    window.history.replaceState(null, '', hash);
  };

  const filtered = useMemo(() => {
    const q = normalize(search.trim());
    return products.filter((p) => {
      if (active !== 'all' && p.category !== active) return false;
      if (!q) return true;
      const hay = normalize([p.name, p.group, p.groupSubtitle, p.description, p.subtitle, ...(p.tags || []), ...(p.includes || [])].filter(Boolean).join(' '));
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [active, search]);

  const sections = categories
    .map((c) => ({ ...c, items: filtered.filter((p) => p.category === c.id) }))
    .filter((c) => c.items.length);

  useReveal([active, search]);

  return (
    <div className="menu-page">
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-cover.webp")` }} />
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Notre carte</span>
          <h1>Le Menu Miamy</h1>
          <p className="script">Le goût des bonnes choses</p>
        </div>
      </section>

      <div className="menu-toolbar">
        <div className="container menu-toolbar__inner">
          <label className="search">
            <Icon name="search" size={19} />
            <input type="search" placeholder="Rechercher un plat, une boisson…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Rechercher dans le menu" />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Effacer la recherche"><Icon name="x" size={16} /></button>}
          </label>
          <div className="chips" role="tablist" aria-label="Catégories">
            <button type="button" role="tab" aria-selected={active === 'all'} className={`chip ${active === 'all' ? 'is-active' : ''}`} onClick={() => selectCategory('all')}>
              <Icon name="sparkle" size={16} /> Tout <span className="chip__count">{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={active === c.id} className={`chip ${active === c.id ? 'is-active' : ''}`} onClick={() => selectCategory(c.id)}>
                <Icon name={c.icon} size={16} /> {c.short} <span className="chip__count">{products.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container menu-results">
        <p className="muted results-count" aria-live="polite">
          {filtered.length} résultat{filtered.length > 1 ? 's' : ''}{search && <> pour « {search} »</>}
        </p>

        {sections.length === 0 && (
          <div className="empty empty--page">
            <div className="empty__icon"><Icon name="search" size={30} /></div>
            <p>Aucun produit ne correspond à votre recherche.</p>
            <button type="button" className="btn btn--primary" onClick={() => { setSearch(''); selectCategory('all'); }}>Réinitialiser les filtres</button>
          </div>
        )}

        {sections.map((c) => (
          <section key={c.id} className="menu-section" id={`cat-${c.id}`}>
            <header className="menu-section__head">
              <span className="menu-section__icon"><Icon name={c.icon} size={22} /></span>
              <div>
                <h2>{c.name}</h2>
                <p className="script">{c.subtitle}</p>
              </div>
            </header>
            <div className="product-grid">
              {c.items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
