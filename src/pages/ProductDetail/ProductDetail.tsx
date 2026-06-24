import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useFetch } from '../../hooks/useFetch';
import { COLORS, SIZES } from '../../data/variants';
import { useCart } from '../../context/CartContext';
import styles from './ProductDetail.module.scss';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: product, loading, error } = useFetch<Product>(`https://fakestoreapi.com/products/${id}`);
  const { addItem, openDrawer } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  // Variant from URL, fallback to defaults
  const colorFromUrl = searchParams.get('color') || COLORS[0].name;
  const sizeFromUrl = searchParams.get('size') || '';

  const [selectedColor, setSelectedColor] = useState(colorFromUrl);
  const [selectedSize, setSelectedSize] = useState(sizeFromUrl);

  // Sync state to URL
  useEffect(() => {
    const params: Record<string, string> = {};
    if (selectedColor) params.color = selectedColor;
    if (selectedSize) params.size = selectedSize;
    setSearchParams(params, { replace: true });
  }, [selectedColor, selectedSize]);

  const selectedSizeStatus = SIZES.find((s) => s.label === selectedSize)?.status;
  const isSoldOut = selectedSizeStatus === 'sold-out';
  const isVariantChosen = !!selectedSize;

  // Fake thumbnails (same image repeated for demo since API gives one image)
  const images = product ? [product.image, product.image, product.image] : [];
  const originalPrice = product ? (product.price * 1.2).toFixed(2) : '0';

  const handleAddToCart = () => {
    if (!product || isSoldOut || !isVariantChosen) return;
    setAdding(true);
    setTimeout(() => {
      for (let i = 0; i < qty; i++) {
        addItem(product, { color: selectedColor, size: selectedSize });
      }
      setAdding(false);
      setAdded(true);
      openDrawer();
      setTimeout(() => setAdded(false), 2500);
    }, 500);
  };

  if (loading) return (
    <main className={styles.page}>
      <div className={styles.skeleton}>
        <div className={styles.skeletonImage} />
        <div className={styles.skeletonInfo}>
          <div className={styles.skeletonLine} style={{ width: '60%', height: '24px' }} />
          <div className={styles.skeletonLine} style={{ width: '40%', height: '40px' }} />
          <div className={styles.skeletonLine} style={{ width: '80%', height: '16px' }} />
          <div className={styles.skeletonLine} style={{ width: '80%', height: '16px' }} />
        </div>
      </div>
    </main>
  );

  if (error || !product) return (
    <main className={styles.page}>
      <div className={styles.errorState}>
        <h2>Product not found</h2>
        <Link to="/" className={styles.backLink}>← Back to shop</Link>
      </div>
    </main>
  );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Shop</Link>
          <span>›</span>
          <span>{product.category}</span>
          <span>›</span>
          <span className={styles.breadcrumbCurrent}>{product.title.slice(0, 30)}…</span>
        </nav>

        <div className={styles.layout}>
          {/* ── Gallery ─────────────────────── */}
          <section className={styles.gallery} aria-label="Product images">
            <div className={styles.mainImage}>
              <img src={images[activeImage]} alt={product.title} />
            </div>
            <div className={styles.thumbs}>
              {images.map((src, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${activeImage === i ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </section>

          {/* ── Info ────────────────────────── */}
          <section className={styles.info}>
            <div className={styles.infoTop}>
              <p className={styles.category}>{product.category}</p>
              <div className={styles.ratingBadge}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <span>{product.rating.rate}</span>
                <span className={styles.ratingCount}>({product.rating.count} reviews)</span>
              </div>
            </div>

            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.prices}>
              <span className={styles.price}>${product.price.toFixed(2)}</span>
              <span className={styles.originalPrice}>${originalPrice}</span>
              <span className={styles.discount}>20% off</span>
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.divider} />

            {/* Color */}
            <div className={styles.variantGroup}>
              <p className={styles.variantLabel}>
                Color: <strong>{selectedColor}</strong>
              </p>
              <div className={styles.colorSwatches}>
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    className={`${styles.swatch} ${selectedColor === c.name ? styles.swatchActive : ''}`}
                    style={{ '--swatch-color': c.hex } as React.CSSProperties}
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select color ${c.name}`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className={styles.variantGroup}>
              <p className={styles.variantLabel}>
                Size: <strong>{selectedSize || 'Select a size'}</strong>
              </p>
              <div className={styles.sizeGrid}>
                {SIZES.map((s) => (
                  <button
                    key={s.label}
                    className={`
                      ${styles.sizeBtn}
                      ${selectedSize === s.label ? styles.sizeBtnActive : ''}
                      ${s.status === 'sold-out' ? styles.sizeBtnSoldOut : ''}
                      ${s.status === 'low' ? styles.sizeBtnLow : ''}
                    `}
                    onClick={() => s.status !== 'sold-out' && setSelectedSize(s.label)}
                    disabled={s.status === 'sold-out'}
                    aria-label={`Size ${s.label}${s.status === 'sold-out' ? ' — sold out' : s.status === 'low' ? ' — only a few left' : ''}`}
                  >
                    {s.label}
                    {s.status === 'low' && <span className={styles.lowDot} />}
                  </button>
                ))}
              </div>
              <p className={styles.sizeLegend}>
                <span><span className={`${styles.dot} ${styles.dotAvailable}`} /> Available</span>
                <span><span className={`${styles.dot} ${styles.dotLow}`} /> Low stock</span>
                <span><span className={`${styles.dot} ${styles.dotSoldOut}`} /> Sold out</span>
              </p>
            </div>

            <div className={styles.divider} />

            {/* Quantity + CTA */}
            <div className={styles.actions}>
              <div className={styles.qtyControl}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty >= 10} aria-label="Increase">+</button>
              </div>

              <button
                className={`${styles.addBtn} ${isSoldOut ? styles.addBtnSoldOut : ''} ${added ? styles.addBtnAdded : ''}`}
                onClick={handleAddToCart}
                disabled={isSoldOut || !isVariantChosen || adding || added}
              >
                {adding ? (
                  <><span className={styles.spinner} /> Adding…</>
                ) : added ? (
                  <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg> Added to cart</>
                ) : isSoldOut ? (
                  'Sold Out'
                ) : !isVariantChosen ? (
                  'Select a size'
                ) : (
                  'Add to Cart'
                )}
              </button>
            </div>

            {/* Trust badges */}
            <div className={styles.badges}>
              {[
                { icon: '🚚', text: 'Free shipping over $50' },
                { icon: '↩️', text: 'Free 30-day returns' },
                { icon: '🔒', text: 'Secure checkout' },
              ].map((b) => (
                <div key={b.text} className={styles.trustBadge}>
                  <span>{b.icon}</span>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
