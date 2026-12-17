'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

const values = [
  {
    title: 'Quality',
    description:
      'We source only the finest materials and work with skilled artisans to ensure every piece meets our exacting standards.',
  },
  {
    title: 'Timelessness',
    description:
      'Our designs transcend fleeting trends, focusing on silhouettes and styles that remain elegant season after season.',
  },
  {
    title: 'Sustainability',
    description:
      'We believe in creating lasting pieces that reduce waste and promote thoughtful consumption.',
  },
  {
    title: 'Craftsmanship',
    description:
      'Each garment is constructed with meticulous attention to detail, honoring traditional techniques.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] lg:h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80"
            alt="About Shaknown"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl lg:text-7xl font-display text-white mb-6">
            Redefining Luxury Fashion
          </h1>
          <p className="text-xl text-gray-200">
            Where timeless elegance meets modern sophistication
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl lg:text-5xl font-display text-white mb-6">
                Our Philosophy
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Shaknown was founded on the belief that true luxury lies not in
                ostentation, but in the quiet confidence of impeccable quality and
                timeless design.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                We reject the cycle of fast fashion in favor of thoughtfully
                crafted pieces designed to be worn and cherished for years. Each
                garment is an investment in lasting style, constructed from premium
                materials by skilled artisans.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our collections celebrate the beauty of minimalism and the power of
                restraint, proving that sophistication needs no embellishment.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5]"
            >
              <Image
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80"
                alt="Our Philosophy"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-zinc-950">
        <div className="max-w-screen-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display text-white mb-4">
              Our Values
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border border-white/10 p-8"
              >
                <h3 className="text-2xl font-display text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] lg:order-2"
            >
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="Craftsmanship"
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
              className="lg:order-1"
            >
              <h2 className="text-4xl lg:text-5xl font-display text-white mb-6">
                Uncompromising Craftsmanship
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Every Shaknown piece begins with careful selection of premium
                materials sourced from renowned mills around the world. From
                Italian silk to Japanese denim, we choose fabrics that embody our
                commitment to quality.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Our garments are then brought to life by skilled artisans who
                employ time-honored construction techniques, ensuring that each
                piece meets our exacting standards for durability and finish.
              </p>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">✓</span>
                  <span>Premium materials from the world&apos;s finest mills</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">✓</span>
                  <span>Traditional construction techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">✓</span>
                  <span>Meticulous quality control</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">✓</span>
                  <span>Designed to last seasons, not just a season</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-zinc-950">
        <div className="max-w-screen-xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-display text-white mb-6">
              Experience the Difference
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Discover how thoughtful design and exceptional craftsmanship come
              together in our collections
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/collections">
                <Button variant="primary" size="lg">
                  View Collections <ArrowRight size={16} className="ml-2 inline" />
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline" size="lg">
                  Shop All
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
