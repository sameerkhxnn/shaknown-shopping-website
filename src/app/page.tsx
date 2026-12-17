'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import Link from 'next/link';
import HorizontalCarousel from '@/components/carousel/HorizontalCarousel';
import ProductDetailPanel from '@/components/carousel/ProductDetailPanel';
import { mannequinOutfits, MannequinOutfit } from '@/lib/mannequin-data';
import { useCartStore } from '@/store/cart-store';

export default function HomePage() {
  const [selectedOutfit, setSelectedOutfit] = useState<MannequinOutfit | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());

  const handleOutfitClick = (outfit: MannequinOutfit) => {
    setSelectedOutfit(outfit);
  };

  const handleClosePanel = () => {
    setSelectedOutfit(null);
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden" style={{ fontFamily: 'var(--font-inter)' }}>

      {/* ── Cinematic background ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* deep grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />
        {/* radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,black_100%)]" />
      </div>

      {/* ── Top Bar ── */}
      <header className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 h-16">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <h1 className="text-white text-xl md:text-2xl font-light tracking-[0.3em] uppercase">
            Shaknown
          </h1>
        </motion.div>

        {/* Center — collection label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="hidden md:block absolute left-1/2 -translate-x-1/2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">
            SS 2025 Collection
          </span>
        </motion.div>

        {/* Right — cart + menu */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="flex items-center gap-4"
        >
          {/* Cart */}
          <Link
            href="/cart"
            className="relative w-10 h-10 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm
              flex items-center justify-center text-white/60 hover:text-white hover:border-white/30
              hover:bg-white/12 transition-all group"
            aria-label="Cart"
          >
            <ShoppingBag className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-white text-black
                    text-[9px] font-semibold rounded-full flex items-center justify-center px-1"
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm
              flex items-center justify-center text-white/60 hover:text-white hover:border-white/30
              hover:bg-white/12 transition-all"
            aria-label="Menu"
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </header>

      {/* ── Slide-out Nav Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm"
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
              className="absolute top-0 right-0 h-full w-72 z-40 bg-neutral-950/95 backdrop-blur-xl
                border-l border-white/8 flex flex-col pt-20 pb-10 px-8"
            >
              <div className="flex flex-col gap-1">
                {[
                  { href: '/', label: 'Lookbook', sub: 'SS 2025' },
                  { href: '/shop', label: 'Shop', sub: 'All pieces' },
                  { href: '/collections', label: 'Collections', sub: 'Noir · Essentials' },
                  { href: '/lookbook', label: 'Spatial Rack', sub: 'Interactive' },
                  { href: '/about', label: 'About', sub: 'Our story' },
                  { href: '/cart', label: 'Cart', sub: itemCount > 0 ? `${itemCount} items` : 'Empty' },
                ].map(({ href, label, sub }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-4 border-b border-white/5
                        text-white/70 hover:text-white group transition-colors"
                    >
                      <span className="text-lg font-light">{label}</span>
                      <span className="text-xs text-white/25 group-hover:text-white/50 transition-colors">
                        {sub}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
                  © 2025 Shaknown
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* ── 3D Carousel — the full experience ── */}
      <div className="absolute inset-0 pt-16">
        <HorizontalCarousel
          outfits={mannequinOutfits}
          onOutfitClick={handleOutfitClick}
        />
      </div>

      {/* ── Intro text overlay — fades out after entry ── */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 2.5, duration: 1.2 }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-[11px] uppercase tracking-[0.5em] text-white/40"
        >
          Scroll or drag to explore
        </motion.p>
      </motion.div>

      {/* ── Product Detail Panel ── */}
      <AnimatePresence>
        {selectedOutfit && (
          <ProductDetailPanel
            outfit={selectedOutfit}
            onClose={handleClosePanel}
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
