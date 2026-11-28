import { useEffect } from 'react';
import Icon from './Icon';
import CartLine from './CartLine';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function CartDrawer() {
  const { items, count, total, isOpen, closeCart } = useCart();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  return (
    <div className={`drawer ${isOpen ? 'drawer--open' : ''}`} aria-hidden={!isOpen}>
      <div className="drawer__backdrop" onClick={closeCart} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Votre panier">
        <div className="drawer__head">
          <div>
            <h2>Votre panier</h2>
            <span className="muted">{count} article{count > 1 ? 's' : ''}</span>
          </div>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Fermer le panier"><Icon name="x" size={22} /></button>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <div className="empty__icon"><Icon name="bag" size={34} /></div>
            <p>Votre panier est vide.</p>
            <a href="#/menu" className="btn btn--primary" onClick={closeCart}>Découvrir le menu</a>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              {items.map((l) => <CartLine key={l.key} line={l} compact />)}
            </ul>
            <div className="drawer__foot">
              <div className="summary-row summary-row--total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <a href="#/panier" className="btn btn--primary btn--block" onClick={closeCart}>
                Voir le récapitulatif <Icon name="arrowRight" size={18} />
              </a>
              <button type="button" className="btn btn--ghost btn--block" onClick={closeCart}>Continuer mes achats</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
