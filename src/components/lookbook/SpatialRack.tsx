'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LookbookProduct } from '@/lib/lookbook-data';

interface SpatialRackProps {
  products: LookbookProduct[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  currentView: 'front' | 'back' | 'detail';
}

export default function SpatialRack({
  products,
  activeIndex,
  onIndexChange,
  currentView,
}: SpatialRackProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);

  const goToNext = () => {
    if (activeIndex < products.length - 1) onIndexChange(activeIndex + 1);
  };

  const goToPrevious = () => {
    if (activeIndex > 0) onIndexChange(activeIndex - 1);
  };

  // Keyboard navigation — inline to satisfy react-hooks/exhaustive-deps
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (activeIndex > 0) onIndexChange(activeIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); if (activeIndex < products.length - 1) onIndexChange(activeIndex + 1); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, products.length]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const threshold = 100;
    
    if (info.offset.x > threshold && activeIndex > 0) {
      onIndexChange(activeIndex - 1);
    } else if (info.offset.x < -threshold && activeIndex < products.length - 1) {
      onIndexChange(activeIndex + 1);
    }
  };

  const getItemStyle = (index: number) => {
    const distance = Math.abs(index - activeIndex);
    const isActive = index === activeIndex;
    
    if (isActive) {
      return {
        scale: 1,
        opacity: 1,
        zIndex: 10,
        filter: 'blur(0px)',
      };
    }
    
    const side = index < activeIndex ? -1 : 1;
    
    return {
      scale: 0.75 - distance * 0.1,
      opacity: Math.max(0.3, 1 - distance * 0.3),
      zIndex: 10 - distance,
      filter: `blur(${distance * 2}px)`,
      x: side * (200 + distance * 50),
    };
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        disabled={activeIndex === 0}
        className="absolute left-4 md:left-8 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 group"
        aria-label="Previous garment"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={goToNext}
        disabled={activeIndex === products.length - 1}
        className="absolute right-4 md:right-8 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 group"
        aria-label="Next garment"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Spatial Rack */}
      <div ref={constraintsRef} className="relative w-full h-full flex items-center justify-center">
        <AnimatePresence mode="sync">
          {products.map((product, index) => {
            const style = getItemStyle(index);
            const isActive = index === activeIndex;
            const imageUrl = product.views[currentView];

            return (
              <motion.div
                key={product.id}
                className={`absolute cursor-pointer select-none ${
                  isActive ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  scale: style.scale,
                  opacity: style.opacity,
                  zIndex: style.zIndex,
                  filter: style.filter,
                  x: style.x || 0,
                }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                  mass: 0.8,
                }}
                drag={isActive ? 'x' : false}
                dragConstraints={constraintsRef}
                dragElastic={0.1}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={handleDragEnd}
                onClick={() => !isActive && onIndexChange(index)}
                style={{
                  touchAction: 'none',
                }}
              >
                {/* Product Image Container */}
                <motion.div
                  className="relative w-[280px] h-[420px] md:w-[380px] md:h-[570px] rounded-lg overflow-hidden bg-neutral-900/50 backdrop-blur-sm"
                  whileHover={isActive ? { scale: 1.02 } : {}}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Product Label */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    >
                      <p className="text-xs uppercase tracking-wider text-white/60 mb-1">
                        {product.category}
                      </p>
                      <h3 className="text-xl md:text-2xl font-light mb-2">
                        {product.name}
                      </h3>
                      <p className="text-lg font-light">${product.price}</p>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Position Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => onIndexChange(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'w-8 bg-white'
                : 'w-4 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to garment ${index + 1}`}
          />
        ))}
      </div>

      {/* Drag Hint */}
      {!isDragging && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-white/50 text-sm pointer-events-none md:hidden"
        >
          <motion.span
            animate={{ x: [-10, 10, -10] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Swipe to navigate
          </motion.span>
        </motion.div>
      )}
    </div>
  );
}
