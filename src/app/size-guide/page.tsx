import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Size Guide — Shaknown',
  description: 'Detailed garment measurements and fit guidance for Shaknown collections.',
};

const sizeChart = [
  { size: 'XS', chest: '34–36"', waist: '27–29"', shoulder: '17.0"', length: '26.5"' },
  { size: 'S', chest: '36–38"', waist: '29–31"', shoulder: '17.8"', length: '27.5"' },
  { size: 'M', chest: '38–40"', waist: '31–33"', shoulder: '18.5"', length: '28.5"' },
  { size: 'L', chest: '40–42"', waist: '33–35"', shoulder: '19.3"', length: '29.5"' },
  { size: 'XL', chest: '42–44"', waist: '35–37"', shoulder: '20.0"', length: '30.5"' },
  { size: 'XXL', chest: '44–46"', waist: '37–39"', shoulder: '20.8"', length: '31.5"' },
];

export default function SizeGuidePage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          Fit &amp; Proportions
        </p>
        <h1 className="text-5xl lg:text-6xl font-display text-white mb-6">
          Size Guide
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl">
          Tailored silhouettes are cut true to size. Oversized and dropped-shoulder
          showroom tees feature an intentionally relaxed drape.
        </p>

        <div className="border border-white/10 bg-zinc-950 overflow-x-auto mb-12">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-widest text-gray-400">
                <th className="py-4 px-6">Size</th>
                <th className="py-4 px-6">Chest</th>
                <th className="py-4 px-6">Waist</th>
                <th className="py-4 px-6">Shoulder</th>
                <th className="py-4 px-6">Length</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {sizeChart.map((row) => (
                <tr key={row.size} className="border-b border-white/5 last:border-none">
                  <td className="py-4 px-6 font-medium text-white">{row.size}</td>
                  <td className="py-4 px-6">{row.chest}</td>
                  <td className="py-4 px-6">{row.waist}</td>
                  <td className="py-4 px-6">{row.shoulder}</td>
                  <td className="py-4 px-6">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link href="/shop">
            <Button variant="primary">Return to Shop</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline">Request Fit Advice</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
