'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Check, ChevronLeft, ChevronRight, Ruler } from 'lucide-react';
import { MannequinOutfit } from '@/lib/mannequin-data';
import { useCartStore } from '@/store/cart-store';
import { useHasHydrated } from '@/hooks/useHasHydrated';

interface ProductDetailPanelProps {
  outfit: MannequinOutfit | null;
  onClose: () => void;
}

type ViewKey = 'front' | 'back' | 'detail';
type AddState = 'idle' | 'adding' | 'added';

const viewLabels: Record<ViewKey, string> = {
  front: 'Front',
  back: 'Back',
  detail: 'Detail',
};

export default function ProductDetailPanel({ outfit, onClose }: ProductDetailPanelProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [currentView, setCurrentView] = useState<ViewKey>('front');
  const [addState, setAddState] = useState<AddState>('idle');
  const [showMeasurements, setShowMeasurements] = useState(false);

  const hasHydrated = useHasHydrated();
  const addItem = useCartStore((s) => s.addItem);
  const storedCount = useCartStore((s) => s.getItemCount());
  const itemCount = hasHydrated ? storedCount : 0;

  // Reset state when outfit changes
  useEffect(() => {
    setSelectedSize('');
    setSelectedColor('');
    setCurrentView('front');
    setAddState('idle');
    setShowMeasurements(false);
  }, [outfit?.id]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!outfit) return null;

  const viewImages: Record<ViewKey, string> = {
    front: outfit.mannequinImage,
    back: outfit.mannequinImageAlt,
    detail: outfit.detailImage,
  };
  const views = Object.keys(viewLabels) as ViewKey[];

  const cycleView = (dir: 1 | -1) => {
    const idx = views.indexOf(currentView);
    setCurrentView(views[(idx + dir + views.length) % views.length]);
  };

  const isInStock = selectedSize && selectedColor
    ? (outfit.stock[selectedSize]?.[selectedColor] ?? 0) > 0
    : false;

  const stockCount = selectedSize && selectedColor
    ? (outfit.stock[selectedSize]?.[selectedColor] ?? 0)
    : 0;

  const isColorAvailable = (colorName: string) => {
    if (!selectedSize) return true;
    return (outfit.stock[selectedSize]?.[colorName] ?? 0) > 0;
  };

  const isSizeAvailable = (size: string) => {
    if (!selectedColor) return true;
    return (outfit.stock[size]?.[selectedColor] ?? 0) > 0;
  };

  const handleAddToBag = async () => {
    if (!selectedSize || !selectedColor || !isInStock || addState !== 'idle') return;
    setAddState('adding');
    await new Promise((r) => setTimeout(r, 350));

    // Map to Product-compatible shape for the existing cart store
    addItem(
      {
        id: outfit.id,
        name: outfit.name,
        slug: outfit.slug,
        price: outfit.price,
        description: outfit.description,
        images: [outfit.mannequinImage, outfit.mannequinImageAlt],
        category: outfit.category,
        collection: outfit.collection,
        sizes: outfit.sizes,
        colors: outfit.colors,
      },
      selectedSize,
      selectedColor,
    );

    setAddState('added');
    setTimeout(() => setAddState('idle'), 2200);
  };

  return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex"
      >
        {/* Blurred backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/70 backdrop-blur-xl"
          onClick={onClose}
        />

        {/* Panel */}
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 32, mass: 0.9 }}
          className="relative ml-auto w-full md:w-[92%] lg:w-[80%] xl:w-[72%] h-full
            bg-gradient-to-br from-neutral-950 via-neutral-900 to-zinc-950
            flex flex-col md:flex-row overflow-hidden shadow-2xl"
        >
          {/* Accent top line */}
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{ background: `linear-gradient(90deg, transparent, ${outfit.accentColor}80, transparent)` }}
          />

          {/* ── LEFT: Image Viewer ── */}
          <div className="relative w-full md:w-[52%] lg:w-[55%] h-[45vh] md:h-full flex-shrink-0 bg-black/40">
            {/* Image crossfade */}
            <AnimatePresence mode="wait">
              <motion.img
                key={`${outfit.id}-${currentView}`}
                src={viewImages[currentView]}
                alt={`${outfit.name} - ${viewLabels[currentView]}`}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </AnimatePresence>

            {/* Gradient on image */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-neutral-950/60 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none md:hidden" />

            {/* View toggle — pill */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10
              flex items-center bg-black/60 backdrop-blur-md border border-white/10 rounded-full p-1 gap-1">
              {views.map((v) => (
                <button
                  key={v}
                  onClick={() => setCurrentView(v)}
                  className={`px-3 h-7 rounded-full text-xs font-medium transition-all duration-200 ${
                    currentView === v
                      ? 'bg-white text-black'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {viewLabels[v]}
                </button>
              ))}
            </div>

            {/* Image prev/next arrows */}
            <button
              onClick={() => cycleView(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center
                text-white/60 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => cycleView(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center
                text-white/60 hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ── RIGHT: Product Info ── */}
          <div className="flex-1 overflow-y-auto overscroll-contain flex flex-col">
            {/* Close + cart count */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-10 py-5
              bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                  {outfit.collection}
                </span>
                <span className="w-px h-3 bg-white/20" />
                <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                  {outfit.category}
                </span>
              </div>
              <div className="flex items-center gap-4">
                {/* Cart indicator */}
                {itemCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-1.5 text-white/50 text-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{itemCount}</span>
                  </motion.div>
                )}
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/10
                    flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="px-6 md:px-10 py-8 flex flex-col gap-8">
              {/* Name + Price */}
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs uppercase tracking-[0.3em] mb-3 font-medium"
                  style={{ color: outfit.accentColor }}
                >
                  {outfit.tagline}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-3xl md:text-4xl font-light text-white leading-tight mb-4"
                >
                  {outfit.name}
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-baseline gap-3"
                >
                  <span className="text-2xl font-light text-white">
                    ${outfit.price.toLocaleString('en-US')}
                  </span>
                  {outfit.originalPrice && (
                    <span className="text-sm text-white/30 line-through">
                      ${outfit.originalPrice.toLocaleString('en-US')}
                    </span>
                  )}
                </motion.div>
              </div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22 }}
                className="text-sm text-white/55 leading-relaxed"
              >
                {outfit.description}
              </motion.p>

              {/* Fabric + Fit */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="grid grid-cols-2 gap-3"
              >
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
                  <p className="text-[10px] uppercase tracking-widest text-white/35 mb-1.5">Fabric</p>
                  <p className="text-sm text-white/80">{outfit.fabric}</p>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
                  <p className="text-[10px] uppercase tracking-widest text-white/35 mb-1.5">Fit</p>
                  <p className="text-sm text-white/80">{outfit.fit}</p>
                </div>
              </motion.div>

              {/* Color selector */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs uppercase tracking-widest text-white/50">Color</p>
                  {selectedColor && (
                    <motion.span
                      key={selectedColor}
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs text-white/60"
                    >
                      {selectedColor}
                    </motion.span>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  {outfit.colors.map((color) => {
                    const avail = isColorAvailable(color.name);
                    const active = selectedColor === color.name;
                    return (
                      <motion.button
                        key={color.name}
                        onClick={() => avail && setSelectedColor(color.name)}
                        disabled={!avail}
                        whileHover={avail ? { scale: 1.12 } : {}}
                        whileTap={avail ? { scale: 0.9 } : {}}
                        className={`relative w-9 h-9 rounded-full border-2 transition-all duration-200 ${
                          active ? 'border-white scale-110' : 'border-white/20'
                        } ${!avail ? 'opacity-25 cursor-not-allowed' : 'cursor-pointer'}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {active && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                            className="absolute inset-0 rounded-full flex items-center justify-center"
                          >
                            <Check
                              className="w-4 h-4 drop-shadow"
                              style={{ color: color.hex === '#0d0d0d' || color.hex === '#1a1a1a' ? '#fff' : '#000' }}
                              strokeWidth={3}
                            />
                          </motion.div>
                        )}
                        {!avail && (
                          <div className="absolute inset-0 rounded-full flex items-center justify-center">
                            <div className="w-full h-px bg-white/40 rotate-45" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Size selector */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.31 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs uppercase tracking-widest text-white/50">Size</p>
                  <button
                    onClick={() => setShowMeasurements(!showMeasurements)}
                    className="flex items-center gap-1 text-xs text-white/35 hover:text-white/70 transition-colors"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Measurements</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {outfit.sizes.map((size) => {
                    const avail = isSizeAvailable(size);
                    const active = selectedSize === size;
                    return (
                      <motion.button
                        key={size}
                        onClick={() => avail && setSelectedSize(size)}
                        disabled={!avail}
                        whileHover={avail ? { scale: 1.06 } : {}}
                        whileTap={avail ? { scale: 0.94 } : {}}
                        className={`relative min-w-[3.2rem] h-11 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                          active
                            ? 'bg-white text-black'
                            : avail
                            ? 'bg-white/[0.08] text-white/70 border border-white/[0.12] hover:border-white/30 hover:bg-white/[0.12]'
                            : 'bg-white/[0.03] text-white/20 border border-white/[0.08] cursor-not-allowed'
                        }`}
                      >
                        {/* layoutId indicator */}
                        {active && (
                          <motion.div
                            layoutId="size-bg"
                            className="absolute inset-0 bg-white rounded-xl"
                            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10">{size}</span>
                        {!avail && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[85%] h-px bg-white/15 -rotate-12" />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Measurements drawer */}
                <AnimatePresence>
                  {showMeasurements && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      className="overflow-hidden mt-4"
                    >
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {outfit.measurements.map((m) => (
                          <div key={m.label} className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
                            <p className="text-[10px] uppercase tracking-widest text-white/35 mb-1">{m.label}</p>
                            <p className="text-sm font-medium text-white/80">{m.value}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Product details list */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.34 }}
              >
                <p className="text-xs uppercase tracking-widest text-white/50 mb-3">Details</p>
                <ul className="space-y-2">
                  {outfit.details.map((d, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.34 + i * 0.04 }}
                      className="text-sm text-white/50 flex items-start gap-2"
                    >
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: outfit.accentColor }}
                      />
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Stock status */}
              <AnimatePresence>
                {selectedSize && selectedColor && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm"
                  >
                    {isInStock ? (
                      stockCount <= 4 ? (
                        <span className="text-amber-400">Only {stockCount} left in this size & color</span>
                      ) : (
                        <span className="text-emerald-400">In stock</span>
                      )
                    ) : (
                      <span className="text-red-400">Out of stock in this combination</span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Spacer for sticky button */}
              <div className="h-24" />
            </div>
          </div>

          {/* ── Sticky Add to Bag ── */}
          <div className="absolute bottom-0 right-0 w-full md:w-[48%] lg:w-[45%] xl:w-[44%]
            bg-neutral-950/90 backdrop-blur-md border-t border-white/[0.08] px-6 md:px-10 py-5">
            <motion.button
              onClick={handleAddToBag}
              disabled={!selectedSize || !selectedColor || !isInStock || addState !== 'idle'}
              whileHover={
                selectedSize && selectedColor && isInStock && addState === 'idle'
                  ? { scale: 1.02 }
                  : {}
              }
              whileTap={
                selectedSize && selectedColor && isInStock && addState === 'idle'
                  ? { scale: 0.98 }
                  : {}
              }
              animate={addState === 'added' ? { scale: [1, 1.04, 1] } : {}}
              className={`w-full h-14 rounded-full font-medium text-sm tracking-wide transition-all duration-300 relative overflow-hidden
                flex items-center justify-center gap-2
                ${addState === 'added'
                  ? 'bg-emerald-600 text-white'
                  : !selectedSize || !selectedColor
                  ? 'bg-white/[0.08] text-white/30 cursor-not-allowed border border-white/10'
                  : !isInStock
                  ? 'bg-white/5 text-white/25 cursor-not-allowed border border-white/[0.08]'
                  : 'bg-white text-black hover:bg-white/90'
                }`}
            >
              <AnimatePresence mode="wait">
                {addState === 'adding' && (
                  <motion.div
                    key="adding"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </motion.div>
                    <span>Adding…</span>
                  </motion.div>
                )}
                {addState === 'added' && (
                  <motion.div
                    key="added"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-5 h-5" strokeWidth={3} />
                    <span>Added to Bag</span>
                  </motion.div>
                )}
                {addState === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>
                      {!selectedSize || !selectedColor
                        ? 'Select Size & Color'
                        : !isInStock
                        ? 'Out of Stock'
                        : 'Add to Bag'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success ripple */}
              {addState === 'adding' && (
                <motion.div
                  className="absolute inset-0 bg-white/15"
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </motion.button>
          </div>

        </motion.div>
      </motion.div>
  );
}
