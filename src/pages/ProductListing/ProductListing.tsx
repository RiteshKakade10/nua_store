import { useState, useMemo } from 'react';
import type { Product } from '../../types';
import { useFetch } from '../../hooks/useFetch';
import ProductCard from '../../components/ProductCard/ProductCard';
import styles from './ProductListing.module.scss';

const CATEGORIES = ['all', "men's clothing", "women's clothing", 'jewelery', 'electronics'];

export default function ProductListing() {
  const { data: products, loading, error } = useFetch<Product[]>('https://fakestoreapi.com/products');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');


  const filtered = useMemo(() => {
    if (!products) return [];
    let list = activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory);
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating.rate - a.rating.rate);
    return list;
  }, [products, activeCategory, sortBy]);

  if (error) {
    return (
      <div className={styles.errorState}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <h2>Failed to load products</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>New Collection — 2025</p>
          <h1 className={styles.heroTitle}>
            Curated for the<br />
            <em>Discerning Eye</em>
          </h1>
          <p className={styles.heroSub}>
            Premium essentials across fashion, jewellery, and technology.
          </p>
        </div>
        <div className={styles.heroDecor} aria-hidden="true">
          <div className={styles.heroDot} />
          <div className={styles.heroDot} />
          <div className={styles.heroDot} />
        </div>
      </section>

      {/* Toolbar */}
      <section className={styles.toolbar}>
        <div className={styles.inner}>
          <div className={styles.filters}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <div className={styles.sortWrapper}>
            <select
              className={styles.sort}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className={styles.gridSection}>
        <div className={styles.inner}>
          {loading ? (
            <div className={styles.grid}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.skeleton} />
              ))}
            </div>
          ) : (
            <>
              <p className={styles.resultCount}>
                {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
              </p>
              <div className={styles.grid}>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
