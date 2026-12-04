import { useEffect, useState } from 'react';
import Icon from './Icon';
import { useCart } from '../context/CartContext';

const links = [
  { to: '#/', label: 'Accueil', page: 'home' },
  { to: '#/menu', label: 'Menu', page: 'menu' },
  { to: '#/a-propos', label: 'À propos', page: 'a-propos' },
  { to: '#/contact', label: 'Contact', page: 'contact' },
];

export default function Header({ page, productHero }) {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [page]);

  useEffect(() => {
    if (!count) return undefined;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [count]);

  const overHero = (page === 'home' || page === 'menu' || productHero) && !scrolled && !menuOpen;
  const active = page === 'produit' ? 'menu' : page;

  return (
    <header className={`header ${overHero ? 'header--transparent' : 'header--solid'}`}>
      <div className="container header__inner">
        <a href="#/" className="header__logo" aria-label="Miamy – Accueil">
         <img
  src={`${import.meta.env.BASE_URL}images/logo.webp`}
  alt="Miamy Sucré & Salé"
  width="132"
  height="72"
/>
        </a>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Navigation principale">
          {links.map((l) => (
            <a key={l.page} href={l.to} className={`nav__link ${active === l.page ? 'is-active' : ''}`}>
              {l.label}
            </a>
          ))}
          <a href="#/menu" className="btn btn--primary nav__cta">Commander</a>
        </nav>

        <div className="header__actions">
          <button type="button" className={`icon-btn cart-btn ${count > 0 ? 'cart-btn--filled' : ''} ${bump ? 'is-bumping' : ''}`} onClick={openCart} aria-label={`Ouvrir le panier (${count} article${count > 1 ? 's' : ''})`}>
            <Icon name="bag" size={22} />
            {count > 0 && <span className="cart-btn__badge">{count}</span>}
          </button>
          <button type="button" className="icon-btn burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu" aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
