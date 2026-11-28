import Icon from './Icon';

export default function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md', label = 'Quantité' }) {
  return (
    <div className={`qty qty--${size}`} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min && min > 0} aria-label="Diminuer la quantité">
        <Icon name={value <= 1 && min === 0 ? 'trash' : 'minus'} size={size === 'sm' ? 14 : 18} />
      </button>
      <span aria-live="polite" className="qty__value">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Augmenter la quantité">
        <Icon name="plus" size={size === 'sm' ? 14 : 18} />
      </button>
    </div>
  );
}
