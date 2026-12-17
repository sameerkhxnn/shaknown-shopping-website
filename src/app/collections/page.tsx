'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { collections } from '@/lib/data';

export default function CollectionsPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl lg:text-6xl font-display text-white mb-6">
            Our Collections
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Each collection tells a unique story through carefully curated pieces
            that embody our philosophy of timeless elegance and modern
            sophistication.
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="space-y-24 lg:space-y-32">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              {/* Image */}
              <Link
                href={`/collections/${collection.slug}`}
                className={`group relative aspect-[4/5] overflow-hidden ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-sm font-medium tracking-widest uppercase border border-white px-8 py-4">
                    Explore Collection
                  </span>
                </div>
              </Link>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <h2 className="text-4xl lg:text-5xl font-display text-white mb-6">
                    {collection.name}
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    {collection.description}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-gray-400 mb-8">
                    <span>{collection.products.length} Pieces</span>
                    <span>•</span>
                    <span>Premium Quality</span>
                  </div>
                  <Link
                    href={`/collections/${collection.slug}`}
                    className="inline-flex items-center gap-3 text-white hover:text-gray-300 transition-colors group"
                  >
                    <span className="text-sm tracking-widest uppercase border-b border-white pb-1 group-hover:border-transparent transition-colors">
                      View Collection
                    </span>
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 pt-24 border-t border-white/10 text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-display text-white mb-4">
            Discover Your Style
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Explore our complete range of premium fashion pieces designed to
            elevate your wardrobe.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-white text-black px-8 py-4 hover:bg-gray-200 transition-colors uppercase tracking-wider text-sm font-medium"
          >
            Shop All Products
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
