'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: 'FEATURED' | 'NEW' | 'TRENDING';
  colors: {
    name: string;
    hex: string;
  }[];
  slug: string;
}

const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Tailored Wool Blazer',
    category: 'OUTERWEAR',
    price: 895,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    badge: 'FEATURED',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Navy', hex: '#1C2841' },
    ],
    slug: 'tailored-wool-blazer',
  },
  {
    id: '2',
    name: 'Oversized Silk Shirt',
    category: 'TOPS',
    price: 385,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    badge: 'NEW',
    colors: [
      { name: 'Ivory', hex: '#F5F5F0' },
      { name: 'Black', hex: '#000000' },
    ],
    slug: 'oversized-silk-shirt',
  },
  {
    id: '3',
    name: 'Leather Trench Coat',
    category: 'OUTERWEAR',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    badge: 'TRENDING',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#654321' },
    ],
    slug: 'leather-trench-coat',
  },
  {
    id: '4',
    name: 'Wide Leg Trousers',
    category: 'BOTTOMS',
    price: 450,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
    badge: 'FEATURED',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Gray', hex: '#808080' },
    ],
    slug: 'wide-leg-trousers',
  },
];

function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-900 mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {product.badge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-black/80 backdrop-blur-md text-white text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded">
              {product.badge}
            </span>
          </div>
        )}

        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Link
            href={`/shop/${product.slug}`}
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white text-xs font-medium uppercase tracking-widest px-6 py-3 rounded hover:bg-white/20 transition-all duration-300"
          >
            View Details
          </Link>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/shop/${product.slug}`} className="flex-1 group/link">
            <h3 className="text-sm font-medium text-white group-hover/link:text-gray-300 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <span className="text-sm font-medium text-white whitespace-nowrap">
            ${product.price}
          </span>
        </div>

        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">
          {product.category}
        </p>

        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.map((color, idx) => (
            <div
              key={idx}
              className="w-4 h-4 rounded-full border border-white/20 transition-all hover:scale-110"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const [offset, setOffset] = useState(0);

  const rotatedProducts = [
    ...featuredProducts.slice(offset),
    ...featuredProducts.slice(0, offset),
  ];

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % featuredProducts.length);
  };

  return (
    <section className="w-full bg-black py-16 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-2 tracking-tight">
              Featured Products
            </h2>
            <p className="text-gray-400 text-sm md:text-base">
              Curated selection from our latest collection
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              aria-label="Previous products"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              aria-label="Next products"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rotatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-white text-sm uppercase tracking-widest border-b border-white pb-1 hover:border-transparent transition-colors duration-300"
          >
            View All Products
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
