'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Info } from 'lucide-react';
import Link from 'next/link';
import { lookbookProducts } from '@/lib/lookbook-data';
import SpatialRack from '@/components/lookbook/SpatialRack';
import ProductInspector from '@/components/lookbook/ProductInspector';
import ViewToggle from '@/components/lookbook/ViewToggle';
import SizeSelector from '@/components/lookbook/SizeSelector';
import ColorSelector from '@/components/lookbook/ColorSelector';
import AddToBagButton, { CartBadge } from '@/components/lookbook/AddToBagButton';
import { useCartStore } from '@/store/cart-store';

export default function LookbookPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [currentView, setCurrentView] = useState<'front' | 'back' | 'detail'>('front');
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const activeProduct = lookbookProducts[activeIndex];

  // Reset selections when product changes
  const handleIndexChange = (newIndex: number) => {
    setActiveIndex(newIndex);
    setSelectedSize('');
    setSelectedColor('');
    setIsInspectorOpen(false);
  };

  const handleAddToBag = () => {
    if (!selectedSize || !selectedColor) return;

    // The AddToBagButton component handles the actual cart addition
    // This is just for any additional logic if needed
  };

  const handleAddSuccess = () => {
    // Optional: Close inspector after adding to bag
    setTimeout(() => {
      setIsInspectorOpen(false);
      setSelectedSize('');
      setSelectedColor('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Shop</span>
          </Link>

          <div className="flex items-center gap-4">
            <h1 className="text-lg md:text-xl font-light tracking-wide">
              Spatial Lookbook
            </h1>
          </div>

          <Link
            href="/cart"
            className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all group"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <CartBadge />
          </Link>
        </div>
      </header>

      {/* View Toggle */}
      <ViewToggle currentView={currentView} onViewChange={setCurrentView} />

      {/* Main Content - Spatial Rack */}
      <main className="relative h-screen pt-16">
        <SpatialRack
          products={lookbookProducts}
          activeIndex={activeIndex}
          onIndexChange={handleIndexChange}
          currentView={currentView}
        />

        {/* Product Quick Info Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-32 md:bottom-24 left-1/2 -translate-x-1/2 z-20 max-w-md mx-auto px-4"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
            <p className="text-xs uppercase tracking-wider text-white/60 mb-2">
              {activeProduct.category}
            </p>
            <h2 className="text-2xl md:text-3xl font-light mb-2">
              {activeProduct.name}
            </h2>
            <p className="text-xl font-light text-white/90 mb-4">
              ${activeProduct.price}
            </p>

            <button
              onClick={() => setIsInspectorOpen(true)}
              className="w-full h-12 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-all flex items-center justify-center gap-2 group"
            >
              <Info className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>View Details & Buy</span>
            </button>
          </div>
        </motion.div>

        {/* Keyboard Shortcuts Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="hidden md:block fixed bottom-8 left-8 z-20 text-white/40 text-xs"
        >
          <p>Use ← → arrow keys to navigate</p>
        </motion.div>
      </main>

      {/* Product Inspector Modal */}
      <ProductInspector
        product={activeProduct}
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        selectedSize={selectedSize}
        selectedColor={selectedColor}
        onSizeChange={setSelectedSize}
        onColorChange={setSelectedColor}
        onAddToBag={handleAddToBag}
      >
        {/* Size & Color Selectors */}
        <div className="mb-6">
          <SizeSelector
            product={activeProduct}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onSizeChange={setSelectedSize}
          />
          
          <ColorSelector
            product={activeProduct}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
          />
        </div>

        {/* Add to Bag Button */}
        <div className="mb-6">
          <AddToBagButton
            product={activeProduct}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            disabled={!selectedSize || !selectedColor}
            onSuccess={handleAddSuccess}
          />
        </div>
      </ProductInspector>

      {/* Prefers Reduced Motion Support */}
      <style jsx global>{`
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
