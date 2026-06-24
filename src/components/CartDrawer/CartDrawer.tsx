import { useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import styles from './CartDrawer.module.scss';

export default function CartDrawer() {
  const { state, closeDrawer, removeItem, updateQty, subtotal } = useCart();
  const { items, isDrawerOpen } = state;

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isDrawerOpen]);

  return (
    <>
      <div
        className={`${styles.overlay} ${isDrawerOpen ? styles.overlayVisible : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={`${styles.drawer} ${isDrawerOpen ? styles.drawerOpen : ''}`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>
            Cart
            {items.length > 0 && <span className={styles.count}>{items.reduce((s, i) => s + i.quantity, 0)}</span>}
          </h2>
          <button className={styles.closeBtn} onClick={closeDrawer} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p>Your cart is empty</p>
              <span>Add items to get started</span>
            </div>
          ) : (
            <ul className={styles.itemList}>
              {items.map((item) => (
                <li key={`${item.product.id}-${item.variant.color}-${item.variant.size}`} className={styles.item}>
                  <div className={styles.itemImage}>
                    <img src={item.product.image} alt={item.product.title} />
                  </div>
                  <div className={styles.itemDetails}>
                    <p className={styles.itemName}>{item.product.title}</p>
                    <p className={styles.itemVariant}>
                      {item.variant.color} · {item.variant.size}
                    </p>
                    <p className={styles.itemPrice}>${item.product.price.toFixed(2)}</p>
                    <div className={styles.itemControls}>
                      <div className={styles.qtyControl}>
                        <button
                          onClick={() => updateQty(item.product.id, item.variant, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >−</button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product.id, item.variant, item.quantity + 1)}
                          disabled={item.quantity >= 10}
                          aria-label="Increase quantity"
                        >+</button>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.product.id, item.variant)}
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span className={styles.free}>Free</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.total}`}>
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <button className={styles.checkoutBtn}>
              Proceed to Checkout
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
