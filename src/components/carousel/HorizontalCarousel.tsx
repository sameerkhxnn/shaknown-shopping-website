'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MannequinOutfit } from '@/lib/mannequin-data';

interface HorizontalCarouselProps {
  outfits: MannequinOutfit[];
  onOutfitClick: (outfit: MannequinOutfit) => void;
}

export default function HorizontalCarousel({ outfits, onOutfitClick }: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);

  // Track which card is centered via IntersectionObserver
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const cards = Array.from(el.querySelectorAll('[data-card-index]')) as HTMLElement[];
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.cardIndex);
            setActiveIndex(idx);
          }
        });
      },
      { root: el, threshold: 0.6 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [outfits.length]);

  // Scroll to a specific card
  const scrollToCard = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('[data-card-index]');
    const card = cards[index] as HTMLElement;
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  // ── Mouse drag (desktop) ──
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(false);
    dragStartX.current = e.clientX;
    scrollStartLeft.current = scrollRef.current?.scrollLeft ?? 0;

    const onMove = (ev: MouseEvent) => {
      const dx = ev.clientX - dragStartX.current;
      if (Math.abs(dx) > 4) setIsDragging(true);
      if (scrollRef.current) scrollRef.current.scrollLeft = scrollStartLeft.current - dx;
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      // Let CSS snap handle final position
      setTimeout(() => setIsDragging(false), 50);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleCardClick = (outfit: MannequinOutfit, index: number) => {
    if (isDragging) return;
    if (index !== activeIndex) {
      scrollToCard(index);
    } else {
      onOutfitClick(outfit);
    }
  };

  const activeOutfit = outfits[activeIndex];

  return (
    <div className="relative w-full">
      {/* Animated ambient background glow */}
      <motion.div
        key={`glow-${activeIndex}`}
        className="absolute inset-0 pointer-events-none -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${activeOutfit.accentColor}20 0%, transparent 70%)`,
        }}
      />

      {/* ── Scroll rail ── */}
      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        className="
          flex gap-4 md:gap-6
          overflow-x-auto overflow-y-hidden
          scroll-smooth
          scrollbar-hide
          cursor-grab active:cursor-grabbing
          select-none
          px-[calc(50vw-140px)] md:px-[calc(50vw-190px)]
          py-6
        "
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {outfits.map((outfit, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={outfit.id}
              data-card-index={i}
              onClick={() => handleCardClick(outfit, i)}
              style={{ scrollSnapAlign: 'center', scrollSnapStop: 'always' }}
              className="flex-none"
            >
              {/* Card */}
              <motion.div
                animate={{
                  scale: isActive ? 1 : 0.88,
                  opacity: isActive ? 1 : 0.55,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className={`
                  relative
                  w-[280px] h-[420px]
                  sm:w-[320px] sm:h-[480px]
                  md:w-[380px] md:h-[560px]
                  rounded-3xl overflow-hidden
                  bg-gradient-to-b ${outfit.cardGradient}
                  border border-white/10
                  shadow-2xl
                  cursor-pointer
                `}
                style={{
                  transformOrigin: 'bottom center',
                  boxShadow: isActive
                    ? `0 32px 80px -12px ${outfit.accentColor}40, 0 0 0 1px ${outfit.accentColor}20`
                    : '0 8px 32px rgba(0,0,0,0.5)',
                }}
              >
                {/* Outfit image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={outfit.mannequinImage}
                  alt={outfit.name}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  draggable={false}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-10">
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/50">
                    {outfit.collection}
                  </span>
                  {outfit.isNew && (
                    <span className="text-[9px] uppercase tracking-widest bg-white text-black px-2 py-0.5 rounded-full font-semibold">
                      New
                    </span>
                  )}
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
                  <p
                    className="text-[10px] uppercase tracking-[0.25em] mb-1 font-medium"
                    style={{ color: outfit.accentColor }}
                  >
                    {outfit.tagline}
                  </p>
                  <h3 className="text-white text-lg md:text-xl font-light leading-tight mb-2">
                    {outfit.name}
                  </h3>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-base md:text-lg font-light">
                      ${outfit.price.toLocaleString()}
                    </span>
                    <div className="flex gap-1.5">
                      {outfit.colors.slice(0, 3).map((c) => (
                        <div
                          key={c.name}
                          className="w-3 h-3 rounded-full border border-white/30"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* CTA — only on active */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.button
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => { e.stopPropagation(); onOutfitClick(outfit); }}
                        className="w-full h-10 md:h-11 rounded-full border border-white/25 backdrop-blur-sm
                          text-white/80 text-sm font-medium flex items-center justify-center gap-2
                          hover:bg-white/10 active:bg-white/20 transition-colors"
                      >
                        <span>View Details</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                {/* Top shimmer line */}
                <div
                  className="absolute top-0 inset-x-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${outfit.accentColor}60, transparent)` }}
                />

                {/* Active ring */}
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{ boxShadow: `inset 0 0 0 1px ${outfit.accentColor}40` }}
                  />
                )}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* ── Dot indicators ── */}
      <div className="flex justify-center gap-2 mt-2 pb-2">
        {outfits.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToCard(i)}
            aria-label={`Outfit ${i + 1}`}
            className="transition-all duration-300"
          >
            <motion.div
              animate={{ width: i === activeIndex ? 24 : 6, opacity: i === activeIndex ? 1 : 0.3 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              className="h-1.5 rounded-full bg-white"
            />
          </button>
        ))}
      </div>

      {/* ── Counter ── */}
      <div className="flex justify-center mt-3">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeIndex}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-white/30 text-xs font-mono tracking-[0.3em]"
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(outfits.length).padStart(2, '0')}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
