'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { LookbookProduct } from '@/lib/lookbook-data';

interface AddToBagButtonProps {
  product: LookbookProduct;
  selectedSize: string;
  selectedColor: string;
  disabled?: boolean;
  onSuccess?: () => void;
}

type ButtonState = 'idle' | 'adding' | 'added';

export default function AddToBagButton({
  product,
  selectedSize,
  selectedColor,
  disabled = false,
  onSuccess,
}: AddToBagButtonProps) {
  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const addItem = useCartStore((state) => state.addItem);
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    if (buttonState === 'added') {
      const timer = setTimeout(() => {
        setButtonState('idle');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [buttonState]);

  const handleAddToBag = async () => {
    if (disabled || !selectedSize || !selectedColor) return;

    setButtonState('adding');

    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Add to cart using existing cart store
    addItem(product, selectedSize, selectedColor);

    setButtonState('added');
    onSuccess?.();
  };

  const getButtonContent = () => {
    switch (buttonState) {
      case 'adding':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.div>
            <span>Adding...</span>
          </motion.div>
        );
      case 'added':
        return (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="flex items-center gap-2"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              <Check className="w-5 h-5" strokeWidth={3} />
            </motion.div>
            <span>Added to Bag</span>
          </motion.div>
        );
      default:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add to Bag</span>
          </motion.div>
        );
    }
  };

  return (
    <div className="relative">
      <motion.button
        onClick={handleAddToBag}
        disabled={disabled || buttonState === 'adding' || buttonState === 'added'}
        className={`w-full h-14 rounded-full font-medium transition-all duration-300 relative overflow-hidden ${
          buttonState === 'added'
            ? 'bg-green-600 text-white'
            : disabled
            ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
            : 'bg-black text-white hover:bg-neutral-800'
        }`}
        whileHover={!disabled && buttonState === 'idle' ? { scale: 1.02 } : {}}
        whileTap={!disabled && buttonState === 'idle' ? { scale: 0.98 } : {}}
        animate={{
          scale: buttonState === 'added' ? [1, 1.05, 1] : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
      >
        <AnimatePresence mode="wait">{getButtonContent()}</AnimatePresence>

        {/* Ripple Effect on Add */}
        {buttonState === 'adding' && (
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </motion.button>

      {/* Success Confetti Effect */}
      {buttonState === 'added' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-2 bg-green-400 rounded-full"
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((i / 8) * Math.PI * 2) * 60,
                y: Math.sin((i / 8) * Math.PI * 2) * 60,
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Cart Badge Component for Navigation
export function CartBadge() {
  const itemCount = useCartStore((state) => state.getItemCount());
  const [prevCount, setPrevCount] = useState(itemCount);

  useEffect(() => {
    if (itemCount !== prevCount) {
      setPrevCount(itemCount);
    }
  }, [itemCount, prevCount]);

  if (itemCount === 0) return null;

  return (
    <motion.div
      key={itemCount}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 bg-black text-white text-xs font-medium rounded-full flex items-center justify-center px-1.5"
    >
      <motion.span
        key={`count-${itemCount}`}
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      >
        {itemCount > 99 ? '99+' : itemCount}
      </motion.span>
    </motion.div>
  );
}
