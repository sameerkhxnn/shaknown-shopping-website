'use client';

import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-zinc-900">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {product.new && (
              <span className="bg-white text-black px-3 py-1 text-xs font-medium tracking-wider">
                NEW
              </span>
            )}
            {product.featured && (
              <span className="bg-black text-white border border-white px-3 py-1 text-xs font-medium tracking-wider">
                FEATURED
              </span>
            )}
          </div>

          {/* Hover Overlay */}
          <div
            className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-white text-sm font-medium tracking-widest uppercase border border-white px-6 py-3">
              View Details
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-sm font-medium tracking-wide text-white group-hover:text-gray-300 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm font-medium text-white whitespace-nowrap">
              {formatPrice(product.price)}
            </p>
          </div>
          <p className="text-xs text-gray-400 uppercase tracking-wider">
            {product.category}
          </p>
          <div className="flex gap-1 pt-1">
            {product.colors.map((color, idx) => (
              <div
                key={idx}
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
