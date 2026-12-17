import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Careers — Shaknown',
  description: 'Explore career opportunities at the Shaknown fashion atelier.',
};

const openings = [
  {
    title: 'Senior Pattern Maker',
    location: 'New York Atelier',
    type: 'Full-Time',
    summary:
      'Lead architectural garment construction, draping, and fit refinement across outerwear and suiting.',
  },
  {
    title: 'Digital Experience Designer',
    location: 'New York / Hybrid',
    type: 'Full-Time',
    summary:
      'Craft editorial web experiences, 3D spatial product storytelling, and minimalist commerce interfaces.',
  },
  {
    title: 'Private Client Advisor',
    location: 'SoHo Flagship',
    type: 'Full-Time',
    summary:
      'Guide bespoke wardrobe consultations and host private showroom appointments for collectors.',
  },
];

export default function CareersPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Join the Atelier
        </p>
        <h1 className="text-5xl lg:text-6xl font-display text-white mb-6">
          Careers
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mb-16">
          We bring together tailors, textile researchers, and digital craftspeople
          dedicated to building enduring silhouettes.
        </p>

        <div className="space-y-6 mb-16">
          {openings.map((role) => (
            <div
              key={role.title}
              className="border border-white/10 bg-zinc-950 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-gray-500 mb-2">
                  <span>{role.location}</span>
                  <span>•</span>
                  <span>{role.type}</span>
                </div>
                <h2 className="text-2xl font-display text-white mb-2">
                  {role.title}
                </h2>
                <p className="text-gray-400 text-sm max-w-xl">{role.summary}</p>
              </div>
              <Link href="/contact">
                <Button variant="outline" size="md">
                  Apply via Concierge
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-gray-400 text-sm">
            Don&apos;t see your discipline listed? Send your portfolio or CV to our studio team.
          </p>
          <Link href="/contact">
            <Button variant="primary">Get in Touch</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
