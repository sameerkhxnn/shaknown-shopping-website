import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Shaknown',
  description: 'Terms and conditions governing use of the Shaknown storefront.',
};

export default function TermsPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-md mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Legal
        </p>
        <h1 className="text-5xl font-display text-white mb-8">
          Terms of Service
        </h1>
        <div className="space-y-6 text-gray-400 text-sm leading-relaxed">
          <p>
            By accessing the Shaknown website, you agree to use the storefront and
            3D showroom solely for lawful personal browsing and shopping
            evaluation.
          </p>
          <p>
            All product imagery, silhouettes, typography, and brand marks are the
            intellectual property of Shaknown. Prices and availability are
            subject to seasonal updates without prior notice.
          </p>
          <p>
            Questions regarding orders, shipping, or returns are governed by our{' '}
            <Link href="/shipping" className="text-white underline">
              Shipping &amp; Returns policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
