'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, Check, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';
import { useHasHydrated } from '@/hooks/useHasHydrated';

export default function CartPage() {
  const hasHydrated = useHasHydrated();
  const { items, removeItem, updateQuantity, getTotal, clearCart } =
    useCartStore();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderReference, setOrderReference] = useState('');

  const cartItems = hasHydrated ? items : [];
  const subtotal = hasHydrated ? getTotal() : 0;
  const shipping = subtotal > 200 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shipping;

  const handleConfirmDemoOrder = () => {
    const code = `SHK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setOrderReference(code);
    clearCart();
  };

  if (!hasHydrated) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-24 text-center text-gray-500">
          Loading shopping bag...
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !orderReference) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto py-24"
          >
            <ShoppingBag size={64} className="mx-auto text-gray-600 mb-6" />
            <h1 className="text-4xl font-display text-white mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              Discover our curated collection of premium fashion pieces
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button variant="primary" size="lg">
                  Continue Shopping
                </Button>
              </Link>
              <Link href="/3d-collection">
                <Button variant="outline" size="lg">
                  Enter 3D Showroom
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (orderReference) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24">
        <div className="max-w-screen-md mx-auto px-6 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-6">
            <Check size={28} className="text-emerald-400" />
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-gray-500 mb-3">
            Demo Checkout Confirmation
          </p>
          <h1 className="text-4xl lg:text-5xl font-display text-white mb-4">
            Order Preview Recorded
          </h1>
          <p className="text-gray-400 mb-6">
            Reference <span className="text-white font-mono">{orderReference}</span>{' '}
            — this is a simulated storefront checkout; no real payment or shipment was processed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button variant="primary" size="lg">
                Return to Shop
              </Button>
            </Link>
            <Link href="/3d-collection">
              <Button variant="outline" size="lg">
                3D Showroom
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-4xl lg:text-5xl font-display text-white mb-2">
              Shopping Cart
            </h1>
            <p className="text-gray-400">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-gray-400 hover:text-white transition-colors tracking-wider uppercase"
          >
            Clear Cart
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {cartItems.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  layout
                  className="bg-zinc-950 border border-white/10 p-6 flex gap-6"
                >
                  <Link
                    href={`/shop/${item.product.slug}`}
                    className="relative w-28 sm:w-32 h-36 sm:h-40 flex-shrink-0 bg-zinc-900 overflow-hidden group"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="128px"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <Link
                        href={`/shop/${item.product.slug}`}
                        className="text-white hover:text-gray-300 transition-colors"
                      >
                        <h3 className="text-lg font-medium mb-2 truncate">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-400 mb-2">
                        {formatPrice(item.product.price)}
                      </p>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                        <span>Size: {item.size}</span>
                        <span>•</span>
                        <span>Color: {item.color}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 gap-4 flex-wrap">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 border border-white/20 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-white w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 border border-white/20 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-6">
                        <p className="text-white font-medium">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <button
                          onClick={() =>
                            removeItem(item.product.id, item.size, item.color)
                          }
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-32 h-fit"
          >
            <div className="bg-zinc-950 border border-white/10 p-8">
              <h2 className="text-2xl font-display text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-white/10">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-white">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                {subtotal < 200 && (
                  <p className="text-xs text-gray-500">
                    Add {formatPrice(200 - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between text-lg font-medium mb-8">
                <span className="text-white">Total</span>
                <span className="text-white">{formatPrice(total)}</span>
              </div>

              <div className="space-y-4">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setIsCheckoutOpen(true)}
                >
                  Proceed to Checkout
                </Button>
                <Link href="/shop" className="block">
                  <Button variant="outline" size="lg" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 space-y-3 text-sm text-gray-400">
                <div className="flex items-start gap-2">
                  <span className="text-white">✓</span>
                  <span>Simulated checkout preview</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-white">✓</span>
                  <span>Free returns within 30 days</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-white">✓</span>
                  <span>Premium packaging included</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Continue Shopping CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 pt-24 border-t border-white/10 text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-display text-white mb-4">
            Complete Your Look
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Discover more premium pieces that complement your selection
          </p>
          <Link href="/shop">
            <Button variant="ghost">Explore More Products</Button>
          </Link>
        </motion.div>
      </div>

      {/* Demo Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Demo Checkout Preview"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative z-10 w-full max-w-lg bg-zinc-950 border border-white/15 p-8 text-white"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
                    Storefront Preview
                  </p>
                  <h2 className="text-2xl font-display">Checkout Summary</h2>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="w-9 h-9 border border-white/15 rounded-full flex items-center justify-center text-gray-400 hover:text-white"
                  aria-label="Close checkout summary"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 mb-6 max-h-56 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex justify-between text-sm border-b border-white/5 pb-2"
                  >
                    <div>
                      <p className="text-white">{item.product.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.size} · {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-white">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-base font-medium mb-4 pt-2 border-t border-white/10">
                <span>Order Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                Note: No payment gateway is connected to this demo website. Confirming
                generates a local preview order reference and clears your bag.
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsCheckoutOpen(false)}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    handleConfirmDemoOrder();
                  }}
                >
                  Confirm Demo Order
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
