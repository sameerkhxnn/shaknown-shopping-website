'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import Button from '@/components/ui/Button';
import { collections } from '@/lib/data';

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-4xl font-display text-white mb-4">
            Collection Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The collection you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/collections">
            <Button variant="outline">View All Collections</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] lg:h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24 w-full"
        >
          <Link
            href="/collections"
            className="text-gray-300 hover:text-white text-sm tracking-widest uppercase mb-6 inline-block transition-colors"
          >
            ← Back to Collections
          </Link>
          <h1 className="text-5xl lg:text-7xl font-display text-white mb-6">
            {collection.name}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            {collection.description}
          </p>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
              <div>
                <h2 className="text-3xl lg:text-4xl font-display text-white mb-2">
                  The Collection
                </h2>
                <p className="text-gray-400">
                  {collection.products.length} carefully selected pieces
                </p>
              </div>
            </div>
          </motion.div>

          {collection.products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
              {collection.products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg">
                No products available in this collection yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="py-24 px-6 lg:px-12 bg-zinc-950">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4]"
            >
              <Image
                src={collection.image}
                alt={`${collection.name} Editorial`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl lg:text-5xl font-display text-white mb-6">
                Designed for the Modern Era
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                This collection represents our commitment to creating pieces that
                seamlessly blend into contemporary life while maintaining an air
                of timeless sophistication.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Every garment is crafted from premium materials and constructed
                with meticulous attention to detail, ensuring longevity and
                enduring style.
              </p>
              <Link href="/shop">
                <Button variant="outline">Explore More Collections</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
