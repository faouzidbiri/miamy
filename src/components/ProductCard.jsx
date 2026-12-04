import Icon from './Icon';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product, index = 0, reveal = true }) {
  const { addItem } = useCart();
  const needsChoice = Boolean(product.options?.length);
  const href = `#/produit/${product.id}`;

  const quickAdd = (e) => {
    e.preventDefault();
    if (needsChoice) {
      window.location.hash = `/produit/${product.id}`;
      return;
    }
    addItem(product.id, 1);
  };

  return (
    <article className="card" data-reveal={reveal || undefined} style={{ '--delay': `${Math.min(index, 8) * 50}ms` }}>
      <a href={href} className="card__media" aria-label={`Voir ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.unit && <span className="card__badge">à la {product.unit}</span>}
      </a>
      <div className="card__body">
        {product.group && <span className="eyebrow">{product.group}{product.groupSubtitle ? ` · ${product.groupSubtitle}` : ''}</span>}
        <h3 className="card__title"><a href={href}>{product.name}</a></h3>
        {product.subtitle && <p className="script card__subtitle">{product.subtitle}</p>}
        {product.includes ? (
          <ul className="card__includes">
            {product.includes.map((i) => <li key={i}>{i}</li>)}
          </ul>
        ) : (
          <p className="card__desc">{product.description}</p>
        )}
        <div className="card__footer">
          <span className="price">{formatPrice(product.price)}{product.unit && <small> / {product.unit}</small>}</span>
          <button type="button" className="add-btn" onClick={quickAdd} aria-label={needsChoice ? `Choisir les options de ${product.name}` : `Ajouter ${product.name} au panier`}>
            <Icon name={needsChoice ? 'arrowRight' : 'plus'} size={18} strokeWidth={2} />
            <span>{needsChoice ? 'Choisir' : 'Ajouter'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
