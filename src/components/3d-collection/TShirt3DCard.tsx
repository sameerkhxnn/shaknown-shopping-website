'use client';

import { motion, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef, useCallback } from 'react';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';
import { TShirtProduct } from '@/lib/3d-collection-data';

interface TShirt3DCardProps {
  product: TShirtProduct;
  index: number;
  isActive: boolean;
  onSelect: (product: TShirtProduct) => void;
}

export default function TShirt3DCard({
  product,
  index,
  isActive,
  onSelect,
}: TShirt3DCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);
  const cardRef = useRef<HTMLDivElement>(null);
  const isTouchRef = useRef(false);

  const springConfig = { stiffness: 180, damping: 18, mass: 0.6 };
  const springRotateX = useSpring(0, springConfig);
  const springRotateY = useSpring(0, springConfig);
  const springScale = useSpring(1, { stiffness: 200, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchRef.current || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      springRotateX.set(((y - cy) / cy) * -10);
      springRotateY.set(((x - cx) / cx) * 10);
      setGlowX((x / rect.width) * 100);
      setGlowY((y / rect.height) * 100);
    },
    [springRotateX, springRotateY]
  );

  const handleMouseEnter = useCallback(() => {
    if (isTouchRef.current) return;
    setIsHovered(true);
    springScale.set(1.045);
  }, [springScale]);

  const handleMouseLeave = useCallback(() => {
    springRotateX.set(0);
    springRotateY.set(0);
    springScale.set(1);
    setIsHovered(false);
  }, [springRotateX, springRotateY, springScale]);

  const shadowScale = useTransform(springScale, [1, 1.045], [0.95, 1.05]);

  return (
    <div
      ref={cardRef}
      style={{ perspective: '1200px' }}
      className="relative h-[480px] sm:h-[540px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-2xl"
      onTouchStart={() => {
        isTouchRef.current = true;
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View ${product.name} — $${product.price}`}
    >
      <motion.div
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          scale: springScale,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
        initial={{ opacity: 0, y: 50, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative w-full h-full rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #161616 0%, #0c0c0c 60%, #111 100%)',
            border: isHovered
              ? '1px solid rgba(255,255,255,0.2)'
              : isActive
              ? '1px solid rgba(255,255,255,0.12)'
              : '1px solid rgba(255,255,255,0.06)',
            boxShadow: isHovered
              ? '0 32px 72px rgba(0,0,0,0.95), 0 8px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)'
              : '0 12px 36px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.03)',
            transition: 'box-shadow 0.4s ease, border-color 0.3s ease',
          }}
        >
          {/* Specular highlight */}
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-2xl"
            style={{
              background: `radial-gradient(circle 200px at ${glowX}% ${glowY}%, rgba(255,255,255,0.055), transparent 70%)`,
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease',
            }}
          />

          {/* Scan-line grain overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none rounded-2xl opacity-[0.025]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 3px)',
            }}
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 z-30 flex flex-col gap-1.5">
            {product.featured && (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 + 0.25 }}
                className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.25em] bg-white/10 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full text-white/90"
              >
                <Sparkles size={8} className="opacity-70" />
                Featured
              </motion.span>
            )}
            {product.isNew && (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 + 0.35 }}
                className="text-[8px] font-bold uppercase tracking-[0.25em] bg-white text-black px-2.5 py-1 rounded-full"
              >
                New
              </motion.span>
            )}
          </div>

          {/* Category */}
          <div className="absolute top-4 right-4 z-30">
            <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/40 bg-black/40 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          {/* Product Image */}
          <div className="relative overflow-hidden h-[66%] sm:h-[68%]">
            <Image
              src={product.images.front}
              alt={product.name}
              fill
              className="object-cover"
              style={{
                transform: isHovered ? 'scale(1.08)' : 'scale(1.0)',
                filter: isHovered ? 'brightness(0.88)' : 'brightness(1)',
                transition: 'transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.4s ease',
              }}
              sizes="(max-width: 640px) 280px, 360px"
              priority={index < 3}
            />

            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)',
              }}
            />

            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.25s ease',
              }}
            >
              <div
                style={{
                  transform: isHovered ? 'translateY(0px)' : 'translateY(8px)',
                  transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                }}
                className="flex items-center gap-2 bg-black/70 backdrop-blur-lg border border-white/25 px-5 py-2.5 rounded-full"
              >
                <Eye size={13} className="text-white" />
                <span className="text-white text-[11px] font-semibold uppercase tracking-[0.2em]">
                  View Details
                </span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-[15px] leading-snug truncate">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider mt-0.5">
                  {product.category}
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <span className="text-white font-bold text-lg">${product.price}</span>
                {product.originalPrice && (
                  <span className="block text-gray-500 text-xs line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  {product.colors.slice(0, 4).map((color, ci) => (
                    <div
                      key={ci}
                      className="rounded-full border border-white/25 flex-shrink-0"
                      style={{ width: 12, height: 12, backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                  {product.colors.length > 4 && (
                    <span className="text-[9px] text-gray-500 self-center">
                      +{product.colors.length - 4}
                    </span>
                  )}
                </div>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest">
                  {product.colors.length} colors
                </span>
              </div>

              <div
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center"
                style={{
                  background: isHovered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
                  transition: 'background 0.3s ease',
                }}
              >
                <ShoppingBag size={12} className="text-white/70" />
              </div>
            </div>

            <div className="flex gap-1.5 flex-wrap">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="text-[9px] text-gray-400 border border-white/10 px-2 py-0.5 rounded"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: isHovered
                ? 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 40%)'
                : 'none',
              transition: 'background 0.4s ease',
            }}
          />
        </div>

        {/* Drop Shadow Depth */}
        <motion.div
          style={{
            scale: shadowScale,
            position: 'absolute',
            inset: '12px',
            bottom: '-20px',
            borderRadius: '16px',
            zIndex: -1,
            filter: 'blur(24px)',
            background: 'rgba(0,0,0,0.9)',
            opacity: isHovered ? 0.85 : 0.45,
            transition: 'opacity 0.4s ease',
          }}
        />
      </motion.div>
    </div>
  );
}
