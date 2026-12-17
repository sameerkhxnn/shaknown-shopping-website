import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Shaknown',
  description: 'How Shaknown handles personal information, local preferences, and privacy.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-md mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Legal
        </p>
        <h1 className="text-5xl font-display text-white mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-6 text-gray-400 text-sm leading-relaxed">
          <p>
            Shaknown respects your privacy. Shopping bag selections, saved
            wishlist items, and newsletter preferences are stored locally in your
            browser so your session persists across visits.
          </p>
          <p>
            We do not sell or rent personal data to third parties. Any inquiries
            submitted through our client concierge form are used solely to assist
            with your request.
          </p>
          <p>
            For data access or removal questions, please reach out via our{' '}
            <Link href="/contact" className="text-white underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
