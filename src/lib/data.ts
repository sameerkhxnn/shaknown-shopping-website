import { Product, Collection } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized Silk Shirt',
    slug: 'oversized-silk-shirt',
    price: 385,
    description:
      'Luxurious oversized silk shirt crafted from premium mulberry silk. Features a relaxed fit with drop shoulders and mother-of-pearl buttons. Perfect for elevated casual elegance.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=85',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900&q=85',
    ],
    category: 'tops',
    collection: 'noir',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#F5F5F0' },
      { name: 'Black', hex: '#000000' },
    ],
    featured: true,
    new: true,
  },
  {
    id: '2',
    name: 'Tailored Wool Blazer',
    slug: 'tailored-wool-blazer',
    price: 895,
    description:
      'Impeccably tailored blazer in Italian virgin wool. Sharp lines with a contemporary edge. Features structured shoulders, peak lapels, and functional button cuffs.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=85',
    ],
    category: 'outerwear',
    collection: 'noir',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    featured: true,
  },
  {
    id: '3',
    name: 'Wide Leg Trousers',
    slug: 'wide-leg-trousers',
    price: 450,
    description:
      'High-waisted wide leg trousers in premium wool crepe. Fluid drape with a sophisticated silhouette. Includes side pockets and concealed zip closure.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=85',
    ],
    category: 'bottoms',
    collection: 'noir',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
    ],
    featured: true,
  },
  {
    id: '4',
    name: 'Cashmere Turtleneck',
    slug: 'cashmere-turtleneck',
    price: 520,
    description:
      'Luxuriously soft pure cashmere turtleneck. Lightweight yet warm with a timeless slim fit. Essential layering piece for the modern wardrobe.',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&q=85',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85',
    ],
    category: 'tops',
    collection: 'essentials',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Ivory', hex: '#F5F5F0' },
      { name: 'Camel', hex: '#C19A6B' },
    ],
    new: true,
  },
  {
    id: '5',
    name: 'Leather Trench Coat',
    slug: 'leather-trench-coat',
    price: 1850,
    description:
      'Statement leather trench coat in supple lambskin. Double-breasted design with belted waist and storm flaps. A modern classic with architectural appeal.',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=85',
    ],
    category: 'outerwear',
    collection: 'noir',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'Black', hex: '#000000' }],
    featured: true,
  },
  {
    id: '6',
    name: 'Structured Shoulder Bag',
    slug: 'structured-shoulder-bag',
    price: 680,
    description:
      'Minimalist structured shoulder bag in Italian calfskin. Clean lines with brushed hardware. Features adjustable strap and suede-lined interior.',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&q=85',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=85',
    ],
    category: 'accessories',
    collection: 'essentials',
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Ivory', hex: '#F5F5F0' },
    ],
  },
  {
    id: '7',
    name: 'Pleated Midi Skirt',
    slug: 'pleated-midi-skirt',
    price: 425,
    description:
      'Elegant pleated midi skirt in lightweight silk blend. Fluid movement with a flattering high waist. Concealed side zip with tonal lining.',
    images: [
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=900&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=85',
    ],
    category: 'bottoms',
    collection: 'essentials',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Ivory', hex: '#F5F5F0' },
    ],
  },
  {
    id: '8',
    name: 'Minimalist Leather Loafers',
    slug: 'minimalist-leather-loafers',
    price: 395,
    description:
      'Classic leather loafers with contemporary minimalist design. Handcrafted in Italian leather with cushioned insole. Versatile elegance for day to evening.',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&q=85',
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=900&q=85',
    ],
    category: 'accessories',
    collection: 'essentials',
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cognac', hex: '#A0522D' },
    ],
  },
];

export const collections: Collection[] = [
  {
    id: '1',
    name: 'Noir Collection',
    slug: 'noir',
    description:
      'Timeless elegance meets modern sophistication. Our signature collection celebrates the power of monochrome through architectural silhouettes and luxurious fabrications.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80',
    products: products.filter((p) => p.collection === 'noir'),
  },
  {
    id: '2',
    name: 'Essentials',
    slug: 'essentials',
    description:
      'Wardrobe foundations reimagined. Elevated basics crafted from premium materials, designed to transcend seasons and trends.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
    products: products.filter((p) => p.collection === 'essentials'),
  },
];
