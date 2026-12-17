import { Product } from './types';

// Extended product interface for lookbook with additional editorial details
export interface LookbookProduct extends Product {
  fabric: string;
  fit: string;
  measurements: {
    chest?: string;
    length?: string;
    shoulder?: string;
    sleeve?: string;
  };
  details: string[];
  views: {
    front: string;
    back: string;
    detail: string;
  };
  stock: {
    [key: string]: { // size
      [key: string]: number; // color: quantity
    };
  };
}

// Premium streetwear lookbook collection
export const lookbookProducts: LookbookProduct[] = [
  {
    id: 'lb-1',
    name: 'Structured Wool Coat',
    slug: 'structured-wool-coat',
    price: 1250,
    description: 'Architectural outerwear piece crafted from Italian virgin wool. Features a sharp, structured silhouette with dropped shoulders and a generous, enveloping fit. Statement piece for the discerning minimalist.',
    category: 'outerwear',
    collection: 'lookbook',
    fabric: '100% Virgin Wool (Italy)',
    fit: 'Oversized, boxy silhouette with dropped shoulders',
    measurements: {
      chest: '126cm (Size M)',
      length: '95cm (Size M)',
      shoulder: '58cm (Size M)',
      sleeve: '60cm (Size M)',
    },
    details: [
      'Italian virgin wool construction',
      'Unlined for fluid drape',
      'Horn button closure',
      'Dropped shoulder seam',
      'Welted side pockets',
      'Internal chest pocket',
      'Professional dry clean only',
    ],
    views: {
      front: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=90',
      back: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90',
      detail: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=90',
    },
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=90',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=90',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    stock: {
      XS: { Charcoal: 3, Camel: 2, Black: 5 },
      S: { Charcoal: 8, Camel: 4, Black: 12 },
      M: { Charcoal: 10, Camel: 0, Black: 15 },
      L: { Charcoal: 6, Camel: 3, Black: 8 },
      XL: { Charcoal: 4, Camel: 1, Black: 6 },
    },
    featured: true,
  },
  {
    id: 'lb-2',
    name: 'Heavyweight Boxy Tee',
    slug: 'heavyweight-boxy-tee',
    price: 185,
    description: 'Essential heavyweight cotton tee with a relaxed, boxy cut. Garment-dyed for superior softness and color depth. The foundation of a refined streetwear wardrobe.',
    category: 'tops',
    collection: 'lookbook',
    fabric: '100% Heavyweight Cotton (280gsm)',
    fit: 'Boxy, relaxed fit with dropped shoulders',
    measurements: {
      chest: '116cm (Size M)',
      length: '72cm (Size M)',
      shoulder: '56cm (Size M)',
      sleeve: '23cm (Size M)',
    },
    details: [
      '280gsm heavyweight cotton',
      'Garment-dyed finish',
      'Ribbed crew neckline',
      'Reinforced shoulder seams',
      'Boxy, oversized silhouette',
      'Pre-shrunk fabric',
      'Machine wash cold',
    ],
    views: {
      front: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90',
      back: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=90',
      detail: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=90',
    },
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=90',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=90',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Ash Grey', hex: '#B2BEB5' },
      { name: 'Ivory', hex: '#F5F5DC' },
      { name: 'Olive', hex: '#556B2F' },
    ],
    stock: {
      XS: { Black: 15, 'Ash Grey': 8, Ivory: 6, Olive: 4 },
      S: { Black: 25, 'Ash Grey': 18, Ivory: 12, Olive: 10 },
      M: { Black: 30, 'Ash Grey': 22, Ivory: 15, Olive: 14 },
      L: { Black: 20, 'Ash Grey': 14, Ivory: 10, Olive: 8 },
      XL: { Black: 12, 'Ash Grey': 8, Ivory: 5, Olive: 3 },
    },
    featured: true,
  },
  {
    id: 'lb-3',
    name: 'Premium Boxy Overshirt',
    slug: 'premium-boxy-overshirt',
    price: 420,
    description: 'Refined overshirt in premium Japanese cotton twill. Designed as a versatile layering piece with a distinctive boxy cut. Perfect weight for year-round wear.',
    category: 'outerwear',
    collection: 'lookbook',
    fabric: 'Japanese Cotton Twill (340gsm)',
    fit: 'Boxy, oversized with exaggerated dropped shoulders',
    measurements: {
      chest: '128cm (Size M)',
      length: '78cm (Size M)',
      shoulder: '60cm (Size M)',
      sleeve: '58cm (Size M)',
    },
    details: [
      'Japanese cotton twill',
      'Corozo button closures',
      'Chest patch pockets',
      'Side seam pockets',
      'Curved hem with side slits',
      'Internal label patch',
      'Machine wash gentle cycle',
    ],
    views: {
      front: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=90',
      back: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=90',
      detail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=90',
    },
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=90',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=90',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=90',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Stone', hex: '#8B8680' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    stock: {
      XS: { Stone: 5, Navy: 4, Black: 6 },
      S: { Stone: 12, Navy: 10, Black: 15 },
      M: { Stone: 18, Navy: 0, Black: 20 },
      L: { Stone: 10, Navy: 8, Black: 12 },
      XL: { Stone: 6, Navy: 4, Black: 8 },
    },
    featured: true,
  },
  {
    id: 'lb-4',
    name: 'Utility Streetwear Jacket',
    slug: 'utility-streetwear-jacket',
    price: 685,
    description: 'Technical utility jacket blending functional details with refined streetwear aesthetics. Water-resistant cotton blend with multiple pockets and adjustable features.',
    category: 'outerwear',
    collection: 'lookbook',
    fabric: 'Water-Resistant Cotton Blend (DWR Finish)',
    fit: 'Regular fit with articulated sleeves',
    measurements: {
      chest: '118cm (Size M)',
      length: '70cm (Size M)',
      shoulder: '50cm (Size M)',
      sleeve: '65cm (Size M)',
    },
    details: [
      'DWR water-resistant treatment',
      'YKK zipper closure',
      'Four front utility pockets',
      'Internal media pocket',
      'Adjustable cuffs and hem',
      'Reflective logo detail',
      'Machine wash cold, hang dry',
    ],
    views: {
      front: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90',
      back: 'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=800&q=90',
      detail: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=90',
    },
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90',
      'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=800&q=90',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=90',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Steel Grey', hex: '#71797E' },
    ],
    stock: {
      XS: { Black: 4, Olive: 3, 'Steel Grey': 5 },
      S: { Black: 10, Olive: 8, 'Steel Grey': 12 },
      M: { Black: 15, Olive: 12, 'Steel Grey': 18 },
      L: { Black: 8, Olive: 6, 'Steel Grey': 10 },
      XL: { Black: 5, Olive: 0, 'Steel Grey': 6 },
    },
    featured: true,
  },
];
