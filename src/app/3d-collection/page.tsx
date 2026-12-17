import type { Metadata } from 'next';
import Spatial3DCollection from '@/components/3d-collection/Spatial3DCollection';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: '3D Showroom — Shaknown',
  description:
    'Experience our premium T-shirt collection in an immersive 3D spatial environment. Hover, interact, and shop.',
};

export default function ThreeDCollectionPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Back nav */}
      <div className="pt-28 pb-0 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-600 hover:text-white transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>
      </div>

      <Spatial3DCollection />

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-screen-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-4">
            Explore More
          </p>
          <h2 className="text-3xl md:text-4xl font-display text-white mb-4">
            Complete Your Look
          </h2>
          <p className="text-gray-500 text-lg mb-8 max-w-lg mx-auto">
            Discover our full collection of premium fashion pieces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-white text-black px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-100 transition-colors"
            >
              Shop All
            </Link>
            <Link
              href="/collections"
              className="border border-white/20 text-white px-8 py-4 text-sm uppercase tracking-widest font-medium hover:border-white hover:bg-white/5 transition-all"
            >
              Collections
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
