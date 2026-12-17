'use client';

import { useEffect, useMemo, useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import Button from '@/components/ui/Button';
import { allCatalogProducts } from '@/lib/catalog';
import { Category, SortOption } from '@/lib/types';

const categories: { label: string; value: Category }[] = [
  { label: 'All Products', value: 'all' },
  { label: 'Tops', value: 'tops' },
  { label: 'Bottoms', value: 'bottoms' },
  { label: 'Outerwear', value: 'outerwear' },
  { label: 'Accessories', value: 'accessories' },
];

const sortOptions: { label: string; value: SortOption }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
];

const validCategories = new Set<Category>(['all', 'tops', 'bottoms', 'outerwear', 'accessories']);

interface ShopClientProps {
  initialCategory?: string;
  initialFilter?: string;
}

export default function ShopClient({ initialCategory, initialFilter }: ShopClientProps) {
  const router = useRouter();

  const resolvedCategory: Category =
    initialCategory && validCategories.has(initialCategory as Category)
      ? (initialCategory as Category)
      : 'all';
  const resolvedNew = initialFilter === 'new';

  const [selectedCategory, setSelectedCategory] = useState<Category>(resolvedCategory);
  const [onlyNew, setOnlyNew] = useState<boolean>(resolvedNew);
  const [selectedSort, setSelectedSort] = useState<SortOption>(
    resolvedNew ? 'newest' : 'featured'
  );
  const [showFilters, setShowFilters] = useState(false);

  const [showNotifyForm, setShowNotifyForm] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyStatus, setNotifyStatus] = useState<'idle' | 'error' | 'saved'>('idle');

  useEffect(() => {
    setSelectedCategory(resolvedCategory);
    setOnlyNew(resolvedNew);
    if (resolvedNew) {
      setSelectedSort('newest');
    }
  }, [resolvedCategory, resolvedNew]);

  const updateUrlParams = (category: Category, newOnly: boolean) => {
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (newOnly) params.set('filter', 'new');
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    updateUrlParams(category, onlyNew);
  };

  const handleToggleNew = () => {
    const next = !onlyNew;
    setOnlyNew(next);
    if (next) setSelectedSort('newest');
    updateUrlParams(selectedCategory, next);
  };

  const filteredProducts = useMemo(() => {
    let filtered = [...allCatalogProducts];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (onlyNew) {
      filtered = filtered.filter((p) => p.new);
    }

    switch (selectedSort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return filtered;
  }, [selectedCategory, onlyNew, selectedSort]);

  const handleNotifySubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = notifyEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNotifyStatus('error');
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem('shaknown-newsletter') || '[]') as string[];
      if (!existing.includes(trimmed)) {
        localStorage.setItem('shaknown-newsletter', JSON.stringify([...existing, trimmed]));
      }
    } catch {
      // Ignore storage errors
    }
    setNotifyStatus('saved');
    setNotifyEmail('');
  };

  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-display text-white mb-4">
            {onlyNew ? 'New Arrivals' : 'Shop All'}
          </h1>
          <p className="text-gray-400 text-lg">
            {onlyNew
              ? 'Latest seasonal silhouettes and limited drops'
              : 'Discover our complete collection of premium fashion pieces'}
          </p>
        </motion.div>

        {/* Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 pb-8 border-b border-white/10"
        >
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            {/* Category Filters - Desktop */}
            <div className="hidden lg:flex gap-3 flex-wrap items-center">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleCategoryChange(category.value)}
                  className={`px-6 py-2 text-sm tracking-widest uppercase transition-all duration-300 ${
                    selectedCategory === category.value
                      ? 'bg-white text-black'
                      : 'bg-transparent text-gray-400 border border-white/20 hover:text-white hover:border-white'
                  }`}
                >
                  {category.label}
                </button>
              ))}
              <button
                onClick={handleToggleNew}
                className={`px-5 py-2 text-sm tracking-widest uppercase transition-all duration-300 ${
                  onlyNew
                    ? 'bg-white text-black'
                    : 'bg-transparent text-gray-400 border border-white/20 hover:text-white hover:border-white'
                }`}
              >
                New Only
              </button>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 text-white border border-white/20 px-6 py-3"
            >
              <SlidersHorizontal size={18} />
              <span className="text-sm tracking-widest uppercase">Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-4">
              <label
                htmlFor="shop-sort"
                className="text-sm text-gray-400 tracking-widest uppercase"
              >
                Sort By:
              </label>
              <select
                id="shop-sort"
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as SortOption)}
                className="bg-transparent text-white border border-white/20 px-4 py-2 text-sm focus:outline-none focus:border-white transition-colors cursor-pointer"
              >
                {sortOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className="bg-black"
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-6 pt-6 border-t border-white/10"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-medium tracking-wider uppercase text-sm">
                  Categories
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-400 hover:text-white"
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => {
                      handleCategoryChange(category.value);
                      setShowFilters(false);
                    }}
                    className={`px-4 py-3 text-sm tracking-widest uppercase transition-all duration-300 ${
                      selectedCategory === category.value
                        ? 'bg-white text-black'
                        : 'bg-transparent text-gray-400 border border-white/20'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    handleToggleNew();
                    setShowFilters(false);
                  }}
                  className={`px-4 py-3 text-sm tracking-widest uppercase transition-all duration-300 ${
                    onlyNew
                      ? 'bg-white text-black'
                      : 'bg-transparent text-gray-400 border border-white/20'
                  }`}
                >
                  New Only
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mb-8 text-gray-400 text-sm tracking-wider"
        >
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-24"
          >
            <p className="text-gray-400 text-lg mb-8">
              No products found matching your current filters.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('all');
                setOnlyNew(false);
                updateUrlParams('all', false);
              }}
            >
              View All Products
            </Button>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 pt-24 border-t border-white/10 text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-display text-white mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Our collections are constantly evolving. Sign up to be notified when
            new pieces arrive.
          </p>

          {!showNotifyForm ? (
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowNotifyForm(true)}
            >
              Notify Me
            </Button>
          ) : (
            <form
              onSubmit={handleNotifySubmit}
              noValidate
              className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={notifyEmail}
                onChange={(e) => {
                  setNotifyEmail(e.target.value);
                  if (notifyStatus !== 'idle') setNotifyStatus('idle');
                }}
                placeholder="Enter your email"
                aria-label="Email for new arrival notifications"
                className="flex-1 bg-transparent border border-white/25 px-5 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-white"
              />
              <Button type="submit" variant="primary" size="md">
                {notifyStatus === 'saved' ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Check size={16} /> Notified
                  </span>
                ) : (
                  'Subscribe'
                )}
              </Button>
            </form>
          )}
          {notifyStatus === 'error' && (
            <p className="mt-3 text-xs text-red-400">
              Please enter a valid email address.
            </p>
          )}
          {notifyStatus === 'saved' && (
            <p className="mt-3 text-xs text-emerald-400">
              You&apos;re on the preview notification list for upcoming drops.
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

