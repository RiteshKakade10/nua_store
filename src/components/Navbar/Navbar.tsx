import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const { totalCount, openDrawer } = useCart();

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>N</span>
          <span className={styles.logoText}>NUA</span>
        </Link>

        <nav className={styles.nav}>
          {/* <Link to="/" className={styles.navLink}>Shop</Link> */}
          {/* <Link to="/" className={styles.navLink}>Collections</Link>
          <Link to="/" className={styles.navLink}>About</Link> */}
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.cartBtn}
            onClick={openDrawer}
            aria-label={`Cart — ${totalCount} item${totalCount !== 1 ? 's' : ''}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {totalCount > 0 && (
              <span className={styles.badge}>{totalCount > 99 ? '99+' : totalCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
