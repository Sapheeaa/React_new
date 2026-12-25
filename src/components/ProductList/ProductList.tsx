import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from './ProductCard';
import styles from './ProductList.module.css';

export function ProductList() {
  const { products, loading, error } = useProducts();
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (products.length === 0) {
    return <p className={styles.empty}>Товаров пока нет.</p>;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
