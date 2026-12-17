export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  collection?: string;
  sizes: string[];
  colors: {
    name: string;
    hex: string;
  }[];
  featured?: boolean;
  new?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  products: Product[];
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';
export type Category = 'all' | 'tops' | 'bottoms' | 'outerwear' | 'accessories';
