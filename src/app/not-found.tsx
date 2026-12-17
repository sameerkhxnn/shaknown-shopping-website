import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-6 pt-24 pb-24">
      <div className="text-center max-w-lg">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
          404 · Page Not Found
        </p>
        <h1 className="text-5xl lg:text-7xl font-display text-white mb-6">
          Lost in Silhouette
        </h1>
        <p className="text-gray-400 mb-10 leading-relaxed">
          The page you requested could not be found. Return to the flagship home
          page or explore our latest garments.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-white text-black px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-gray-200 transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/shop"
            className="border border-white/25 text-white px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-white transition-colors"
          >
            Shop All
          </Link>
        </div>
      </div>
    </div>
  );
}
