import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface InfoSection {
  heading: string;
  body: string[];
}

interface EditorialInfoPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: InfoSection[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function EditorialInfoPage({
  eyebrow,
  title,
  subtitle,
  sections,
  ctaLabel = 'Explore Shop',
  ctaHref = '/shop',
}: EditorialInfoPageProps) {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>

        <header className="mb-16 pb-12 border-b border-white/10">
          <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
            {eyebrow}
          </p>
          <h1 className="text-4xl lg:text-6xl font-display text-white mb-6">
            {title}
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </header>

        <div className="space-y-12">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-white/10 pb-10 last:border-b-0"
            >
              <h2 className="text-2xl font-display text-white mb-4">
                {section.heading}
              </h2>
              <div className="space-y-3 text-gray-400 leading-relaxed">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-white/10 flex flex-wrap gap-4">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-gray-200 transition-colors"
          >
            {ctaLabel}
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-white transition-colors"
          >
            View Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
