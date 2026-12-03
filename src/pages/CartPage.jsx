import { useState } from 'react';
import Icon from '../components/Icon';
import CartLine from '../components/CartLine';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { buildOrderLink } from '../utils/whatsapp';

export default function CartPage() {
  const { items, count, total, clear, note, setNote } = useCart();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="cart-page">
      <section className="page-hero page-hero--compact">
        <div className="page-hero__bg" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-cover.webp")` }} />
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Commande</span>
          <h1>Mon panier</h1>
        </div>
      </section>

      <div className="container section">
        {items.length === 0 ? (
          <div className="empty empty--page">
            <div className="empty__icon"><Icon name="bag" size={34} /></div>
            <h2>Votre panier est vide</h2>
            <p className="muted">Laissez-vous tenter par nos douceurs sucrées et salées.</p>
            <a href="#/menu" className="btn btn--primary btn--lg">Découvrir notre menu</a>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              <div className="cart-list__head">
                <h2>{count} article{count > 1 ? 's' : ''}</h2>
                {confirming ? (
                  <span className="confirm-clear">
                    Vider le panier ?
                    <button type="button" className="link-btn link-btn--danger" onClick={() => { clear(); setConfirming(false); }}>Oui, vider</button>
                    <button type="button" className="link-btn" onClick={() => setConfirming(false)}>Annuler</button>
                  </span>
                ) : (
                  <button type="button" className="link-btn" onClick={() => setConfirming(true)}>
                    <Icon name="trash" size={15} /> Vider le panier
                  </button>
                )}
              </div>
              <ul>{items.map((l) => <CartLine key={l.key} line={l} />)}</ul>
              <label className="note-field">
                <span><Icon name="note" size={16} /> Précisions pour votre commande (facultatif)</span>
                <textarea rows={3} placeholder="Ex. : sauce au choix, sandwich souhaité, adresse de livraison…" value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
              <a href="#/menu" className="back-link"><Icon name="arrowLeft" size={16} /> Continuer mes achats</a>
            </div>

            <aside className="summary">
              <h2>Récapitulatif</h2>
              <ul className="summary__items">
                {items.map((l) => (
                  <li key={l.key}>
                    <span>{l.qty} × {l.product.group ? `${l.product.group} · ` : ''}{l.product.name}</span>
                    <span>{formatPrice(l.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="summary-row"><span>Sous-total</span><span>{formatPrice(total)}</span></div>
              <div className="summary-row"><span>Livraison</span><span className="muted">À confirmer</span></div>
              <div className="summary-row summary-row--total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <a href={buildOrderLink(items, total, note)} target="_blank" rel="noreferrer" className="btn btn--whatsapp btn--block btn--lg">
                <Icon name="whatsapp" size={22} /> Commander sur WhatsApp
              </a>
              <p className="summary__hint"><Icon name="truck" size={16} /> Votre récapitulatif est envoyé à Miamy sur WhatsApp pour confirmer la commande et la livraison.</p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
