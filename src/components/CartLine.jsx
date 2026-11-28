import Icon from './Icon';
import QuantitySelector from './QuantitySelector';
import { useCart } from '../context/CartContext';
import { formatPrice, optionsLabel } from '../utils/format';

export default function CartLine({ line, compact = false }) {
  const { setQty, removeItem } = useCart();
  const { product } = line;
  return (
    <li className={`cart-line ${compact ? 'cart-line--compact' : ''}`}>
      <a href={`#/produit/${product.id}`} className="cart-line__img"><img src={product.image} alt="" /></a>
      <div className="cart-line__info">
        {product.group && <span className="eyebrow">{product.group}</span>}
        <a href={`#/produit/${product.id}`} className="cart-line__name">{product.name}</a>
        {Object.keys(line.options).length > 0 && <span className="cart-line__opts">{optionsLabel(line.options)}</span>}
        <span className="cart-line__unit">{formatPrice(product.price)}{product.unit ? ` / ${product.unit}` : ''}</span>
        <div className="cart-line__controls">
          <QuantitySelector value={line.qty} min={0} size="sm" onChange={(q) => setQty(line.key, q)} />
          <button type="button" className="link-btn" onClick={() => removeItem(line.key)} aria-label={`Retirer ${product.name}`}>
            <Icon name="trash" size={15} /> <span>Retirer</span>
          </button>
        </div>
      </div>
      <strong className="cart-line__total">{formatPrice(line.lineTotal)}</strong>
    </li>
  );
}
