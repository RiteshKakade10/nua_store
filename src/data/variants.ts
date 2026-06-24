import type { StockStatus } from '../types';

export const COLORS: { name: string; hex: string }[] = [
  { name: 'Onyx', hex: '#1a1a1a' },
  { name: 'Ivory', hex: '#f5f0e8' },
  { name: 'Sage', hex: '#7d9b76' },
  { name: 'Slate', hex: '#5c6b7a' },
];

export const SIZES: { label: string; status: StockStatus }[] = [
  { label: 'XS', status: 'sold-out' },
  { label: 'S', status: 'available' },
  { label: 'M', status: 'available' },
  { label: 'L', status: 'low' },
  { label: 'XL', status: 'available' },
  { label: 'XXL', status: 'sold-out' },
];
