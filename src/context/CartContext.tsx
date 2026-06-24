import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { CartItem, Product, Variant } from '../types';

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; variant: Variant }
  | { type: 'REMOVE_ITEM'; productId: number; variant: Variant }
  | { type: 'UPDATE_QTY'; productId: number; variant: Variant; quantity: number }
  | { type: 'TOGGLE_DRAWER' }
  | { type: 'OPEN_DRAWER' }
  | { type: 'CLOSE_DRAWER' }
  | { type: 'HYDRATE'; items: CartItem[] };

function variantKey(v: Variant) {
  return `${v.color}__${v.size}`;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, items: action.items };

    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id && variantKey(i.variant) === variantKey(action.variant)
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id && variantKey(i.variant) === variantKey(action.variant)
              ? { ...i, quantity: Math.min(i.quantity + 1, 10) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, variant: action.variant, quantity: 1 }],
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && variantKey(i.variant) === variantKey(action.variant))
        ),
      };

    case 'UPDATE_QTY':
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => !(i.product.id === action.productId && variantKey(i.variant) === variantKey(action.variant))
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId && variantKey(i.variant) === variantKey(action.variant)
            ? { ...i, quantity: Math.min(action.quantity, 10) }
            : i
        ),
      };

    case 'TOGGLE_DRAWER':
      return { ...state, isDrawerOpen: !state.isDrawerOpen };
    case 'OPEN_DRAWER':
      return { ...state, isDrawerOpen: true };
    case 'CLOSE_DRAWER':
      return { ...state, isDrawerOpen: false };

    default:
      return state;
  }
}

interface CartContextValue {
  state: CartState;
  addItem: (product: Product, variant: Variant) => void;
  removeItem: (productId: number, variant: Variant) => void;
  updateQty: (productId: number, variant: Variant, quantity: number) => void;
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isDrawerOpen: false });

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('nua-cart');
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        dispatch({ type: 'HYDRATE', items });
      }
    } catch {}
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('nua-cart', JSON.stringify(state.items));
  }, [state.items]);

  const totalCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem: (product, variant) => dispatch({ type: 'ADD_ITEM', product, variant }),
        removeItem: (productId, variant) => dispatch({ type: 'REMOVE_ITEM', productId, variant }),
        updateQty: (productId, variant, quantity) => dispatch({ type: 'UPDATE_QTY', productId, variant, quantity }),
        toggleDrawer: () => dispatch({ type: 'TOGGLE_DRAWER' }),
        openDrawer: () => dispatch({ type: 'OPEN_DRAWER' }),
        closeDrawer: () => dispatch({ type: 'CLOSE_DRAWER' }),
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
