import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.scss';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem, openDrawer } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const defaultVariant = { color: 'Onyx', size: 'M' };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    setTimeout(() => {
      addItem(product, defaultVariant);
      setAdding(false);
      setAdded(true);
      openDrawer();
      setTimeout(() => setAdded(false), 2000);
    }, 400);
  };

  // Fake original price (20% above)
  const originalPrice = (product.price * 1.2).toFixed(2);

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.overlay}>
            <span className={styles.viewLabel}>View Details</span>
          </div>
        </div>
        <div className={styles.badge}>
          {product.rating.count < 200 ? (
            <span className={`${styles.tag} ${styles.tagNew}`}>New</span>
          ) : (
            <span className={`${styles.tag} ${styles.tagSale}`}>Sale</span>
          )}
        </div>
      </Link>

      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <div className={styles.rating}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span>{product.rating.rate}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`} className={styles.name}>
          {product.title}
        </Link>

        <div className={styles.priceRow}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <span className={styles.originalPrice}>${originalPrice}</span>
        </div>

        <button
          className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''}`}
          onClick={handleQuickAdd}
          disabled={adding || added}
        >
          {adding ? (
            <span className={styles.spinner} />
          ) : added ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Added
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Quick Add
            </>
          )}
        </button>
      </div>
    </article>
  );
}
