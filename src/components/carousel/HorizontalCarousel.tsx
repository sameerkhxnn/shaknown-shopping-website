'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import MannequinCard, { CardPosition } from './MannequinCard';
import { MannequinOutfit } from '@/lib/mannequin-data';

const AUTO_PLAY_INTERVAL_MS = 5000;
const ANIMATION_LOCK_MS = 650;

interface HorizontalCarouselProps {
  outfits: MannequinOutfit[];
  onOutfitClick: (outfit: MannequinOutfit) => void;
  isPaused?: boolean;
}

function getPosition(itemIndex: number, activeIndex: number, total: number): CardPosition | null {
  const diff = itemIndex - activeIndex;
  // Wrap around
  const wrapped = ((diff % total) + total) % total;
  const signedDiff = wrapped > total / 2 ? wrapped - total : wrapped;

  if (signedDiff === 0) return 'active';
  if (signedDiff === -1) return 'left';
  if (signedDiff === 1) return 'right';
  if (signedDiff === -2) return 'far-left';
  if (signedDiff === 2) return 'far-right';
  return null; // hide cards further than 2 away
}

function getShortestDirection(from: number, to: number, total: number): 1 | -1 {
  const wrapped = ((to - from) % total + total) % total;
  return wrapped <= total / 2 ? 1 : -1;
}

export default function HorizontalCarousel({
  outfits,
  onOutfitClick,
  isPaused = false,
}: HorizontalCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [spreadScale, setSpreadScale] = useState(1);

  const isAnimatingRef = useRef(false);
  const wheelAccRef = useRef(0);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  // Responsive card spread across mobile, tablet, and desktop
  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSpreadScale(0.46);
      } else if (w < 1024) {
        setSpreadScale(0.72);
      } else {
        setSpreadScale(1);
      }
    };

    updateSpread();
    window.addEventListener('resize', updateSpread, { passive: true });
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  // Pause auto-slide when the browser tab is hidden
  useEffect(() => {
    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const navigate = useCallback(
    (dir: 1 | -1, force = false) => {
      if (outfits.length <= 1) return;
      if (!force && isAnimatingRef.current) return;

      isAnimatingRef.current = true;
      setSlideDirection(dir);
      setActiveIndex((prev) => (prev + dir + outfits.length) % outfits.length);

      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      animTimerRef.current = setTimeout(() => {
        isAnimatingRef.current = false;
      }, ANIMATION_LOCK_MS);
    },
    [outfits.length]
  );

  // Auto-slide every 5 seconds towards the LEFT (dir = 1); resets after every slide change
  useEffect(() => {
    if (outfits.length <= 1 || isHovered || isPaused || isTabHidden) return;

    const timer = setTimeout(() => {
      navigate(1, true);
    }, AUTO_PLAY_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, isHovered, isPaused, isTabHidden, outfits.length, navigate]);

  // Keyboard navigation
  useEffect(() => {
    if (isPaused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, isPaused]);

  // Wheel scroll — accumulate delta then fire once
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      wheelAccRef.current += e.deltaX || e.deltaY;

      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        if (Math.abs(wheelAccRef.current) > 40) {
          navigate(wheelAccRef.current > 0 ? 1 : -1);
        }
        wheelAccRef.current = 0;
      }, 60);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [navigate]);

  // Drag / swipe
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 400) {
      navigate(info.offset.x < 0 ? 1 : -1);
    }
  };

  const goTo = useCallback(
    (index: number) => {
      if (index === activeIndex || isAnimatingRef.current || outfits.length <= 1) return;
      isAnimatingRef.current = true;
      setSlideDirection(getShortestDirection(activeIndex, index, outfits.length));
      setActiveIndex(index);

      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      animTimerRef.current = setTimeout(() => {
        isAnimatingRef.current = false;
      }, ANIMATION_LOCK_MS);
    },
    [activeIndex, outfits.length]
  );

  const activeOutfit = outfits[activeIndex];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-full flex flex-col items-center justify-center select-none"
    >

      {/* Atmospheric background that reacts to active card */}
      <motion.div
        key={`bg-${activeIndex}`}
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 60%, ${activeOutfit.accentColor}18 0%, transparent 70%)`,
        }}
      />

      {/* Floor reflection line */}
      <div className="absolute bottom-[28%] left-0 right-0 h-px bg-white/5 pointer-events-none" />

      {/* 3D stage — perspective container */}
      <motion.div
        className="relative flex items-center justify-center w-full h-[540px] md:h-[640px]"
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 60%',
          transformStyle: 'preserve-3d',
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragEnd={handleDragEnd}
      >
        <AnimatePresence initial={false} custom={{ direction: slideDirection, spreadScale }}>
          {outfits.map((outfit, i) => {
            const position = getPosition(i, activeIndex, outfits.length);
            if (!position) return null;

            return (
              <MannequinCard
                key={outfit.id}
                outfit={outfit}
                position={position}
                index={i}
                slideDirection={slideDirection}
                spreadScale={spreadScale}
                onClick={() => (position === 'active' ? onOutfitClick(outfit) : goTo(i))}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Nav arrows */}
      <div className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.1, x: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15
            flex items-center justify-center text-white/60 hover:text-white hover:border-white/30
            hover:bg-white/15 transition-colors"
          aria-label="Previous outfit"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>
      </div>

      <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={() => navigate(1)}
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15
            flex items-center justify-center text-white/60 hover:text-white hover:border-white/30
            hover:bg-white/15 transition-colors"
          aria-label="Next outfit"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2 items-center">
        {outfits.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => goTo(i)}
            animate={{
              width: i === activeIndex ? 28 : 6,
              opacity: i === activeIndex ? 1 : 0.35,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            className="h-1.5 rounded-full bg-white"
            aria-label={`Go to outfit ${i + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-6 right-6 md:right-10 z-30 text-white/30 text-xs font-mono tracking-widest">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(outfits.length).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Keyboard hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-6 left-6 md:left-10 z-30 hidden md:flex items-center gap-2 text-white/25 text-xs"
      >
        <kbd className="px-1.5 py-0.5 rounded border border-white/15 text-[10px]">←</kbd>
        <kbd className="px-1.5 py-0.5 rounded border border-white/15 text-[10px]">→</kbd>
        <span>navigate</span>
      </motion.div>

      {/* Mobile swipe hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30 md:hidden text-white/30 text-xs flex items-center gap-1.5"
      >
        <motion.span
          animate={{ x: [-6, 6, -6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          ⟵
        </motion.span>
        <span>swipe to browse</span>
        <motion.span
          animate={{ x: [-6, 6, -6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        >
          ⟶
        </motion.span>
      </motion.div>

    </div>
  );
}
