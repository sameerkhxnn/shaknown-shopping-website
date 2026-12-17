import Link from 'next/link';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
      <div className="text-center max-w-md w-full">
        <h1 className="text-5xl font-bold mb-4">Website is Working</h1>
        <p className="text-xl text-gray-400 mb-8">
          The Next.js App Router server and styling are running properly.
        </p>

        <div className="bg-green-900/20 border border-green-500 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2 text-green-400">Status Check</h2>
          <ul className="text-left space-y-2 text-sm text-gray-200">
            <li>Next.js Server: Running</li>
            <li>TypeScript: Compiled</li>
            <li>Tailwind CSS: Working</li>
            <li>Routing: Active</li>
          </ul>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="block bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition font-medium"
          >
            Go to Home Page
          </Link>
          <Link
            href="/shop"
            className="block bg-white/10 border border-white text-white px-6 py-3 rounded hover:bg-white/20 transition font-medium"
          >
            Go to Shop Page
          </Link>
          <Link
            href="/3d-collection"
            className="block bg-white/10 border border-white text-white px-6 py-3 rounded hover:bg-white/20 transition font-medium"
          >
            Go to 3D Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
