import { useState } from 'react';
import { useCartStore } from '../../store/cart-store';
import { useTheme } from '../../context/theme-context';
import { CartSummary } from '../cart-summary/Cart-summary';
import { UI_TEXT } from '../../constants/ui';
import styles from './header.module.css';

export const Header = () => {
  const totalQuantity = useCartStore((s) => s.items.reduce((sum, item) => sum + item.quantity, 0));
  const { theme, toggleTheme } = useTheme();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo}>
        {UI_TEXT.appTitle}
      </a>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={toggleTheme}
          aria-label="Переключить тему"
        >
          {theme === 'light' ? '☀' : '☾'}
        </button>

        <button
          type="button"
          className={styles.iconButton}
          onClick={() => setIsCartOpen((v) => !v)}
          aria-label={UI_TEXT.cartTitle}
        >
          🛍{totalQuantity > 0 && <span className={styles.badge}>{totalQuantity}</span>}
        </button>

        {isCartOpen && (
          <div className={styles.flyout}>
            <CartSummary onClose={() => setIsCartOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
};
