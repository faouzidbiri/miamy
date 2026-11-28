import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import { getCategory, getProduct, products } from '../data/menu';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { useReveal } from '../hooks/useReveal';

const defaultOptions = (p) => Object.fromEntries((p?.options || []).map((o) => [o.label, o.choices[0]]));

export default function ProductPage({ id }) {
  const product = getProduct(id);
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState(() => defaultOptions(product));
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQty(1);
    setOptions(defaultOptions(product));
    setAdded(false);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useReveal([id]);

  if (!product) {
    return (
      <div className="container section empty empty--page">
        <h1>Produit introuvable</h1>
        <a href="#/menu" className="btn btn--primary">Retour au menu</a>
      </div>
    );
  }

  const category = getCategory(product.category);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .sort((a, b) => (a.group === product.group ? -1 : 0) - (b.group === product.group ? -1 : 0))
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product.id, qty, options);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <a href="#/">Accueil</a><span>/</span>
          <a href="#/menu">Menu</a><span>/</span>
          <a href={`#/menu?cat=${category.id}`}>{category.name}</a><span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail">
          <div className="product-detail__media" data-reveal>
            <img src={product.image} alt={product.name} />
            {product.unit && <span className="card__badge card__badge--lg">Prix à la {product.unit}</span>}
          </div>

          <div className="product-detail__info" data-reveal style={{ '--delay': '100ms' }}>
            <span className="kicker">{product.group ? `${product.group} · ${product.groupSubtitle || category.name}` : category.name}</span>
            <h1>{product.name}</h1>
            {product.subtitle && <p className="script product-detail__subtitle">{product.subtitle}</p>}
            <p className="product-detail__price">{formatPrice(product.price)}{product.unit && <small> / {product.unit}</small>}</p>
            {!product.includes && <p className="product-detail__desc">{product.description}</p>}

            {product.includes && (
              <div className="includes">
                <h3>Cette formule comprend</h3>
                <ul>{product.includes.map((i) => <li key={i}><Icon name="check" size={16} strokeWidth={2.2} />{i}</li>)}</ul>
              </div>
            )}

            {product.tags?.length > 0 && (
              <ul className="tags">{product.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            )}

            {product.options?.map((o) => (
              <fieldset key={o.label} className="option-group">
                <legend>{o.label}</legend>
                <div className="option-group__choices">
                  {o.choices.map((c) => (
                    <label key={c} className={`option ${options[o.label] === c ? 'is-selected' : ''}`}>
                      <input type="radio" name={o.label} value={c} checked={options[o.label] === c} onChange={() => setOptions((prev) => ({ ...prev, [o.label]: c }))} />
                      {c}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            <div className="buy-box">
              <div>
                <span className="buy-box__label">Quantité</span>
                <QuantitySelector value={qty} onChange={(q) => setQty(Math.max(1, Math.min(99, q)))} />
              </div>
              <div className="buy-box__total">
                <span className="buy-box__label">Total</span>
                <strong>{formatPrice(product.price * qty)}</strong>
              </div>
            </div>
            <div className="product-detail__actions">
              <button type="button" className={`btn btn--primary btn--lg btn--grow ${added ? 'is-success' : ''}`} onClick={handleAdd}>
                <Icon name={added ? 'check' : 'bag'} size={20} /> {added ? 'Ajouté au panier' : 'Ajouter au panier'}
              </button>
              <button type="button" className="btn btn--ghost btn--lg" onClick={openCart}>Voir le panier</button>
            </div>
            <a href="#/menu" className="back-link"><Icon name="arrowLeft" size={16} /> Retour au menu</a>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section related">
            <h2 className="related__title">Vous aimerez aussi</h2>
            <div className="product-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
