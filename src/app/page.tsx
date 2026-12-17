'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MoveRight } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import ImageReveal from '@/components/ui/ImageReveal';
import Button from '@/components/ui/Button';
import Spatial3DCollection from '@/components/3d-collection/Spatial3DCollection';
import { products, collections } from '@/lib/data';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const newProducts = products.filter((p) => p.new).slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero parallax
      gsap.to('.hero-image', {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Hero text entrance
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.from('.hero-subtitle', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.9,
      });

      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 1.2,
      });

      // Marquee scroll speed (seamless loop over 2 identical halves)
      gsap.to('.marquee-track', {
        xPercent: -50,
        ease: 'none',
        repeat: -1,
        duration: 24,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black">
      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=90"
            alt="Shaknown Hero"
            fill
            className="object-cover hero-image"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Top rule */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            {/* Eyebrow */}
            <p className="text-[10px] uppercase tracking-[0.5em] text-white/60 mb-8">
              New Season · 2025 Collection
            </p>

            <h1 className="hero-title font-display text-white mb-6 leading-[0.88]">
              <span className="block text-5xl md:text-7xl lg:text-9xl tracking-tight">
                Timeless
              </span>
              <span className="block text-5xl md:text-7xl lg:text-9xl tracking-tight italic">
                Elegance
              </span>
            </h1>

            <p className="hero-subtitle text-base md:text-xl text-white/60 mb-12 max-w-xl mx-auto leading-relaxed">
              Premium fashion pieces crafted for those who define their own aesthetic.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" variant="primary">
                  Shop Collection
                </Button>
              </Link>
              <Link href="/3d-collection">
                <Button size="lg" variant="outline">
                  3D Showroom
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          MARQUEE TICKER
      ═══════════════════════════════════════ */}
      <div className="border-y border-white/[0.08] py-4 overflow-hidden bg-zinc-950">
        <div className="marquee-track flex w-max text-[11px] uppercase tracking-[0.4em] text-white/30 font-medium">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-12 pr-12">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="flex items-center gap-12 whitespace-nowrap">
                  <span>Premium Quality</span>
                  <span className="text-white/10">◆</span>
                  <span>Timeless Design</span>
                  <span className="text-white/10">◆</span>
                  <span>Shaknown</span>
                  <span className="text-white/10">◆</span>
                  <span>New Collection</span>
                  <span className="text-white/10">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          BRAND STORY
      ═══════════════════════════════════════ */}
      <section className="py-24 lg:py-40 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-6">
                Our Philosophy
              </p>
              <h2 className="text-4xl lg:text-6xl font-display text-white mb-8 leading-[0.95]">
                Where Craftsmanship
                <br />
                Meets Vision
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Shaknown represents a new paradigm in luxury fashion. Rooted in
                the belief that true elegance transcends trends, residing in
                quality of materials and timelessness of design.
              </p>
              <p className="text-gray-500 text-base mb-10 leading-relaxed">
                Each piece is thoughtfully designed to become a permanent fixture
                in your wardrobe — crafted to be worn and cherished for years.
              </p>
              <Link href="/about">
                <Button variant="outline">
                  Our Story <ArrowRight size={16} className="ml-2 inline" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative aspect-[3/4]"
            >
              <ImageReveal
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                alt="Brand Story"
                className="w-full h-full"
              />
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-white/[0.08] pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PRODUCTS
      ═══════════════════════════════════════ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-zinc-950">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-3">
                Handpicked
              </p>
              <h2 className="text-4xl lg:text-5xl font-display text-white">
                Featured Selection
              </h2>
            </div>
            <Link href="/shop" className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-widest">
              View All <MoveRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          3D SPATIAL COLLECTION (INTEGRATED)
      ═══════════════════════════════════════ */}
      <Spatial3DCollection />

      {/* ═══════════════════════════════════════
          COLLECTIONS SHOWCASE
      ═══════════════════════════════════════ */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-4">
              Curated
            </p>
            <h2 className="text-4xl lg:text-5xl font-display text-white mb-4">
              Our Collections
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Collections that embody our design philosophy
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className="relative aspect-[4/5] overflow-hidden"
                >
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  {/* Hover color overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-3">
                      Collection
                    </p>
                    <h3 className="text-3xl lg:text-4xl font-display text-white mb-3">
                      {collection.name}
                    </h3>
                    <p className="text-gray-400 mb-6 max-w-xs text-sm leading-relaxed">
                      {collection.description.slice(0, 80)}…
                    </p>
                    <span className="inline-flex items-center text-white text-xs tracking-widest uppercase border-b border-white/40 pb-1 group-hover:border-white transition-colors">
                      Explore
                      <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NEW ARRIVALS
      ═══════════════════════════════════════ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-zinc-950">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-4">Just In</p>
            <h2 className="text-4xl lg:text-5xl font-display text-white mb-4">
              New Arrivals
            </h2>
            <p className="text-gray-500 text-lg">Fresh additions to elevate your wardrobe</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {newProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          EDITORIAL FULLSCREEN SECTION
      ═══════════════════════════════════════ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&q=80"
            alt="Editorial"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <p className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-8">
            Editorial · Season 2025
          </p>
          <h2 className="text-5xl lg:text-8xl font-display text-white mb-6 leading-[0.9]">
            Style Beyond
            <br />
            <span className="italic">Seasons</span>
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-md mx-auto">
            Investment pieces designed to transcend the ephemeral
          </p>
          <Link href="/collections">
            <Button size="lg" variant="primary">
              Explore Now
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
