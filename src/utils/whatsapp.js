import { business } from '../data/menu';
import { formatPrice, optionsLabel } from './format';

/** Construit le lien WhatsApp avec le récapitulatif de la commande. */
export function buildOrderLink(items, total, note) {
  const lines = items.map((l) => {
    const name = l.product.group ? `${l.product.group} · ${l.product.name}` : l.product.name;
    const opts = optionsLabel(l.options);
    return `• ${l.qty} × ${name}${opts ? ` (${opts})` : ''} — ${formatPrice(l.lineTotal)}`;
  });
  const text = [
    'Bonjour Miamy 👋',
    'Je souhaite passer la commande suivante :',
    '',
    ...lines,
    '',
    `Total : ${formatPrice(total)}`,
    note?.trim() ? `\nPrécisions : ${note.trim()}` : '',
    '',
    'Merci !',
  ].join('\n');
  return `${business.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
