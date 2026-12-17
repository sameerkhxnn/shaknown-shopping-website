'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  ShoppingCart,
  Check,
  ArrowUpRight,
  RotateCcw,
  Minus,
  Plus,
  Package,
  RefreshCw,
  Shield,
} from 'lucide-react';
import Link from 'next/link';
import { TShirtProduct } from '@/lib/3d-collection-data';
import { useCartStore } from '@/store/cart-store';
import SizeGuideModal from '@/components/ui/SizeGuideModal';

interface ProductDetailsPanelProps {
  product: TShirtProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

type ViewSide = 'front' | 'back';

export default function ProductDetailsPanel({
  product,
  isOpen,
  onClose,
}: ProductDetailsPanelProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [viewSide, setViewSide] = useState<ViewSide>('front');
  const [isFlipping, setIsFlipping] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const flipTimersRef = useRef<number[]>([]);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    if (product) {
      setSelectedSize('');
      setSelectedColor(product.colors[0]?.name ?? '');
      setViewSide('front');
      setIsFlipping(false);
      setQuantity(1);
      setAddedToCart(false);
      setSizeError(false);
    }
  }, [product]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const timers = flipTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSizeGuideOpen) onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isSizeGuideOpen, onClose]);

  const flipCard = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    const t1 = window.setTimeout(() => {
      setViewSide((v) => (v === 'front' ? 'back' : 'front'));
      const t2 = window.setTimeout(() => setIsFlipping(false), 240);
      flipTimersRef.current.push(t2);
    }, 180);
    flipTimersRef.current.push(t1);
  }, [isFlipping]);

  const handleAddToCart = useCallback(() => {
    if (!selectedSize) {
      setSizeError(true);
      window.setTimeout(() => setSizeError(false), 1800);
      return;
    }
    if (!product) return;

    const colorName = selectedColor || product.colors[0]?.name || 'Default';
    const cartProduct = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      description: product.description,
      images: [product.images.front, product.images.back],
      category: 'tops',
      sizes: product.sizes,
      colors: product.colors.map((c) => ({ name: c.name, hex: c.hex })),
    };

    for (let i = 0; i < quantity; i++) {
      addItem(cartProduct, selectedSize, colorName);
    }

    setAddedToCart(true);
    window.setTimeout(() => setAddedToCart(false), 2500);
  }, [selectedSize, selectedColor, product, quantity, addItem]);

  if (!product) return null;

  const activeColor =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];
  const currentImage =
    viewSide === 'front' ? product.images.front : product.images.back;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="fixed inset-0 z-40"
              style={{
                background: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(12px)',
              }}
              onClick={onClose}
              aria-hidden="true"
            />

            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label={`Product details: ${product.name}`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 38,
                mass: 0.8,
              }}
              className="fixed right-0 top-0 bottom-0 z-50 flex flex-col w-full max-w-[560px] overflow-y-auto overflow-x-hidden"
              style={{
                background: 'linear-gradient(180deg, #0d0d0d 0%, #0a0a0a 100%)',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* Sticky Header */}
              <div
                className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
                style={{
                  background: 'rgba(10,10,10,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: activeColor?.hex ?? '#fff' }}
                  />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.35em] text-purple-400/70 leading-none mb-0.5">
                      3D Showroom
                    </p>
                    <h2 className="text-white text-sm font-semibold truncate max-w-[240px]">
                      {product.name}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="group w-9 h-9 flex items-center justify-center rounded-full transition-all border border-white/10 bg-white/[0.03] hover:border-white/30"
                  aria-label="Close panel"
                >
                  <X
                    size={15}
                    className="text-white/60 group-hover:text-white group-hover:rotate-90 transition-all duration-200"
                  />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 px-6 pb-4 space-y-6 mt-5">
                {/* Image Viewer with 3D Flip */}
                <div className="relative">
                  <button
                    onClick={flipCard}
                    className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/70 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 group transition-all hover:border-white/40"
                    aria-label={`Show ${viewSide === 'front' ? 'back' : 'front'} view`}
                  >
                    <RotateCcw
                      size={11}
                      className="text-white/70 group-hover:text-white group-hover:-rotate-180 transition-transform duration-500"
                    />
                    <span className="text-[9px] uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                      Flip
                    </span>
                  </button>

                  <div
                    className="relative w-full rounded-xl overflow-hidden"
                    style={{ aspectRatio: '4/5', perspective: '1000px' }}
                  >
                    <motion.div
                      animate={{ rotateY: isFlipping ? 90 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeIn' }}
                      style={{
                        width: '100%',
                        height: '100%',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <div className="relative w-full h-full bg-zinc-900">
                        <Image
                          src={currentImage}
                          alt={`${product.name} — ${viewSide === 'front' ? 'Front' : 'Back'} View`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 560px"
                          priority
                        />

                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                          <span className="text-[9px] uppercase tracking-widest text-white/80 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                            {viewSide === 'front' ? 'Front View' : 'Back View'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Thumbnails */}
                  <div className="flex gap-2 mt-3">
                    {(['front', 'back'] as ViewSide[]).map((side) => (
                      <button
                        key={side}
                        onClick={() => setViewSide(side)}
                        className="relative flex-1 rounded-lg overflow-hidden transition-all duration-200"
                        style={{
                          aspectRatio: '1/1',
                          border:
                            viewSide === side
                              ? '1.5px solid rgba(255,255,255,0.8)'
                              : '1.5px solid rgba(255,255,255,0.1)',
                          opacity: viewSide === side ? 1 : 0.5,
                          transform: viewSide === side ? 'scale(1.02)' : 'scale(1)',
                        }}
                        aria-label={`${side} view`}
                      >
                        <Image
                          src={
                            side === 'front'
                              ? product.images.front
                              : product.images.back
                          }
                          alt={`${side} view`}
                          fill
                          className="object-cover"
                          sizes="100px"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 py-0.5">
                          <span className="block text-center text-white text-[8px] uppercase tracking-wider">
                            {side}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Identity */}
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500 mb-1">
                    {product.category}
                  </p>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-white font-display text-2xl leading-tight">
                      {product.name}
                    </h3>
                    <div className="text-right flex-shrink-0">
                      <span className="text-white font-bold text-2xl">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="block text-gray-500 text-xs line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">
                    {product.description}
                  </p>
                </div>

                {/* Color Selection */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-3">
                    Color:{' '}
                    <span className="text-white">
                      {selectedColor || product.colors[0]?.name}
                    </span>
                  </label>
                  <div className="flex gap-3 flex-wrap">
                    {product.colors.map((color) => {
                      const isSelected =
                        selectedColor === color.name ||
                        (!selectedColor && color === product.colors[0]);
                      return (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          title={color.name}
                          className="relative transition-all duration-200"
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: '50%',
                            backgroundColor: color.hex,
                            border: isSelected
                              ? '2px solid rgba(255,255,255,0.9)'
                              : '2px solid rgba(255,255,255,0.15)',
                            transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                            boxShadow: isSelected
                              ? '0 0 0 3px rgba(255,255,255,0.12), 0 4px 12px rgba(0,0,0,0.6)'
                              : 'none',
                          }}
                          aria-label={color.name}
                          aria-pressed={isSelected}
                        >
                          {isSelected && (
                            <Check
                              size={12}
                              className="absolute inset-0 m-auto"
                              style={{
                                color:
                                  color.textColor ??
                                  (color.hex === '#FAFAFA' ||
                                  color.hex === '#FFFFFF' ||
                                  color.hex === '#FFFDD0'
                                    ? '#000'
                                    : '#fff'),
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label
                      className="text-[10px] uppercase tracking-widest transition-colors duration-300"
                      style={{
                        color: sizeError ? '#f87171' : 'rgba(156,163,175,1)',
                      }}
                    >
                      {sizeError
                        ? 'Please select a size to continue'
                        : `Size: ${selectedSize || '—'}`}
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-[9px] text-gray-500 hover:text-white transition-colors uppercase tracking-widest underline underline-offset-2"
                    >
                      Size Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          key={size}
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          className="py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-200"
                          style={{
                            background: isSelected
                              ? '#fff'
                              : sizeError
                              ? 'rgba(239,68,68,0.08)'
                              : 'rgba(255,255,255,0.04)',
                            color: isSelected
                              ? '#000'
                              : sizeError
                              ? '#f87171'
                              : '#fff',
                            border: isSelected
                              ? '1.5px solid #fff'
                              : sizeError
                              ? '1.5px solid rgba(239,68,68,0.3)'
                              : '1.5px solid rgba(255,255,255,0.1)',
                          }}
                          aria-pressed={isSelected}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-3">
                    Quantity
                  </label>
                  <div className="inline-flex items-center border border-white/10 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-white text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                {product.details && (
                  <div className="rounded-xl p-4 space-y-2 bg-white/[0.025] border border-white/[0.06]">
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-3">
                      Product Details
                    </p>
                    {product.details.map((detail, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-white/25 mt-0.5 flex-shrink-0">
                          ◆
                        </span>
                        <span className="text-gray-400 text-xs leading-relaxed">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Service Icons */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: Package, label: 'Free\nShipping', note: 'over $200' },
                    { icon: RefreshCw, label: 'Free\nReturns', note: '30 days' },
                    { icon: Shield, label: 'Secure\nCheckout', note: 'SSL encrypted' },
                  ].map(({ icon: Icon, label, note }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center text-center p-3 rounded-xl bg-white/[0.025] border border-white/[0.05]"
                    >
                      <Icon size={14} className="text-white/50 mb-1.5" />
                      <span className="text-[9px] text-white/70 leading-tight whitespace-pre-line">
                        {label}
                      </span>
                      <span className="text-[8px] text-gray-500 mt-0.5">
                        {note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sticky Footer CTA */}
              <div
                className="sticky bottom-0 px-6 py-5 space-y-3"
                style={{
                  background: 'rgba(10,10,10,0.97)',
                  backdropFilter: 'blur(20px)',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                    Total
                  </span>
                  <span className="text-white font-bold text-lg">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-xl text-sm font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-3 transition-all duration-300"
                  style={{
                    background: addedToCart ? '#16a34a' : '#ffffff',
                    color: addedToCart ? '#fff' : '#000',
                  }}
                >
                  <AnimatePresence mode="wait">
                    {addedToCart ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-2"
                      >
                        <Check size={18} />
                        Added to Cart!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <Link
                  href={`/shop/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 w-full py-3 rounded-xl text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/25 transition-all group"
                >
                  View Full Product Page
                  <ArrowUpRight
                    size={12}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </>
  );
}
