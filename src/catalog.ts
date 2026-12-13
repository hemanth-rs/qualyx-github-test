export type Category = 'All' | 'Home' | 'Tech' | 'Accessories' | 'Wellness';

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  description: string;
  tone: string;
}

export const categories: Category[] = ['All', 'Home', 'Tech', 'Accessories', 'Wellness'];

export const products: Product[] = [
  { id: 1, name: 'Cloud Ceramic Set', category: 'Home', price: 1299, oldPrice: 1599, rating: 4.9, reviews: 128, badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900&q=85', description: 'A beautifully balanced pair of handmade ceramic cups for slow mornings.', tone: '#e9e5dc' },
  { id: 2, name: 'Studio Headphones', category: 'Tech', price: 3499, rating: 4.8, reviews: 86, badge: 'New', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85', description: 'Immersive sound, soft-touch comfort and a clean everyday silhouette.', tone: '#e8e3dc' },
  { id: 3, name: 'Everyday Tote', category: 'Accessories', price: 899, oldPrice: 1099, rating: 4.7, reviews: 204, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&q=85', description: 'A durable carry-all with room for everything your day brings.', tone: '#e9e5dc' },
  { id: 4, name: 'Calm Desk Lamp', category: 'Home', price: 2199, rating: 4.9, reviews: 73, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85', description: 'Warm, focused light that makes your workspace feel considered.', tone: '#e6e5df' },
  { id: 5, name: 'Move Bottle', category: 'Wellness', price: 749, rating: 4.6, reviews: 159, badge: 'Popular', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&q=85', description: 'A lightweight insulated bottle designed to go wherever you do.', tone: '#e0e8e4' },
  { id: 6, name: 'Form Wireless Speaker', category: 'Tech', price: 2799, rating: 4.8, reviews: 91, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=85', description: 'Room-filling sound in a compact form that fits any space.', tone: '#e6e3df' },
  { id: 7, name: 'Soft Knit Throw', category: 'Home', price: 1899, rating: 4.9, reviews: 112, image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85', description: 'A soft, textured layer for your sofa, reading chair or quiet corner.', tone: '#e8e3dc' },
  { id: 8, name: 'Daily Carry Pouch', category: 'Accessories', price: 599, rating: 4.7, reviews: 67, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=85', description: 'Keep the little essentials organised, at home or on the move.', tone: '#e9e5dc' },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);