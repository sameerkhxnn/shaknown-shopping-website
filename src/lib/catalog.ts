import { products } from './data';
import { tshirtCollection, TShirtProduct } from './3d-collection-data';
import { Product } from './types';

function mapTShirtToProduct(tee: TShirtProduct): Product {
  return {
    id: tee.id,
    name: tee.name,
    slug: tee.slug,
    price: tee.price,
    description: tee.description,
    images: [tee.images.front, tee.images.back],
    category: 'tops',
    collection: 'noir',
    sizes: tee.sizes,
    colors: tee.colors.map((c) => ({ name: c.name, hex: c.hex })),
    featured: tee.featured,
    new: tee.isNew,
  };
}

export const allCatalogProducts: Product[] = [
  ...products,
  ...tshirtCollection.map(mapTShirtToProduct),
];

export function getProductBySlug(slug: string): {
  product: Product | undefined;
  details?: string[];
  originalPrice?: number;
} {
  const standard = products.find((p) => p.slug === slug);
  if (standard) {
    return { product: standard };
  }

  const tee = tshirtCollection.find((t) => t.slug === slug);
  if (tee) {
    return {
      product: mapTShirtToProduct(tee),
      details: tee.details,
      originalPrice: tee.originalPrice,
    };
  }

  return { product: undefined };
}
