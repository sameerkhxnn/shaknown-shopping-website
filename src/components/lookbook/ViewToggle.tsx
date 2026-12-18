'use client';

import { motion } from 'framer-motion';
import { Eye, Image, Sparkles } from 'lucide-react';

interface ViewToggleProps {
  currentView: 'front' | 'back' | 'detail';
  onViewChange: (view: 'front' | 'back' | 'detail') => void;
}

const viewOptions = [
  { value: 'front' as const, label: 'Front', icon: Eye },
  { value: 'back' as const, label: 'Back', icon: Image },
  { value: 'detail' as const, label: 'Detail', icon: Sparkles },
];

export default function ViewToggle({ currentView, onViewChange }: ViewToggleProps) {
  return (
    <div className="fixed top-24 right-4 md:right-8 z-30 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-lg">
      <div className="flex flex-col gap-2">
        {viewOptions.map(({ value, label, icon: Icon }) => {
          const isActive = currentView === value;

          return (
            <motion.button
              key={value}
              onClick={() => onViewChange(value)}
              className={`group relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'text-black'
                  : 'text-white/60 hover:text-white/90 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`View ${label}`}
            >
              {/* Active Background */}
              {isActive && (
                <motion.div
                  layoutId="view-active-bg"
                  className="absolute inset-0 bg-white rounded-xl"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}

              {/* Icon */}
              <Icon className="w-5 h-5 relative z-10" strokeWidth={2} />

              {/* Tooltip */}
              <div className="absolute right-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div className="bg-black text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
                  {label}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile Label */}
      <div className="md:hidden mt-2 text-center">
        <p className="text-xs text-white/60 font-medium">{currentView}</p>
      </div>
    </div>
  );
}

// Alternative Horizontal View Toggle (for use in inspector or bottom of screen)
export function ViewToggleHorizontal({ currentView, onViewChange }: ViewToggleProps) {
  return (
    <div className="inline-flex bg-neutral-100 rounded-full p-1 gap-1">
      {viewOptions.map(({ value, label, icon: Icon }) => {
        const isActive = currentView === value;

        return (
          <motion.button
            key={value}
            onClick={() => onViewChange(value)}
            className={`relative px-4 h-10 rounded-full flex items-center gap-2 font-medium text-sm transition-all duration-200 ${
              isActive
                ? 'text-white'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
            whileHover={!isActive ? { scale: 1.02 } : {}}
            whileTap={{ scale: 0.98 }}
          >
            {/* Active Background */}
            {isActive && (
              <motion.div
                layoutId="view-active-bg-horizontal"
                className="absolute inset-0 bg-black rounded-full"
                initial={false}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30,
                }}
              />
            )}

            {/* Content */}
            <Icon className="w-4 h-4 relative z-10" strokeWidth={2} />
            <span className="relative z-10">{label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

// Image crossfade component for view transitions
interface ViewImageProps {
  src: string;
  alt: string;
  view: 'front' | 'back' | 'detail';
}

export function ViewImage({ src, alt, view }: ViewImageProps) {
  return (
    <motion.img
      key={`${src}-${view}`}
      src={src}
      alt={alt}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="w-full h-full object-cover"
      draggable={false}
    />
  );
}
