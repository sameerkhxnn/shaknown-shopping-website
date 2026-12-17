'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { LookbookProduct } from '@/lib/lookbook-data';

interface ColorSelectorProps {
  product: LookbookProduct;
  selectedSize: string;
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export default function ColorSelector({
  product,
  selectedSize,
  selectedColor,
  onColorChange,
}: ColorSelectorProps) {
  const isColorAvailable = (colorName: string) => {
    if (!selectedSize) return true; // Show all colors if no size selected yet
    return (product.stock[selectedSize]?.[colorName] || 0) > 0;
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-neutral-900">Color</h3>
        {selectedColor && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-sm text-neutral-500"
          >
            {selectedColor}
          </motion.span>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {product.colors.map((color) => {
          const isAvailable = isColorAvailable(color.name);
          const isSelected = selectedColor === color.name;

          return (
            <motion.button
              key={color.name}
              onClick={() => isAvailable && onColorChange(color.name)}
              disabled={!isAvailable}
              className={`relative group ${!isAvailable ? 'cursor-not-allowed' : ''}`}
              whileHover={isAvailable ? { scale: 1.1 } : {}}
              whileTap={isAvailable ? { scale: 0.9 } : {}}
              initial={false}
              animate={{
                scale: isSelected ? [1, 1.15, 1] : 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 25,
              }}
              aria-label={`${color.name} - ${isAvailable ? 'Available' : 'Out of stock'}`}
            >
              {/* Color Swatch */}
              <div
                className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                  isSelected
                    ? 'border-black shadow-lg'
                    : 'border-neutral-200 group-hover:border-neutral-400'
                } ${!isAvailable ? 'opacity-30' : ''}`}
                style={{ backgroundColor: color.hex }}
              >
                {/* Selected Checkmark */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 20,
                    }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div className="w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                      <Check className="w-4 h-4 text-black" strokeWidth={3} />
                    </div>
                  </motion.div>
                )}

                {/* Diagonal Line for Out of Stock */}
                {!isAvailable && (
                  <motion.div
                    initial={{ rotate: 0, opacity: 0 }}
                    animate={{ rotate: 45, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-full h-[2px] bg-neutral-400" />
                  </motion.div>
                )}
              </div>

              {/* Selection Ring Animation */}
              {isSelected && (
                <motion.div
                  layoutId="color-ring"
                  className="absolute inset-0 rounded-full border-2 border-black"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                  style={{ padding: '2px' }}
                />
              )}

              {/* Hover Ring */}
              {!isSelected && isAvailable && (
                <div className="absolute inset-0 rounded-full border-2 border-neutral-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              )}

              {/* Color Name Tooltip */}
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {color.name}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
