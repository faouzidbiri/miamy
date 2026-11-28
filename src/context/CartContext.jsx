import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { getProduct } from '../data/menu';
import { lineKey, storage } from '../utils/format';

const STORAGE_KEY = 'miamy-cart-v1';
const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.id, action.options);
      const existing = state.find((l) => l.key === key);
      if (existing) return state.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + action.qty, 99) } : l));
      return [...state, { key, id: action.id, options: action.options || {}, qty: action.qty }];
    }
    case 'setQty':
      return action.qty <= 0
        ? state.filter((l) => l.key !== action.key)
        : state.map((l) => (l.key === action.key ? { ...l, qty: Math.min(action.qty, 99) } : l));
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

// On ne garde que les lignes dont le produit existe encore dans le catalogue.
const init = () => storage.get(STORAGE_KEY, []).filter((l) => l && getProduct(l.id) && l.qty > 0);

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, init);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [note, setNote] = useState(() => storage.get(`${STORAGE_KEY}-note`, ''));

  useEffect(() => storage.set(STORAGE_KEY, lines), [lines]);
  useEffect(() => storage.set(`${STORAGE_KEY}-note`, note), [note]);

  const addItem = useCallback((id, qty = 1, options = {}) => {
    dispatch({ type: 'add', id, qty, options });
    const p = getProduct(id);
    setToast({ id: Date.now(), text: `${qty} × ${p.group ? `${p.group} · ` : ''}${p.name} ajouté au panier` });
  }, []);

  const value = useMemo(() => {
    const items = lines.map((l) => {
      const product = getProduct(l.id);
      return { ...l, product, lineTotal: product.price * l.qty };
    });
    return {
      items,
      count: items.reduce((n, l) => n + l.qty, 0),
      total: items.reduce((n, l) => n + l.lineTotal, 0),
      note,
      setNote,
      addItem,
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      increment: (key) => dispatch({ type: 'setQty', key, qty: (lines.find((l) => l.key === key)?.qty || 0) + 1 }),
      decrement: (key) => dispatch({ type: 'setQty', key, qty: (lines.find((l) => l.key === key)?.qty || 0) - 1 }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      toast,
      dismissToast: () => setToast(null),
    };
  }, [lines, note, isOpen, toast, addItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart doit être utilisé dans <CartProvider>');
  return ctx;
};
