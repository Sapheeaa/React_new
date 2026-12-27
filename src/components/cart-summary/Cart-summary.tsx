import { UI_TEXT } from '../../constants/ui';
import styles from './index.module.css';
import { useCartStore } from '../../store/cart-store';

interface CartSummaryProps {
  onClose?: () => void;
}
export const CartSummary = ({ onClose }: CartSummaryProps) => {
  const items = useCartStore((s) => s.items);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemWord = totalQuantity === 1 ? UI_TEXT.itemSingular : UI_TEXT.itemPlural;

  const handleDecrease = (id: number, quantity: number) => {
    setQuantity(id, quantity - 1);
  };

  const handleIncrease = (id: number, quantity: number) => {
    setQuantity(id, quantity + 1);
  };
  const handleRemove = (id: number) => {
    removeItem(id);
  };

  return (
    <aside className={styles.summary} aria-label={UI_TEXT.cartTitle}>
      <div className={styles.summaryHeader}>
        <h2 className={styles.title}>{UI_TEXT.cartTitle}</h2>
        <span className={styles.count}>
          {totalQuantity} {itemWord}
        </span>

        {onClose && (
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Закрыть корзину"
          >
            ×
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className={styles.empty}>{UI_TEXT.emptyCart}</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <img src={item.image} alt={item.title} className={styles.image} />

              <div className={styles.info}>
                <p className={styles.itemTitle}>{item.title}</p>
                <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.qtyButton}
                  onClick={() => handleDecrease(item.id, item.quantity)}
                  aria-label={`Уменьшить количество ${item.title}`}
                >
                  −
                </button>
                <span className={styles.qty}>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.qtyButton}
                  onClick={() => handleIncrease(item.id, item.quantity)}
                  aria-label={`Увеличить количество ${item.title}`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className={styles.remove}
                onClick={() => handleRemove(item.id)}
                aria-label={`Удалить ${item.title}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.totalRow}>
        <span>{UI_TEXT.subtotal}</span>
        <strong>${total.toFixed(2)}</strong>
      </div>

      <button type="button" className={styles.checkout} disabled={items.length === 0}>
        {UI_TEXT.checkout}
      </button>

      <p className={styles.note}>{UI_TEXT.shippingNote}</p>
    </aside>
  );
};
