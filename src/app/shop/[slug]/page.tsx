'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Check, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import ProductCard from '@/components/ui/ProductCard';
import Product3DViewer from '@/components/Product3DViewer';
import SizeGuideModal from '@/components/ui/SizeGuideModal';
import { allCatalogProducts, getProductBySlug } from '@/lib/catalog';
import { formatPrice } from '@/lib/utils';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { product, details, originalPrice } = getProductBySlug(slug);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const [show3DViewer, setShow3DViewer] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');

  const hasHydrated = useHasHydrated();
  const addItem = useCartStore((state) => state.addItem);
  const toggleSaved = useWishlistStore((state) => state.toggleSaved);
  const savedIds = useWishlistStore((state) => state.savedIds);
  const isSaved = hasHydrated && product ? savedIds.includes(product.id) : false;

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setSelectedImageIndex(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-4xl font-display text-white mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/shop">
            <Button variant="outline">Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];

  const relatedProducts = allCatalogProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;

    addItem(product, selectedSize, selectedColor);
    setShowAddedMessage(true);
    window.setTimeout(() => setShowAddedMessage(false), 3000);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${product.name} — Shaknown`,
          text: product.description,
          url: shareUrl,
        });
        setShareFeedback('Shared');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedback('Link copied');
      }
    } catch {
      setShareFeedback('Cancelled');
    }
    window.setTimeout(() => setShareFeedback(''), 2500);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-sm text-gray-400"
          aria-label="Breadcrumb"
        >
          <Link href="/shop" className="hover:text-white transition-colors">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-white transition-colors capitalize"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white">{product.name}</span>
        </motion.nav>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Images Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main Image */}
            <div className="relative aspect-[3/4] mb-6 bg-zinc-900 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full"
                >
                  <Image
                    src={product.images[selectedImageIndex]}
                    alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.new && (
                  <span className="bg-white text-black px-3 py-1 text-xs font-medium tracking-wider">
                    NEW
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 mb-6">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-20 h-24 bg-zinc-900 overflow-hidden transition-opacity ${
                    selectedImageIndex === index
                      ? 'opacity-100 ring-2 ring-white'
                      : 'opacity-50 hover:opacity-75'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>

            {/* 3D Viewer Toggle */}
            <button
              onClick={() => setShow3DViewer(!show3DViewer)}
              className="w-full border border-white/20 text-white py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
            >
              {show3DViewer ? 'Hide' : 'View in'} 3D
            </button>

            {/* 3D Viewer */}
            <AnimatePresence>
              {show3DViewer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 400 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 overflow-hidden"
                >
                  <Product3DViewer
                    colorHex={activeColorObj.hex}
                    colorName={activeColorObj.name}
                    productName={product.name}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-32 h-fit"
          >
            <h1 className="text-4xl lg:text-5xl font-display text-white mb-4">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 mb-6">
              <p className="text-2xl text-white">{formatPrice(product.price)}</p>
              {originalPrice && (
                <p className="text-base text-gray-500 line-through">
                  {formatPrice(originalPrice)}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-400 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="block text-sm text-gray-400 tracking-widest uppercase mb-4">
                Color: <span className="text-white">{selectedColor}</span>
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? 'border-white scale-110'
                        : 'border-white/20 hover:border-white/50'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm text-gray-400 tracking-widest uppercase">
                  Size: <span className="text-white">{selectedSize}</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-sm text-gray-400 hover:text-white underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm tracking-wider transition-all ${
                      selectedSize === size
                        ? 'bg-white text-black'
                        : 'bg-transparent text-white border border-white/20 hover:border-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4 mb-8">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
              >
                Add to Cart
              </Button>

              <AnimatePresence>
                {showAddedMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white text-black px-4 py-3 flex items-center gap-2 justify-center"
                  >
                    <Check size={18} />
                    <span className="text-sm font-medium">Added to cart</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => toggleSaved(product.id)}
                  className={`flex-1 border py-3 text-sm tracking-widest uppercase transition-colors flex items-center justify-center gap-2 ${
                    isSaved
                      ? 'bg-white text-black border-white'
                      : 'border-white/20 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <Heart size={18} className={isSaved ? 'fill-black' : ''} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex-1 border border-white/20 text-white py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 size={18} />
                  {shareFeedback || 'Share'}
                </button>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4 pt-8 border-t border-white/10">
              <details className="group" open>
                <summary className="text-white cursor-pointer text-sm tracking-widest uppercase flex justify-between items-center py-4">
                  Product Details
                  <span className="transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <div className="text-gray-400 text-sm leading-relaxed pb-4">
                  <ul className="space-y-2">
                    {details ? (
                      details.map((item) => <li key={item}>• {item}</li>)
                    ) : (
                      <>
                        <li>• Premium quality materials</li>
                        <li>• Expert craftsmanship</li>
                        <li>• Made with attention to detail</li>
                      </>
                    )}
                    <li className="capitalize">• Category: {product.category}</li>
                  </ul>
                </div>
              </details>

              <details className="group">
                <summary className="text-white cursor-pointer text-sm tracking-widest uppercase flex justify-between items-center py-4 border-t border-white/10">
                  Shipping & Returns
                  <span className="transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <div className="text-gray-400 text-sm leading-relaxed pb-4">
                  <p className="mb-2">Free shipping on orders over $200.</p>
                  <p>30-day returns on all unworn items.</p>
                </div>
              </details>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-24 border-t border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-display text-white mb-4">
                You May Also Like
              </h2>
              <p className="text-gray-400">
                Similar pieces from our collection
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
}
