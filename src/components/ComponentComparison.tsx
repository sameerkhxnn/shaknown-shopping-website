'use client';

export default function ComponentComparison() {
  return (
    <div className="bg-neutral-900 rounded-xl p-8 mb-12">
      <h3 className="text-2xl font-display text-white mb-6">
        Component Comparison
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-4 text-gray-400 font-medium uppercase tracking-wider text-xs">
                Feature
              </th>
              <th className="text-center py-4 px-4 text-white font-medium uppercase tracking-wider text-xs">
                Standard Version
              </th>
              <th className="text-center py-4 px-4 text-white font-medium uppercase tracking-wider text-xs">
                Advanced Version
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-300">
            <tr className="border-b border-white/5">
              <td className="py-4 px-4">Responsive Grid Layout</td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="py-4 px-4">Image Hover Zoom</td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="py-4 px-4">Product Badges</td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="py-4 px-4">Color Variation Dots</td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="py-4 px-4">Navigation Arrows</td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Framer Motion Animations</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Favorite Button</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Interactive Color Selector</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Quick Add Button</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Pagination Controls</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Page Indicators</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Multiple Badge Colors</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Gradient Backgrounds</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
            <tr className="border-b border-white/5 bg-white/5">
              <td className="py-4 px-4 font-medium">Staggered Card Animations</td>
              <td className="text-center py-4 px-4">
                <span className="text-gray-600">✗</span>
              </td>
              <td className="text-center py-4 px-4">
                <span className="text-green-400">✓</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-black/30 rounded-lg p-6 border border-white/10">
          <h4 className="text-white font-medium mb-2">Standard Version</h4>
          <p className="text-gray-400 text-sm mb-4">
            Perfect for minimal designs and faster load times. Clean, professional, and fully functional.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">Lightweight</span>
            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Fast</span>
          </div>
        </div>

        <div className="bg-black/30 rounded-lg p-6 border border-white/10">
          <h4 className="text-white font-medium mb-2">Advanced Version</h4>
          <p className="text-gray-400 text-sm mb-4">
            Feature-rich with premium interactions. Best for high-end luxury brands wanting maximum engagement.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded">Premium</span>
            <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded">Interactive</span>
          </div>
        </div>
      </div>
    </div>
  );
}
