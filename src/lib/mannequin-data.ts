export interface OutfitColor {
  name: string;
  hex: string;
}

export interface MannequinOutfit {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  tagline: string;
  description: string;
  fabric: string;
  fit: string;
  category: string;
  collection: string;
  isNew?: boolean;
  isFeatured?: boolean;
  // Full-body outfit images (model/mannequin wearing the complete look)
  mannequinImage: string;      // primary full-body shot
  mannequinImageAlt: string;   // alternate angle
  detailImage: string;         // close-up / flat lay
  // Accent color used for card glow/highlight
  accentColor: string;
  // Background gradient for this card's atmosphere
  cardGradient: string;
  sizes: string[];
  colors: OutfitColor[];
  stock: Record<string, Record<string, number>>;
  details: string[];
  measurements: { label: string; value: string }[];
}

export const mannequinOutfits: MannequinOutfit[] = [
  {
    id: 'mq-1',
    name: 'Noir Leather Trench',
    slug: 'noir-leather-trench',
    price: 1850,
    tagline: 'Architectural Power',
    description:
      'A statement leather trench coat sculpted from supple lambskin. Double-breasted with a belted waist and dramatic storm flaps — a modern classic that commands every room.',
    fabric: '100% Lambskin Leather (Italy)',
    fit: 'Oversized, structured silhouette with belted waist',
    category: 'Outerwear',
    collection: 'Noir',
    isFeatured: true,
    mannequinImage:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=90',
    accentColor: '#C9A86C',
    cardGradient: 'from-neutral-950 via-neutral-900 to-zinc-900',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Black', hex: '#0a0a0a' },
      { name: 'Deep Oxblood', hex: '#4a0e0e' },
    ],
    stock: {
      XS: { 'Midnight Black': 3, 'Deep Oxblood': 2 },
      S:  { 'Midnight Black': 8, 'Deep Oxblood': 5 },
      M:  { 'Midnight Black': 12,'Deep Oxblood': 0 },
      L:  { 'Midnight Black': 6, 'Deep Oxblood': 4 },
      XL: { 'Midnight Black': 4, 'Deep Oxblood': 2 },
    },
    details: [
      'Full-grain lambskin leather',
      'Double-breasted horn button closure',
      'Structural storm flap at chest',
      'Self-tie belt at waist',
      'Satin-lined interior',
      'Functional welt pockets',
      'Dry clean only',
    ],
    measurements: [
      { label: 'Chest', value: '118cm (M)' },
      { label: 'Length', value: '110cm (M)' },
      { label: 'Shoulder', value: '52cm (M)' },
      { label: 'Sleeve', value: '64cm (M)' },
    ],
  },
  {
    id: 'mq-2',
    name: 'Ivory Silk Ensemble',
    slug: 'ivory-silk-ensemble',
    price: 785,
    tagline: 'Effortless Luxury',
    description:
      'A head-to-toe ivory silk look pairing an oversized mulberry silk shirt with fluid wide-leg trousers. Elevated simplicity at its finest.',
    fabric: '100% Mulberry Silk (Grade 6A)',
    fit: 'Relaxed, fluid silhouette — size down for a more tailored look',
    category: 'Tops',
    collection: 'Essentials',
    isNew: true,
    mannequinImage:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900&q=90',
    accentColor: '#E8DCC8',
    cardGradient: 'from-stone-900 via-stone-800 to-neutral-900',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#F5F5DC' },
      { name: 'Pearl White', hex: '#F8F6F0' },
      { name: 'Nude Blush', hex: '#E8C9B0' },
    ],
    stock: {
      XS: { Ivory: 5, 'Pearl White': 4, 'Nude Blush': 3 },
      S:  { Ivory: 10,'Pearl White': 8, 'Nude Blush': 6 },
      M:  { Ivory: 15,'Pearl White': 12,'Nude Blush': 8 },
      L:  { Ivory: 8, 'Pearl White': 6, 'Nude Blush': 4 },
      XL: { Ivory: 4, 'Pearl White': 3, 'Nude Blush': 2 },
    },
    details: [
      'Grade 6A mulberry silk',
      'Mother-of-pearl button closure',
      'Hand-rolled hem finish',
      'Drop-shoulder construction',
      'Invisible side zip on trousers',
      'Fully lined',
      'Hand wash cold or dry clean',
    ],
    measurements: [
      { label: 'Chest', value: '124cm (M)' },
      { label: 'Shirt Length', value: '78cm (M)' },
      { label: 'Trouser Length', value: '104cm (M)' },
      { label: 'Waist', value: '70cm (M)' },
    ],
  },
  {
    id: 'mq-3',
    name: 'Structured Wool Blazer',
    slug: 'structured-wool-blazer',
    price: 895,
    tagline: 'Sharp Authority',
    description:
      'Impeccably tailored in Italian virgin wool. Sharp peak lapels, structured shoulders and functional button cuffs — the blazer that means business in every sense.',
    fabric: 'Italian Virgin Wool (Super 130s)',
    fit: 'Slim tailored fit with structured shoulder',
    category: 'Outerwear',
    collection: 'Noir',
    isFeatured: true,
    mannequinImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=90',
    accentColor: '#7B8FA1',
    cardGradient: 'from-slate-950 via-slate-900 to-neutral-900',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#0d0d0d' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Navy', hex: '#1B2A4A' },
    ],
    stock: {
      XS: { 'Jet Black': 4, Charcoal: 3, Navy: 5 },
      S:  { 'Jet Black': 10,'Charcoal': 8, Navy: 12 },
      M:  { 'Jet Black': 15,'Charcoal': 10,Navy: 18 },
      L:  { 'Jet Black': 8, Charcoal: 6, Navy: 10 },
      XL: { 'Jet Black': 5, Charcoal: 0, Navy: 6 },
    },
    details: [
      'Italian virgin wool (Super 130s)',
      'Hand-stitched peak lapels',
      'Full canvas construction',
      'Four functional button cuffs',
      'Single back vent',
      'Surgeon cuffs',
      'Dry clean only',
    ],
    measurements: [
      { label: 'Chest', value: '102cm (M)' },
      { label: 'Length', value: '74cm (M)' },
      { label: 'Shoulder', value: '46cm (M)' },
      { label: 'Sleeve', value: '62cm (M)' },
    ],
  },
  {
    id: 'mq-4',
    name: 'Heavyweight Street Tee',
    slug: 'heavyweight-street-tee',
    price: 185,
    tagline: 'Raw Refined',
    description:
      'The essential heavyweight tee. 280gsm garment-dyed cotton in a boxy, dropped-shoulder cut. Wears perfectly alone or as the foundation of any layered look.',
    fabric: '100% Heavyweight Cotton (280gsm, garment-dyed)',
    fit: 'Boxy oversize — true to size',
    category: 'Tops',
    collection: 'Essentials',
    isNew: true,
    mannequinImage:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=90',
    accentColor: '#A3B18A',
    cardGradient: 'from-zinc-950 via-zinc-900 to-stone-900',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Washed Black', hex: '#1a1a1a' },
      { name: 'Ash Grey', hex: '#B2BEB5' },
      { name: 'Vintage Olive', hex: '#556B2F' },
      { name: 'Bone White', hex: '#F5F5DC' },
    ],
    stock: {
      XS: { 'Washed Black': 15, 'Ash Grey': 10, 'Vintage Olive': 6, 'Bone White': 8 },
      S:  { 'Washed Black': 25, 'Ash Grey': 20, 'Vintage Olive': 14,'Bone White': 18 },
      M:  { 'Washed Black': 30, 'Ash Grey': 25, 'Vintage Olive': 18,'Bone White': 22 },
      L:  { 'Washed Black': 20, 'Ash Grey': 15, 'Vintage Olive': 10,'Bone White': 14 },
      XL: { 'Washed Black': 12, 'Ash Grey': 8,  'Vintage Olive': 5, 'Bone White': 7 },
    },
    details: [
      '280gsm heavyweight cotton',
      'Garment-dyed for depth of color',
      'Dropped shoulder construction',
      'Reinforced rib crew neck',
      'Pre-shrunk treatment',
      'Side-seamed for structure',
      'Machine wash cold, tumble dry low',
    ],
    measurements: [
      { label: 'Chest', value: '118cm (M)' },
      { label: 'Length', value: '74cm (M)' },
      { label: 'Shoulder', value: '58cm (M)' },
      { label: 'Sleeve', value: '24cm (M)' },
    ],
  },
  {
    id: 'mq-5',
    name: 'Cashmere Turtleneck',
    slug: 'cashmere-turtleneck',
    price: 520,
    tagline: 'Pure Warmth',
    description:
      'Pure grade-A cashmere turtleneck in a timeless slim silhouette. Lightweight yet insulating — the definitive cold-weather essential for a refined wardrobe.',
    fabric: 'Grade A Mongolian Cashmere (2-ply)',
    fit: 'Slim fit — size up for a relaxed look',
    category: 'Tops',
    collection: 'Essentials',
    mannequinImage:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&q=90',
    accentColor: '#C19A6B',
    cardGradient: 'from-amber-950 via-stone-900 to-neutral-950',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Midnight', hex: '#0d0d0d' },
      { name: 'Cream', hex: '#FFFDD0' },
    ],
    stock: {
      XS: { Camel: 6, Midnight: 8,  Cream: 4  },
      S:  { Camel: 12,Midnight: 15, Cream: 10 },
      M:  { Camel: 18,Midnight: 20, Cream: 15 },
      L:  { Camel: 10,Midnight: 12, Cream: 8  },
      XL: { Camel: 5, Midnight: 6,  Cream: 4  },
    },
    details: [
      'Grade A 2-ply Mongolian cashmere',
      'Ribbed roll-neck collar',
      'Flatlock seam construction',
      'Relaxed ribbed cuffs and hem',
      'Fully fashioned knitting',
      'No itching — premium grade',
      'Hand wash cold or dry clean',
    ],
    measurements: [
      { label: 'Chest', value: '104cm (M)' },
      { label: 'Length', value: '68cm (M)' },
      { label: 'Shoulder', value: '44cm (M)' },
      { label: 'Sleeve', value: '66cm (M)' },
    ],
  },
  {
    id: 'mq-6',
    name: 'Utility Field Jacket',
    slug: 'utility-field-jacket',
    price: 685,
    tagline: 'Tactical Elegance',
    description:
      'Military-inspired field jacket reinterpreted for the modern wardrobe. DWR-treated cotton canvas with refined utility pockets and an adjustable silhouette.',
    fabric: 'DWR-Treated Cotton Canvas (340gsm)',
    fit: 'Regular fit with articulated shoulder — size up for a layered look',
    category: 'Outerwear',
    collection: 'Noir',
    isFeatured: true,
    mannequinImage:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=90',
    accentColor: '#6B7C5A',
    cardGradient: 'from-green-950 via-neutral-900 to-zinc-950',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Field Olive', hex: '#556B2F' },
      { name: 'Tactical Black', hex: '#0d0d0d' },
      { name: 'Sand Khaki', hex: '#C2B280' },
    ],
    stock: {
      XS: { 'Field Olive': 4, 'Tactical Black': 5, 'Sand Khaki': 3 },
      S:  { 'Field Olive': 10,'Tactical Black': 12,'Sand Khaki': 8 },
      M:  { 'Field Olive': 15,'Tactical Black': 18,'Sand Khaki': 12},
      L:  { 'Field Olive': 8, 'Tactical Black': 10,'Sand Khaki': 6 },
      XL: { 'Field Olive': 4, 'Tactical Black': 6, 'Sand Khaki': 0 },
    },
    details: [
      'DWR water-resistant treatment',
      'YKK zipper throughout',
      'Four external utility pockets',
      'Internal media pocket',
      'Drawcord at hem',
      'Adjustable cuff tabs',
      'Machine wash cold, hang dry',
    ],
    measurements: [
      { label: 'Chest', value: '116cm (M)' },
      { label: 'Length', value: '72cm (M)' },
      { label: 'Shoulder', value: '50cm (M)' },
      { label: 'Sleeve', value: '66cm (M)' },
    ],
  },
  {
    id: 'mq-7',
    name: 'Pleated Wide Trousers',
    slug: 'pleated-wide-trousers',
    price: 450,
    tagline: 'Fluid Volume',
    description:
      'High-waisted wide-leg trousers in premium wool crepe. Deep front pleats create fluid, architectural volume. The trouser silhouette that defines a season.',
    fabric: 'Premium Wool Crepe (Italy)',
    fit: 'High-waisted, wide-leg — size down at the waist',
    category: 'Bottoms',
    collection: 'Noir',
    mannequinImage:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=90',
    mannequinImageAlt:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=90',
    detailImage:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=90',
    accentColor: '#9B8EA0',
    cardGradient: 'from-purple-950 via-neutral-900 to-slate-950',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Noir', hex: '#0d0d0d' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Slate', hex: '#6B7280' },
    ],
    stock: {
      XS: { Noir: 5, Cream: 4, Slate: 3 },
      S:  { Noir: 12,Cream: 10,Slate: 8 },
      M:  { Noir: 18,Cream: 15,Slate: 12},
      L:  { Noir: 10,Cream: 8, Slate: 6 },
      XL: { Noir: 5, Cream: 4, Slate: 3 },
    },
    details: [
      'Italian premium wool crepe',
      'Double-pleat front',
      'High-waist silhouette',
      'Concealed zip and hook closure',
      'Side slash pockets',
      'Full seat lining',
      'Dry clean recommended',
    ],
    measurements: [
      { label: 'Waist', value: '72cm (M)' },
      { label: 'Hip', value: '102cm (M)' },
      { label: 'Inseam', value: '80cm (M)' },
      { label: 'Hem Width', value: '58cm (M)' },
    ],
  },
];
