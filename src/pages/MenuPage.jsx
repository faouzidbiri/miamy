import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/menu';
import { useReveal } from '../hooks/useReveal';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function MenuPage({ query }) {
  const initialCat = categories.some((c) => c.id === query.get('cat')) ? query.get('cat') : 'all';
  const [active, setActive] = useState(initialCat);
  const toolbarRef = useRef(null);
  const resultsRef = useRef(null);
  const [visibleCategory, setVisibleCategory] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => setActive(initialCat), [initialCat]);

  const selectCategory = (id) => {
    setActive(id);
    const hash = id === 'all' ? '#/menu' : `#/menu?cat=${id}`;
    window.history.replaceState(null, '', hash);
    if (id !== 'all') {
      requestAnimationFrame(() => {
        const toolbar = toolbarRef.current;
        const results = resultsRef.current;
        if (!toolbar || !results) return;
        const headerHeight = parseFloat(getComputedStyle(toolbar).top) || 0;
        const offset = headerHeight + toolbar.offsetHeight;
        window.scrollTo({ top: window.scrollY + results.getBoundingClientRect().top - offset, behavior: 'instant' });
      });
    }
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

  useEffect(() => {
    if (active !== 'all') return;
    const groups = resultsRef.current.querySelectorAll('[data-category]');
    const updateCategory = () => {
      const boundary = toolbarRef.current.getBoundingClientRect().bottom + 1;
      let current = 'all';
      for (const section of groups) {
        if (section.getBoundingClientRect().top > boundary) break;
        current = section.dataset.category;
      }
      setVisibleCategory(current);
    };
    updateCategory();
    window.addEventListener('scroll', updateCategory, { passive: true });
    window.addEventListener('resize', updateCategory);
    return () => {
      window.removeEventListener('scroll', updateCategory);
      window.removeEventListener('resize', updateCategory);
    };
  }, [active, search]);

  const highlighted = active === 'all' ? visibleCategory : active;
  useEffect(() => {
    const chip = toolbarRef.current.querySelector('.chip.is-active');
    if (!chip) return;
    const strip = chip.parentElement;
    const bounds = strip.getBoundingClientRect();
    const item = chip.getBoundingClientRect();
    if (item.left < bounds.left) strip.scrollLeft += item.left - bounds.left;
    else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right;
  }, [highlighted]);

  useReveal([active, search]);

  return (
    <div className="menu-page">
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/menu-sucre-sale.jpg")` }} />
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Notre carte</span>
          <h1>Le Menu Miamy</h1>
          <p className="script">Le goût des bonnes choses</p>
        </div>
      </section>

      <div className="menu-toolbar" ref={toolbarRef}>
        <div className="container menu-toolbar__inner">
          <label className="search">
            <Icon name="search" size={19} />
            <input type="search" placeholder="Rechercher un plat, une boisson…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Rechercher dans le menu" />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Effacer la recherche"><Icon name="x" size={16} /></button>}
          </label>
          <div className="chips" role="tablist" aria-label="Catégories">
            <button type="button" role="tab" aria-selected={highlighted === 'all'} className={`chip ${highlighted === 'all' ? 'is-active' : ''}`} onClick={() => selectCategory('all')}>
              <Icon name="sparkle" size={16} /> Tout <span className="chip__count">{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={highlighted === c.id} className={`chip ${highlighted === c.id ? 'is-active' : ''}`} onClick={() => selectCategory(c.id)}>
                <Icon name={c.icon} size={16} /> {c.short} <span className="chip__count">{products.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container menu-results" ref={resultsRef}>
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
          <section key={c.id} className="menu-section" data-category={c.id} id={`cat-${c.id}`}>
            <header className="menu-section__head">
              <span className="menu-section__icon"><Icon name={c.icon} size={22} /></span>
              <div>
                <h2>{c.name}</h2>
                <p className="script">{c.subtitle}</p>
              </div>
            </header>
            <div className="product-grid">
              {c.items.map((p, i) => <ProductCard key={p.id} product={p} index={i} reveal={active === 'all'} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
