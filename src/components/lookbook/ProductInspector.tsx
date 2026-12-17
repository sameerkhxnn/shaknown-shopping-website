'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler, Package } from 'lucide-react';
import { LookbookProduct } from '@/lib/lookbook-data';

interface ProductInspectorProps {
  product: LookbookProduct | null;
  isOpen: boolean;
  onClose: () => void;
  selectedSize: string;
  selectedColor: string;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
  onAddToBag: () => void;
  children?: React.ReactNode;
}

export default function ProductInspector({
  product,
  isOpen,
  onClose,
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
  onAddToBag,
  children,
}: ProductInspectorProps) {
  if (!product) return null;

  const isInStock = selectedSize && selectedColor 
    ? (product.stock[selectedSize]?.[selectedColor] || 0) > 0
    : false;

  const stockCount = selectedSize && selectedColor
    ? product.stock[selectedSize]?.[selectedColor] || 0
    : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Inspector Panel */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:bottom-8 md:max-w-2xl z-50 bg-white rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] md:max-h-[80vh] flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors group"
              aria-label="Close inspector"
            >
              <X className="w-5 h-5 text-neutral-800 group-hover:scale-110 transition-transform" />
            </button>

            {/* Scrollable Content */}
            <div className="overflow-y-auto overscroll-contain flex-1 px-6 md:px-8 pt-6 pb-32">
              {/* Header */}
              <div className="mb-6">
                <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  {product.category}
                </p>
                <h2 className="text-3xl md:text-4xl font-light text-neutral-900 mb-3">
                  {product.name}
                </h2>
                <p className="text-2xl font-light text-neutral-900">
                  ${product.price}
                </p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-neutral-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Fabric & Fit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-neutral-50 rounded-2xl p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <Package className="w-5 h-5 text-neutral-700 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-medium text-neutral-900 mb-1">
                        Fabric
                      </h3>
                      <p className="text-sm text-neutral-600">{product.fabric}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-50 rounded-2xl p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <Ruler className="w-5 h-5 text-neutral-700 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-medium text-neutral-900 mb-1">
                        Fit
                      </h3>
                      <p className="text-sm text-neutral-600">{product.fit}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Measurements */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-neutral-900 mb-4">
                  Measurements
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(product.measurements).map(([key, value]) => (
                    <div
                      key={key}
                      className="bg-neutral-50 rounded-xl px-4 py-3"
                    >
                      <p className="text-xs uppercase tracking-wider text-neutral-500 mb-1">
                        {key}
                      </p>
                      <p className="text-sm font-medium text-neutral-900">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Details */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-neutral-900 mb-4">
                  Details
                </h3>
                <ul className="space-y-2">
                  {product.details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="text-sm text-neutral-600 flex items-start gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-neutral-400 mt-2 flex-shrink-0" />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Size & Color Selection - Rendered from parent */}
              {children}

              {/* Stock Indicator */}
              {selectedSize && selectedColor && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  {isInStock ? (
                    <p className="text-sm text-neutral-600">
                      {stockCount <= 5 ? (
                        <span className="text-amber-600 font-medium">
                          Only {stockCount} left in stock
                        </span>
                      ) : (
                        <span className="text-green-600 font-medium">
                          In stock
                        </span>
                      )}
                    </p>
                  ) : (
                    <p className="text-sm text-red-600 font-medium">
                      Out of stock
                    </p>
                  )}
                </motion.div>
              )}
            </div>

            {/* Fixed Bottom - Add to Bag */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-6">
              <button
                onClick={onAddToBag}
                disabled={!selectedSize || !selectedColor || !isInStock}
                className="w-full h-14 bg-black text-white rounded-full font-medium hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                {!selectedSize || !selectedColor
                  ? 'Select Size & Color'
                  : !isInStock
                  ? 'Out of Stock'
                  : 'Add to Bag'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
