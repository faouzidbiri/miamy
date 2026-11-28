import { useEffect } from 'react';
import Icon from './Icon';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast, dismissToast, openCart } = useCart();
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(dismissToast, 2800);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);

  return (
    <div className={`toast ${toast ? 'toast--show' : ''}`} role="status" aria-live="polite">
      {toast && (
        <>
          <span className="toast__check"><Icon name="check" size={16} strokeWidth={2.4} /></span>
          <span className="toast__text">{toast.text}</span>
          <button type="button" onClick={() => { dismissToast(); openCart(); }}>Voir</button>
        </>
      )}
    </div>
  );
}
