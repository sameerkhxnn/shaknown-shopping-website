'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import TShirt3DCard from './TShirt3DCard';
import ProductDetailsPanel from './ProductDetailsPanel';
import { tshirtCollection, TShirtProduct } from '@/lib/3d-collection-data';

gsap.registerPlugin(ScrollTrigger);

export default function Spatial3DCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<TShirtProduct | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const isDragging = useRef(false);
  const didDrag = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const rafId = useRef<number | null>(null);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, { stiffness: 80, damping: 25 });

  const getStride = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 388;
    const firstCard = track.querySelector<HTMLElement>('[data-card-item]');
    if (!firstCard) return 388;
    return firstCard.offsetWidth + 24;
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.s3d-orb-a', {
        scale: 1.4,
        opacity: 0.55,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.s3d-orb-b', {
        scale: 1.6,
        opacity: 0.35,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2.5,
      });

      gsap.from('.s3d-label', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.from('.s3d-title', {
        y: 55,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.from('.s3d-sub', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        delay: 0.25,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.from('.s3d-controls', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.4,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const onTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    rawProgress.set(max > 0 ? el.scrollLeft / max : 0);
    const idx = Math.round(el.scrollLeft / getStride());
    setActiveIndex(Math.max(0, Math.min(idx, tshirtCollection.length - 1)));
  }, [rawProgress, getStride]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', onTrackScroll, { passive: true });
    return () => el.removeEventListener('scroll', onTrackScroll);
  }, [onTrackScroll]);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const el = trackRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(idx, tshirtCollection.length - 1));
      el.scrollTo({ left: clamped * getStride(), behavior: 'smooth' });
    },
    [getStride]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!sectionRef.current || isPanelOpen) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      if (e.key === 'ArrowRight') scrollToIndex(activeIndex + 1);
      if (e.key === 'ArrowLeft') scrollToIndex(activeIndex - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, isPanelOpen, scrollToIndex]);

  const startDrag = useCallback((e: React.MouseEvent) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    didDrag.current = false;
    dragStartX.current = e.pageX;
    dragStartScroll.current = trackRef.current.scrollLeft;
    lastX.current = e.pageX;
    velocity.current = 0;
    if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    trackRef.current.style.cursor = 'grabbing';
    trackRef.current.style.userSelect = 'none';
  }, []);

  const moveDrag = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const dx = e.pageX - dragStartX.current;
    if (Math.abs(dx) > 6) didDrag.current = true;
    velocity.current = e.pageX - lastX.current;
    lastX.current = e.pageX;
    trackRef.current.scrollLeft = dragStartScroll.current - dx;
  }, []);

  const endDrag = useCallback(() => {
    if (!isDragging.current || !trackRef.current) return;
    isDragging.current = false;
    trackRef.current.style.cursor = 'grab';
    trackRef.current.style.userSelect = '';

    let vel = velocity.current;
    const momentum = () => {
      if (!trackRef.current || Math.abs(vel) < 0.5) return;
      trackRef.current.scrollLeft -= vel * 1.5;
      vel *= 0.88;
      rafId.current = requestAnimationFrame(momentum);
    };
    rafId.current = requestAnimationFrame(momentum);
  }, []);

  const touchStartX = useRef(0);
  const touchStartScroll = useRef(0);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    didDrag.current = false;
    touchStartX.current = e.touches[0].clientX;
    touchStartScroll.current = trackRef.current?.scrollLeft ?? 0;
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!trackRef.current) return;
    const dx = touchStartX.current - e.touches[0].clientX;
    if (Math.abs(dx) > 6) didDrag.current = true;
    trackRef.current.scrollLeft = touchStartScroll.current + dx;
  }, []);

  const onTouchEnd = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / getStride());
    scrollToIndex(idx);
  }, [getStride, scrollToIndex]);

  const handleProductSelect = useCallback((product: TShirtProduct) => {
    if (didDrag.current) return;
    setSelectedProduct(product);
    setIsPanelOpen(true);
  }, []);

  const handleClosePanel = useCallback(() => {
    setIsPanelOpen(false);
    window.setTimeout(() => setSelectedProduct(null), 400);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative bg-black overflow-hidden py-24 md:py-28"
        aria-label="3D Clothing Showroom"
      >
        {/* Background */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 60% at 50% 110%, rgba(70,50,160,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 50% 35% at 15% -5%, rgba(50,70,160,0.07) 0%, transparent 70%)',
            }}
          />
          <div
            className="s3d-orb-a absolute rounded-full"
            style={{
              top: '15%',
              right: '12%',
              width: 480,
              height: 480,
              background:
                'radial-gradient(circle, rgba(100,80,230,0.07), transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
          <div
            className="s3d-orb-b absolute rounded-full"
            style={{
              bottom: '20%',
              left: '8%',
              width: 600,
              height: 600,
              background:
                'radial-gradient(circle, rgba(80,110,230,0.05), transparent 70%)',
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.018) 1px,transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="s3d-label inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.4em] text-purple-400/70 mb-4">
                <Layers size={11} />
                Spatial 3D Showroom · Interactive Experience
              </p>
              <h2 className="s3d-title font-display text-white leading-[0.88] tracking-tight">
                <span className="block text-5xl md:text-7xl lg:text-[88px]">
                  The
                </span>
                <span
                  className="block text-5xl md:text-7xl lg:text-[88px]"
                  style={{
                    WebkitTextFillColor: 'transparent',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    backgroundImage:
                      'linear-gradient(135deg, #fff 0%, #d8c8ff 40%, #93c5fd 100%)',
                  }}
                >
                  Collection
                </span>
              </h2>
            </div>
            <p className="s3d-sub text-sm text-gray-400 leading-relaxed max-w-xs">
              Hover any card for a 3D preview. Click to explore full details,
              sizes, colors, and add directly to cart.
            </p>
          </div>

          {/* Controls */}
          <div className="s3d-controls flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 hidden md:block">
                Drag · Hover · Click
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gray-500 md:hidden">
                Swipe to explore
              </span>
              <div className="flex gap-1.5 items-center">
                {tshirtCollection.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToIndex(i)}
                    aria-label={`Go to product ${i + 1}`}
                    className="rounded-full transition-all duration-300"
                    style={{
                      height: 3,
                      width: i === activeIndex ? 24 : 8,
                      background:
                        i === activeIndex
                          ? 'rgba(255,255,255,0.9)'
                          : 'rgba(255,255,255,0.2)',
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="group w-10 h-10 flex items-center justify-center rounded-full transition-all bg-white/[0.04] border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:border-white/30"
                aria-label="Previous product"
              >
                <ChevronLeft
                  size={16}
                  className="text-white group-hover:-translate-x-0.5 transition-transform"
                />
              </button>
              <button
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === tshirtCollection.length - 1}
                className="group w-10 h-10 flex items-center justify-center rounded-full transition-all bg-white/[0.04] border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:border-white/30"
                aria-label="Next product"
              >
                <ChevronRight
                  size={16}
                  className="text-white group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>

          {/* Carousel Track */}
          <div className="relative">
            <div
              className="hidden sm:block absolute left-0 top-0 bottom-0 z-10 pointer-events-none w-16 md:w-20"
              style={{
                background: 'linear-gradient(to right, #000 0%, transparent 100%)',
              }}
            />
            <div
              className="hidden sm:block absolute right-0 top-0 bottom-0 z-10 pointer-events-none w-16 md:w-20"
              style={{
                background: 'linear-gradient(to left, #000 0%, transparent 100%)',
              }}
            />

            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto select-none scrollbar-hide pb-4"
              style={{
                cursor: 'grab',
                WebkitOverflowScrolling: 'touch',
              }}
              onMouseDown={startDrag}
              onMouseMove={moveDrag}
              onMouseUp={endDrag}
              onMouseLeave={endDrag}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div className="hidden sm:block flex-shrink-0 w-6" />

              {tshirtCollection.map((product, index) => (
                <div
                  key={product.id}
                  data-card-item
                  className="flex-shrink-0 w-[280px] sm:w-[340px] md:w-[360px]"
                >
                  <TShirt3DCard
                    product={product}
                    index={index}
                    isActive={activeIndex === index}
                    onSelect={handleProductSelect}
                  />
                </div>
              ))}

              <div className="hidden sm:block flex-shrink-0 w-6" />
            </div>

            {/* Progress bar */}
            <div
              className="mt-5 relative overflow-hidden"
              style={{ height: 1, background: 'rgba(255,255,255,0.08)' }}
            >
              <motion.div
                className="absolute left-0 top-0 h-full w-full"
                style={{
                  scaleX: smoothProgress,
                  transformOrigin: 'left',
                  background:
                    'linear-gradient(to right, rgba(139,92,246,0.85), rgba(96,165,250,0.85))',
                }}
              />
            </div>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-14 flex max-w-[480px]"
          >
            {[
              { value: `${tshirtCollection.length}`, label: 'Exclusive Pieces' },
              { value: 'Premium', label: 'Quality' },
              { value: '100%', label: 'Authentic' },
            ].map((stat, i) => (
              <div
                key={i}
                className={`flex-1 text-center py-5 ${
                  i === 1 ? 'border-x border-white/10' : ''
                }`}
              >
                <div className="text-2xl font-bold text-white mb-0.5 font-display">
                  {stat.value}
                </div>
                <div className="text-[9px] text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <ProductDetailsPanel
        product={selectedProduct}
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
      />
    </>
  );
}
