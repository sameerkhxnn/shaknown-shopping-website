'use client';

import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MannequinOutfit } from '@/lib/mannequin-data';

export type CardPosition = 'active' | 'left' | 'right' | 'far-left' | 'far-right';

interface MannequinCardProps {
  outfit: MannequinOutfit;
  position: CardPosition;
  onClick: () => void;
  index: number;
  slideDirection?: 1 | -1;
  spreadScale?: number;
}

const positionConfig: Record<
  CardPosition,
  {
    scale: number;
    x: number;
    z: number;
    rotateY: number;
    opacity: number;
    brightness: number;
    zIndex: number;
  }
> = {
  'active': {
    scale: 1,
    x: 0,
    z: 0,
    rotateY: 0,
    opacity: 1,
    brightness: 1,
    zIndex: 20,
  },
  'left': {
    scale: 0.82,
    x: -340,
    z: -180,
    rotateY: 18,
    opacity: 0.75,
    brightness: 0.65,
    zIndex: 15,
  },
  'right': {
    scale: 0.82,
    x: 340,
    z: -180,
    rotateY: -18,
    opacity: 0.75,
    brightness: 0.65,
    zIndex: 15,
  },
  'far-left': {
    scale: 0.62,
    x: -580,
    z: -380,
    rotateY: 32,
    opacity: 0.35,
    brightness: 0.35,
    zIndex: 10,
  },
  'far-right': {
    scale: 0.62,
    x: 580,
    z: -380,
    rotateY: -32,
    opacity: 0.35,
    brightness: 0.35,
    zIndex: 10,
  },
};

export interface CardTransitionContext {
  direction: 1 | -1;
  spreadScale: number;
}

const cardVariants = {
  enter: ({ direction, spreadScale }: CardTransitionContext) => ({
    x: (direction >= 0 ? 760 : -760) * spreadScale,
    z: -500,
    scale: 0.48,
    rotateY: direction >= 0 ? -40 : 40,
    opacity: 0,
    filter: 'brightness(0.25)',
    zIndex: 5,
  }),
  exit: ({ direction, spreadScale }: CardTransitionContext) => ({
    x: (direction >= 0 ? -760 : 760) * spreadScale,
    z: -500,
    scale: 0.48,
    rotateY: direction >= 0 ? 40 : -40,
    opacity: 0,
    filter: 'brightness(0.25)',
    zIndex: 5,
  }),
};

export default function MannequinCard({
  outfit,
  position,
  onClick,
  slideDirection = 1,
  spreadScale = 1,
}: MannequinCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isActive = position === 'active';

  // Mouse tracking for 3D tilt — only on active card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200, damping: 30,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 200, damping: 30,
  });
  const glowX = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [0, 100]);
  const spotlightBackground = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.08) 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const cfg = positionConfig[position];

  return (
    <motion.div
      variants={cardVariants}
      custom={{ direction: slideDirection, spreadScale }}
      initial="enter"
      animate={{
        x: cfg.x * spreadScale,
        z: cfg.z,
        scale: cfg.scale,
        rotateY: cfg.rotateY,
        opacity: cfg.opacity,
        filter: `brightness(${cfg.brightness})`,
        zIndex: cfg.zIndex,
      }}
      exit="exit"
      style={{ zIndex: cfg.zIndex, position: 'absolute', transformStyle: 'preserve-3d' }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => { if (!isActive) onClick(); }}
      className={!isActive ? 'cursor-pointer' : ''}
    >
      {/* 3D tilt wrapper — active only */}
      <motion.div
        ref={cardRef}
        style={isActive ? { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' } : {}}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => { if (isActive) onClick(); }}
        className={isActive ? 'cursor-pointer' : ''}
      >
        {/* Card Shell */}
        <div
          className={`relative w-[320px] h-[520px] md:w-[380px] md:h-[600px] rounded-3xl overflow-hidden
            bg-gradient-to-b ${outfit.cardGradient}
            border border-white/10 shadow-2xl`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Dynamic spotlight glow on mouse */}
          {isActive && isHovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-30"
              style={{
                background: spotlightBackground,
              }}
            />
          )}

          {/* Accent edge glow */}
          {isActive && (
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none z-20"
              style={{
                boxShadow: `inset 0 0 60px 0 ${outfit.accentColor}22, 0 0 80px 0 ${outfit.accentColor}18`,
              }}
            />
          )}

          {/* Outfit / Mannequin Image */}
          <div className="absolute inset-0" style={{ transform: 'translateZ(20px)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={outfit.mannequinImage}
              alt={outfit.name}
              className="w-full h-full object-cover object-top"
              draggable={false}
            />
            {/* Bottom image fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>

          {/* Category + New badge */}
          <div className="absolute top-5 left-5 right-5 z-30 flex items-start justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">
              {outfit.collection} · {outfit.category}
            </span>
            {outfit.isNew && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-[9px] uppercase tracking-widest bg-white text-black px-2 py-1 rounded-full font-semibold"
              >
                New
              </motion.span>
            )}
          </div>

          {/* Bottom Info — name, tagline, price */}
          <div
            className="absolute bottom-0 left-0 right-0 z-30 p-6"
            style={{ transform: 'translateZ(30px)' }}
          >
            <p
              className="text-[11px] uppercase tracking-[0.25em] mb-2 font-medium"
              style={{ color: outfit.accentColor }}
            >
              {outfit.tagline}
            </p>
            <h3 className="text-white text-xl md:text-2xl font-light leading-tight mb-3">
              {outfit.name}
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-white text-lg font-light">
                ${outfit.price.toLocaleString('en-US')}
              </span>
              {/* Color dots preview */}
              <div className="flex gap-1.5">
                {outfit.colors.slice(0, 3).map((c) => (
                  <div
                    key={c.name}
                    className="w-3 h-3 rounded-full border border-white/30"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Inspect CTA — active card only */}
            {isActive && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 w-full h-11 rounded-full border border-white/25 flex items-center justify-center gap-2
                  text-white/80 text-sm font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
                onClick={(e) => { e.stopPropagation(); onClick(); }}
              >
                <span>View Details</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.div>
            )}
          </div>

          {/* Depth plane shimmer line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${outfit.accentColor}55, transparent)` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
