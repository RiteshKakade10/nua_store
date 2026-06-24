export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface Variant {
  color: string;
  size: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant: Variant;
}

export type StockStatus = 'available' | 'low' | 'sold-out';
