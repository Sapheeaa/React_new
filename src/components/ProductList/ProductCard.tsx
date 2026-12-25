import type { ProductCardProps } from '../../types/product';
import { useCartStore } from '../../store/cartStore';
import styles from './ProductList.module.css';

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <article className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price.toFixed(2)}</p>
      <button type="button" className={styles.addButton} onClick={() => addItem(product)}>
        Add to cart
      </button>
    </article>
  );
}
