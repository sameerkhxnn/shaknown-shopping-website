import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'FAQ — Shaknown',
  description: 'Frequently asked questions about Shaknown garments, sizing, care, and delivery.',
};

const faqs = [
  {
    q: 'How do your oversized garments fit compared to tailored pieces?',
    a: 'Our 3D Showroom tees and oversized shirts are cut with dropped shoulders and generous drape. Take your usual size for the intended relaxed silhouette, or size down once for a closer fit.',
  },
  {
    q: 'Where are Shaknown fabrics sourced?',
    a: 'We partner with heritage mills across Italy and Japan for mulberry silk, virgin wool crepe, calfskin leather, and heavyweight 320gsm Supima cotton.',
  },
  {
    q: 'How long does shipping take?',
    a: 'Orders over $200 qualify for complimentary courier shipping (2–4 business days domestically). Express international shipping is available at checkout.',
  },
  {
    q: 'What is your return policy?',
    a: 'Unworn items in original condition with tags attached may be returned or exchanged within 30 days of delivery.',
  },
  {
    q: 'How should I care for heavyweight cotton and silk pieces?',
    a: 'Cold gentle wash inside-out for heavyweight cotton tees and hang dry. Mulberry silk and tailored virgin wool pieces should be professionally dry cleaned.',
  },
];

export default function FaqPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Support
        </p>
        <h1 className="text-5xl lg:text-6xl font-display text-white mb-6">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-400 text-lg mb-12">
          Everything you need to know about our fabrics, sizing, and atelier services.
        </p>

        <div className="divide-y divide-white/10 border-y border-white/10 mb-12">
          {faqs.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="cursor-pointer list-none flex items-center justify-between text-lg font-display text-white">
                {item.q}
                <span className="text-gray-500 group-open:rotate-45 transition-transform text-xl">
                  +
                </span>
              </summary>
              <p className="text-gray-400 text-sm leading-relaxed mt-4 pr-8">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <Link href="/contact">
          <Button variant="outline">Still Have Questions? Contact Us</Button>
        </Link>
      </div>
    </div>
  );
}
