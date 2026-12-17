'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, Menu, X, ArrowDown, Instagram, Mail } from 'lucide-react';
import Link from 'next/link';
import HorizontalCarousel from '@/components/carousel/HorizontalCarousel';
import ProductDetailPanel from '@/components/carousel/ProductDetailPanel';
import { mannequinOutfits, MannequinOutfit } from '@/lib/mannequin-data';
import { useCartStore } from '@/store/cart-store';

// ─── Featured grid items (subset of outfits) ───────────────────────────────
const featuredItems = mannequinOutfits.slice(0, 6);

export default function HomePage() {
  const [selectedOutfit, setSelectedOutfit] = useState<MannequinOutfit | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const itemCount = useCartStore((s) => s.getItemCount());

  // Header becomes opaque on scroll
  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hero parallax
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'var(--font-inter)' }}>

      {/* ═══════════════════════════════════════════════
          STICKY HEADER
      ═══════════════════════════════════════════════ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-5 md:px-10 transition-all duration-500 ${
          headerScrolled
            ? 'bg-black/90 backdrop-blur-md border-b border-white/8'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <Link href="/" className="text-white text-lg md:text-xl font-light tracking-[0.35em] uppercase hover:opacity-70 transition-opacity">
          Shaknown
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { href: '/shop', label: 'Shop' },
            { href: '/collections', label: 'Collections' },
            { href: '/lookbook', label: 'Lookbook' },
            { href: '/about', label: 'About' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-white/50 hover:text-white text-sm tracking-wider transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative w-9 h-9 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-white text-black
                    text-[9px] font-bold rounded-full flex items-center justify-center px-1"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white transition-colors md:hidden"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════
          MOBILE DRAWER NAV
      ═══════════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 h-full w-[280px] z-50 bg-neutral-950
                border-l border-white/8 flex flex-col pt-6 pb-8 px-7"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="text-white text-lg font-light tracking-widest uppercase">Menu</span>
                <button onClick={() => setMenuOpen(false)} className="text-white/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-0">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/shop', label: 'Shop' },
                  { href: '/collections', label: 'Collections' },
                  { href: '/lookbook', label: 'Lookbook' },
                  { href: '/about', label: 'About' },
                  { href: '/cart', label: `Cart${itemCount > 0 ? ` (${itemCount})` : ''}` },
                ].map(({ href, label }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-4 text-xl font-light text-white/70 hover:text-white
                        border-b border-white/5 transition-colors"
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="text-white/30 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="mailto:hello@shaknown.com"
                  className="text-white/30 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Background image with parallax */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 scale-110"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1400&q=85"
            alt="Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </motion.div>

        {/* Hero text */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-2xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-white/40 mb-6"
          >
            SS 2025 Collection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="text-5xl sm:text-6xl md:text-8xl font-light tracking-tight leading-none mb-8"
          >
            Shaknown
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="text-white/50 text-sm md:text-base font-light leading-relaxed mb-10 max-w-sm mx-auto"
          >
            Minimal luxury for the modern wardrobe. Scroll to explore the collection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 items-center justify-center"
          >
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 h-12 bg-white text-black rounded-full text-sm font-medium
                hover:bg-white/90 active:bg-white/80 transition-colors flex items-center justify-center"
            >
              Shop Now
            </Link>
            <button
              onClick={() => {
                document.getElementById('carousel-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 h-12 border border-white/25 rounded-full text-sm font-medium text-white/70
                hover:border-white/50 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              Explore Looks
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-white/0 via-white/40 to-white/0"
          />
          <p className="text-white/25 text-[9px] uppercase tracking-[0.4em]">Scroll</p>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          CAROUSEL SECTION
      ═══════════════════════════════════════════════ */}
      <section id="carousel-section" className="relative py-12 md:py-20 overflow-hidden">
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '180px',
          }}
        />

        {/* Section header */}
        <div className="px-5 md:px-10 mb-8 md:mb-12 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-2">
              Drag or swipe to browse
            </p>
            <h2 className="text-2xl md:text-4xl font-light">The Collection</h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* The carousel — no wheel hijacking */}
        <HorizontalCarousel
          outfits={mannequinOutfits}
          onOutfitClick={setSelectedOutfit}
        />

        {/* Mobile "view all" */}
        <div className="mt-8 px-5 md:hidden">
          <Link
            href="/shop"
            className="flex items-center justify-center gap-2 w-full h-12 border border-white/15 rounded-full
              text-sm text-white/50 hover:text-white hover:border-white/30 transition-colors"
          >
            View All Pieces
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          EDITORIAL GRID SECTION
      ═══════════════════════════════════════════════ */}
      <section className="px-5 md:px-10 py-16 md:py-24">
        <div className="mb-10 md:mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-2">Featured Pieces</p>
          <h2 className="text-2xl md:text-4xl font-light">Curated for You</h2>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {featuredItems.map((outfit, i) => (
            <motion.div
              key={outfit.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onClick={() => setSelectedOutfit(outfit)}
              className="group cursor-pointer"
            >
              <div className={`relative overflow-hidden rounded-2xl bg-neutral-900 ${
                i === 0 ? 'col-span-2 md:col-span-1 aspect-[3/4]' : 'aspect-[3/4]'
              }`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={outfit.mannequinImage}
                  alt={outfit.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700
                    group-hover:scale-105"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Info */}
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-white/50 text-[10px] uppercase tracking-wider mb-1">
                    {outfit.category}
                  </p>
                  <p className="text-white text-sm md:text-base font-light leading-tight">
                    {outfit.name}
                  </p>
                  <p className="text-white/60 text-sm mt-1">${outfit.price.toLocaleString()}</p>
                </div>

                {/* New badge */}
                {outfit.isNew && (
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] uppercase tracking-widest bg-white text-black px-2 py-0.5 rounded-full font-semibold">
                      New
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-10 md:mt-14 flex justify-center">
          <Link
            href="/shop"
            className="px-10 h-13 md:h-14 bg-white text-black rounded-full text-sm font-medium
              hover:bg-white/90 active:scale-95 transition-all flex items-center justify-center"
          >
            Shop the Full Collection
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          BRAND STATEMENT SECTION
      ═══════════════════════════════════════════════ */}
      <section className="px-5 md:px-10 py-16 md:py-28 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl font-light leading-snug text-white/80 mb-6"
          >
            &ldquo;Clothing is the architecture of the self — build it deliberately.&rdquo;
          </motion.blockquote>
          <p className="text-white/30 text-sm uppercase tracking-widest">— Shaknown Studio</p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          COLLECTIONS STRIP
      ═══════════════════════════════════════════════ */}
      <section className="px-5 md:px-10 py-12 md:py-20 border-t border-white/5">
        <div className="mb-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-2">By Category</p>
          <h2 className="text-2xl md:text-3xl font-light">Explore Collections</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { label: 'Outerwear', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', href: '/collections' },
            { label: 'Tops', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', href: '/collections' },
            { label: 'Bottoms', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80', href: '/collections' },
            { label: 'Essentials', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', href: '/collections' },
          ].map(({ label, img, href }) => (
            <Link key={label} href={href} className="group relative aspect-square rounded-2xl overflow-hidden bg-neutral-900 block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt={label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/0" />
              <p className="absolute bottom-4 left-4 text-white text-sm md:text-base font-light">{label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          NEWSLETTER SECTION
      ═══════════════════════════════════════════════ */}
      <section className="px-5 md:px-10 py-16 md:py-24 border-t border-white/5">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4">Stay updated</p>
          <h2 className="text-2xl md:text-3xl font-light mb-4">Join the Edit</h2>
          <p className="text-white/40 text-sm mb-8">
            Early access, new arrivals and curated editorial content — delivered quietly.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 h-12 px-5 bg-white/5 border border-white/15 rounded-full text-sm text-white
                placeholder:text-white/25 focus:outline-none focus:border-white/40 transition-colors"
            />
            <button
              type="submit"
              className="h-12 px-7 bg-white text-black rounded-full text-sm font-medium
                hover:bg-white/90 active:scale-95 transition-all whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <footer className="border-t border-white/8 px-5 md:px-10 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-white text-lg font-light tracking-[0.3em] uppercase mb-3">Shaknown</p>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Minimal luxury crafted for the modern wardrobe.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-4">Shop</p>
            <ul className="space-y-2.5">
              {['New Arrivals', 'All Pieces', 'Collections', 'Sale'].map((l) => (
                <li key={l}>
                  <Link href="/shop" className="text-white/35 text-sm hover:text-white transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-4">Info</p>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Size Guide', href: '/size-guide' },
                { label: 'Shipping', href: '/shipping' },
                { label: 'Returns', href: '/shipping' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/35 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-4">Connect</p>
            <ul className="space-y-2.5">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="text-white/35 text-sm hover:text-white transition-colors flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-white/35 text-sm hover:text-white transition-colors flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-white/5">
          <p className="text-white/20 text-xs">© 2025 Shaknown. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-white/20 text-xs hover:text-white/50 transition-colors">Privacy</Link>
            <Link href="/terms" className="text-white/20 text-xs hover:text-white/50 transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════
          PRODUCT DETAIL PANEL (overlay)
      ═══════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedOutfit && (
          <ProductDetailPanel
            outfit={selectedOutfit}
            onClose={() => setSelectedOutfit(null)}
          />
        )}
      </AnimatePresence>

      {/* prefers-reduced-motion */}
      <style jsx global>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
