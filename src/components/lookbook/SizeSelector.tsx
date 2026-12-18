'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LookbookProduct } from '@/lib/lookbook-data';

interface SizeSelectorProps {
  product: LookbookProduct;
  selectedSize: string;
  selectedColor: string;
  onSizeChange: (size: string) => void;
}

export default function SizeSelector({
  product,
  selectedSize,
  selectedColor,
  onSizeChange,
}: SizeSelectorProps) {
  const isSizeAvailable = (size: string) => {
    if (!selectedColor) return true; // Show all sizes if no color selected yet
    return (product.stock[size]?.[selectedColor] || 0) > 0;
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-neutral-900">Size</h3>
        {selectedSize && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-sm text-neutral-500"
          >
            Selected: {selectedSize}
          </motion.span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {product.sizes.map((size) => {
          const isAvailable = isSizeAvailable(size);
          const isSelected = selectedSize === size;

          return (
            <motion.button
              key={size}
              onClick={() => isAvailable && onSizeChange(size)}
              disabled={!isAvailable}
              className={`relative min-w-[3.5rem] h-12 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${
                isSelected
                  ? 'bg-black text-white'
                  : isAvailable
                  ? 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                  : 'bg-neutral-50 text-neutral-300 cursor-not-allowed'
              }`}
              whileHover={isAvailable ? { scale: 1.05 } : {}}
              whileTap={isAvailable ? { scale: 0.95 } : {}}
              initial={false}
              animate={{
                scale: isSelected ? [1, 1.1, 1] : 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 25,
              }}
            >
              {/* Background Indicator */}
              {isSelected && (
                <motion.div
                  layoutId="size-indicator"
                  className="absolute inset-0 bg-black rounded-xl"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}

              {/* Size Label */}
              <span className="relative z-10">{size}</span>

              {/* Diagonal Line for Out of Stock */}
              {!isAvailable && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-full h-[1px] bg-neutral-300 rotate-[-25deg]" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Size Guide Link */}
      <Link
        href="/size-guide"
        className="inline-block mt-3 text-xs text-neutral-500 hover:text-neutral-900 underline underline-offset-2 transition-colors"
      >
        Size Guide
      </Link>
    </div>
  );
}
