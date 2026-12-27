import { useProducts } from '../../hooks/use-products';
import { UI_TEXT, SKELETON_COUNT } from '../../constants/ui';
import { ProductCard } from './product-card';
import styles from './index.module.css';

export const ProductList = () => {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (products.length === 0) {
    return <p className={styles.empty}>{UI_TEXT.emptyProducts}</p>;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
