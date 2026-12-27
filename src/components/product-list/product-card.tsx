import type { Product } from '../../types/product';
import { useCartStore } from '../../store/cart-store';
import { UI_TEXT } from '../../constants/ui';
import styles from './index.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <article className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price.toFixed(2)}</p>
      <button type="button" className={styles.addButton} onClick={() => addItem(product)}>
        {UI_TEXT.addToCart}
      </button>
    </article>
  );
};
