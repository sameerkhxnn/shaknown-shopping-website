'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Check } from 'lucide-react';
import { allCatalogProducts } from '@/lib/catalog';
import { Product as CatalogProduct } from '@/lib/types';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useHasHydrated } from '@/hooks/useHasHydrated';

interface FeaturedItem {
  catalog: CatalogProduct;
  badge?: 'FEATURED' | 'NEW' | 'TRENDING' | 'SALE';
}

const featuredProducts: FeaturedItem[] = allCatalogProducts
  .filter((p) => p.featured)
  .map((p) => ({
    catalog: p,
    badge: p.new ? 'NEW' : 'FEATURED',
  }));

// Badge color variants
const badgeColors = {
  FEATURED: 'bg-black/80',
  NEW: 'bg-emerald-600/80',
  TRENDING: 'bg-orange-600/80',
  SALE: 'bg-red-600/80',
};

// Individual Product Card Component with Advanced Features
function ProductCard({ item, index }: { item: FeaturedItem; index: number }) {
  const { catalog: product, badge } = item;
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  const hasHydrated = useHasHydrated();
  const addItem = useCartStore((state) => state.addItem);
  const toggleSaved = useWishlistStore((state) => state.toggleSaved);
  const savedIds = useWishlistStore((state) => state.savedIds);
  const isFavorite = hasHydrated && savedIds.includes(product.id);

  const handleQuickAdd = () => {
    const defaultSize = product.sizes[0] ?? 'M';
    const chosenColor = product.colors[selectedColor]?.name ?? product.colors[0]?.name ?? 'Black';
    addItem(product, defaultSize, chosenColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-900 mb-4">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-500 ${isHovered ? 'scale-105' : 'scale-100'
            }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 left-4 z-10"
          >
            <span
              className={`${badgeColors[badge]
                } backdrop-blur-md text-white text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded`}
            >
              {badge}
            </span>
          </motion.div>
        )}

        {/* Favorite Button */}
        <motion.button
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={(e) => {
            e.preventDefault();
            toggleSaved(product.id);
          }}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center hover:bg-black/80 transition-all duration-300"
          aria-label="Add to favorites"
        >
          <Heart
            size={16}
            className={`transition-colors ${isFavorite ? 'fill-white text-white' : 'text-white'
              }`}
          />
        </motion.button>

        {/* Hover Overlay & Actions */}
        <div
          className={`absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <Link
            href={`/shop/${product.slug}`}
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white text-xs font-medium uppercase tracking-widest px-6 py-3 rounded hover:bg-white hover:text-black transition-all duration-300"
          >
            View Details
          </Link>
          <button
            onClick={handleQuickAdd}
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white text-xs font-medium uppercase tracking-widest px-6 py-3 rounded hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
            aria-label="Quick add to cart"
          >
            {added ? <Check size={14} /> : <ShoppingBag size={14} />}
            {added ? 'Added' : 'Quick Add'}
          </button>
        </div>
      </div>

      {/* Card Footer */}
      <div className="space-y-3">
        {/* Product Name & Price */}
        <div className="flex items-start justify-between gap-2">
          <Link href={`/shop/${product.slug}`} className="flex-1 group/link">
            <h3 className="text-sm font-medium text-white group-hover/link:text-gray-300 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <span className="text-sm font-medium text-white whitespace-nowrap">
            ${product.price.toLocaleString()}
          </span>
        </div>

        {/* Category */}
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">
          {product.category}
        </p>

        {/* Color Selector */}
        <div className="flex items-center gap-1.5">
          {product.colors.map((color, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedColor(idx)}
              className={`w-5 h-5 rounded-full border transition-all hover:scale-110 ${selectedColor === idx
                ? 'border-white ring-2 ring-white ring-offset-2 ring-offset-black'
                : 'border-white/20'
                }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
              aria-label={`Select ${color.name} color`}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-[10px] text-gray-500 ml-1">
              +{product.colors.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Main Featured Products Section with Advanced Features
export default function FeaturedProductsAdvanced() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(featuredProducts.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const visibleProducts = featuredProducts.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="w-full bg-neutral-950 py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/50 to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6"
        >
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
              Discover
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-3 tracking-tight">
              Featured Products
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-xl">
              Curated selection from our latest collection—each piece
              handpicked for timeless elegance
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            {/* Page Indicators */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`h-1 rounded-full transition-all duration-300 ${idx === currentPage
                    ? 'w-8 bg-white'
                    : 'w-1 bg-white/30 hover:bg-white/50'
                    }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevPage}
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous products"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextPage}
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next products"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {visibleProducts.map((item, index) => (
            <ProductCard key={item.catalog.id} item={item} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-white text-sm uppercase tracking-widest border-b border-white pb-1 hover:border-transparent transition-colors duration-300 group"
          >
            Explore Full Collection
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
