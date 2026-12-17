import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Shipping & Returns — Shaknown',
  description: 'Complimentary shipping thresholds, delivery timelines, and 30-day return policy.',
};

export default function ShippingPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Client Services
        </p>
        <h1 className="text-5xl lg:text-6xl font-display text-white mb-6">
          Shipping &amp; Returns
        </h1>
        <p className="text-gray-400 text-lg mb-14">
          Every order is hand-packed in archival garment boxes and dispatched with
          tracked courier service.
        </p>

        <div className="space-y-10">
          <section className="border border-white/10 bg-zinc-950 p-8">
            <h2 className="text-2xl font-display text-white mb-4">
              Shipping Rates &amp; Timelines
            </h2>
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-white">Complimentary Standard Shipping</span>
                <span>Orders over $200 (2–4 business days)</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-white">Standard Courier</span>
                <span>$15 flat rate under $200 (2–4 business days)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white">International Express</span>
                <span>Calculated at checkout (3–6 business days)</span>
              </div>
            </div>
          </section>

          <section className="border border-white/10 bg-zinc-950 p-8">
            <h2 className="text-2xl font-display text-white mb-4">
              30-Day Returns &amp; Exchanges
            </h2>
            <ul className="space-y-3 text-sm text-gray-400 leading-relaxed">
              <li>• Unworn garments with original tags and packaging may be returned within 30 days of delivery.</li>
              <li>• Complimentary return courier labels are provided for all domestic orders.</li>
              <li>• Size exchanges are dispatched immediately once the return parcel is scanned.</li>
            </ul>
          </section>
        </div>

        <div className="mt-12 flex gap-4">
          <Link href="/shop">
            <Button variant="primary">Explore Collection</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline">Contact Support</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
