import FeaturedProducts from '@/components/FeaturedProducts';
import FeaturedProductsAdvanced from '@/components/FeaturedProductsAdvanced';
import ComponentComparison from '@/components/ComponentComparison';

export default function DemoFeaturedPage() {
  return (
    <div className="bg-black min-h-screen pt-32">
      {/* Demo Header */}
      <div className="max-w-screen-2xl mx-auto px-6 mb-12">
        <h1 className="text-5xl font-display text-white mb-4">
          Featured Products Components
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          Two variations of premium featured product sections
        </p>

        {/* Comparison Table */}
        <ComponentComparison />
      </div>

      {/* Standard Version */}
      <div className="mb-20">
        <div className="max-w-screen-2xl mx-auto px-6 mb-6">
          <h2 className="text-2xl font-display text-white mb-2">
            Standard Version
          </h2>
          <p className="text-gray-400">
            Clean, minimal implementation with hover effects
          </p>
        </div>
        <FeaturedProducts />
      </div>

      {/* Advanced Version */}
      <div className="mb-20">
        <div className="max-w-screen-2xl mx-auto px-6 mb-6">
          <h2 className="text-2xl font-display text-white mb-2">
            Advanced Version
          </h2>
          <p className="text-gray-400">
            Enhanced with animations, pagination, and interactive features
          </p>
        </div>
        <FeaturedProductsAdvanced />
      </div>
    </div>
  );
}
