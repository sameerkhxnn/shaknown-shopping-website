export interface TShirtProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  slug: string;
  description: string;
  details: string[];
  images: {
    front: string;
    back: string;
  };
  colors: {
    name: string;
    hex: string;
    textColor?: string;
  }[];
  sizes: string[];
  category: string;
  featured?: boolean;
  isNew?: boolean;
  soldOut?: boolean;
}

export const tshirtCollection: TShirtProduct[] = [
  {
    id: 'ts-1',
    name: 'Oversized Street Tee',
    price: 89,
    slug: 'oversized-street-tee',
    description:
      'Premium heavyweight 320gsm cotton with an intentionally relaxed, oversized silhouette. Drop shoulders and ribbed collar — the definitive streetwear essential.',
    details: [
      '320gsm heavyweight cotton',
      'Oversized relaxed fit',
      'Drop shoulder construction',
      'Ribbed crew neck collar',
      'Pre-washed for softness',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85',
    },
    colors: [
      { name: 'Jet Black', hex: '#0a0a0a', textColor: '#FFFFFF' },
      { name: 'Optical White', hex: '#FAFAFA', textColor: '#000000' },
      { name: 'Ash Gray', hex: '#B0B0B0', textColor: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'Streetwear',
    featured: true,
  },
  {
    id: 'ts-2',
    name: 'Minimal Logo Tee',
    price: 75,
    slug: 'minimal-logo-tee',
    description:
      'Understated elegance. A single tonal logo on premium Supima cotton. The kind of piece that anchors every outfit, quietly.',
    details: [
      '100% Supima cotton',
      'Regular fit',
      'Tonal embroidered logo',
      'Tape reinforced neck',
      'Side-seam construction',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=900&q=85',
    },
    colors: [
      { name: 'Void Black', hex: '#111111', textColor: '#FFFFFF' },
      { name: 'Midnight Navy', hex: '#1C2841', textColor: '#FFFFFF' },
      { name: 'Military Olive', hex: '#4A5240', textColor: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Essentials',
    isNew: true,
  },
  {
    id: 'ts-3',
    name: 'Vintage Wash Tee',
    price: 95,
    slug: 'vintage-wash-tee',
    description:
      'Stone-washed to perfection. Each piece emerges uniquely faded, carrying that coveted worn-in character from day one.',
    details: [
      '280gsm garment-dyed cotton',
      'Stone-washed finish',
      'Relaxed vintage fit',
      'Raw hem edges',
      'Each piece uniquely aged',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=900&q=85',
    },
    colors: [
      { name: 'Worn Charcoal', hex: '#3A3A3A', textColor: '#FFFFFF' },
      { name: 'Rust', hex: '#B7410E', textColor: '#FFFFFF' },
      { name: 'Desert Sand', hex: '#C2A882', textColor: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Premium',
    featured: true,
  },
  {
    id: 'ts-4',
    name: 'Graphic Statement Tee',
    price: 85,
    slug: 'graphic-statement-tee',
    description:
      'Art-directed graphics screen-printed with water-based inks on heavyweight cotton. Wearable expression, premium execution.',
    details: [
      '300gsm heavyweight cotton',
      'Water-based screen print',
      'Oversized boxy fit',
      'Double-stitched seams',
      'Wash-resistant print',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=900&q=85',
    },
    colors: [
      { name: 'Jet Black', hex: '#0a0a0a', textColor: '#FFFFFF' },
      { name: 'Optical White', hex: '#FAFAFA', textColor: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'Graphics',
    isNew: true,
  },
  {
    id: 'ts-5',
    name: 'Premium Pocket Tee',
    price: 79,
    slug: 'premium-pocket-tee',
    description:
      'The pocket tee, elevated. A chest patch pocket adds dimension to this otherwise impeccably clean silhouette in breathable jersey.',
    details: [
      '220gsm jersey cotton',
      'Slim tailored fit',
      'Chest patch pocket',
      'Hemmed sleeves',
      'Preshrunk fabric',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=900&q=85',
    },
    colors: [
      { name: 'Forest', hex: '#228B22', textColor: '#FFFFFF' },
      { name: 'Midnight Navy', hex: '#1C2841', textColor: '#FFFFFF' },
      { name: 'Burgundy', hex: '#800020', textColor: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Classics',
  },
  {
    id: 'ts-6',
    name: 'Longline Dropped Tee',
    price: 99,
    slug: 'longline-dropped-tee',
    description:
      'An extended silhouette with dropped shoulders redefines proportion. Modern streetwear architecture for the forward dresser.',
    details: [
      '300gsm premium cotton',
      'Extended longline cut',
      'Exaggerated drop shoulder',
      'Side split hem',
      'Raw edge finishing',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85',
    },
    colors: [
      { name: 'Void Black', hex: '#0a0a0a', textColor: '#FFFFFF' },
      { name: 'Cream', hex: '#FFFDD0', textColor: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'Streetwear',
    featured: true,
  },
  {
    id: 'ts-7',
    name: 'Archive Washed Crewneck',
    price: 115,
    slug: 'archive-washed-crewneck',
    description:
      'Heavyweight washed fleece with a boxy archive silhouette. Dropped hems and raw edges give it an intentionally deconstructed character.',
    details: [
      '380gsm washed fleece',
      'Archive boxy silhouette',
      'Enzyme washed finish',
      'Raw drop hem',
      'Ribbed cuffs & waistband',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=85',
    },
    colors: [
      { name: 'Stone', hex: '#8A8070', textColor: '#FFFFFF' },
      { name: 'Carbon', hex: '#2D2D2D', textColor: '#FFFFFF' },
      { name: 'Ecru', hex: '#D4C5A9', textColor: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Premium',
    featured: true,
    isNew: true,
  },
  {
    id: 'ts-8',
    name: 'Tactical Utility Tee',
    price: 92,
    slug: 'tactical-utility-tee',
    description:
      'Military-inspired construction meets premium streetwear. Reinforced seams, utility pocketing, and a silhouette engineered for movement.',
    details: [
      '260gsm ripstop cotton blend',
      'Military-inspired cut',
      'Dual utility chest pockets',
      'Reinforced seam tape',
      'UV-resistant fabric',
    ],
    images: {
      front: 'https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=900&q=85',
      back: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=900&q=85',
    },
    colors: [
      { name: 'Ranger Green', hex: '#3B4A3B', textColor: '#FFFFFF' },
      { name: 'Coyote Tan', hex: '#7D6B4F', textColor: '#FFFFFF' },
      { name: 'Void Black', hex: '#0a0a0a', textColor: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'Utility',
    isNew: true,
  },
];
