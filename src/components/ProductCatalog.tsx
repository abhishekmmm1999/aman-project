import React, { useState, useMemo } from 'react';
import { 
  Scale, 
  Zap, 
  ShieldCheck, 
  Activity, 
  HeartHandshake, 
  Sparkles, 
  Filter, 
  Search,
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES } from '../data/nutritionData';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onAddToCart: (product: Product, flavor?: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onQuickView
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGoalTag, setSelectedGoalTag] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  // Collect all unique goal tags
  const allGoalTags = useMemo(() => {
    const set = new Set<string>();
    products.forEach(p => p.goalTags.forEach(tag => set.add(tag)));
    return Array.from(set);
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        // Category filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }
        // Goal tag filter
        if (selectedGoalTag !== 'all' && !product.goalTags.includes(selectedGoalTag)) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = product.name.toLowerCase().includes(q);
          const matchesHindi = product.hindiName?.toLowerCase().includes(q);
          const matchesDesc = product.description.toLowerCase().includes(q);
          const matchesSub = product.subcategory.toLowerCase().includes(q);
          if (!matchesName && !matchesHindi && !matchesDesc && !matchesSub) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.reviewCount - a.reviewCount; // featured / default
      });
  }, [products, selectedCategory, selectedGoalTag, searchQuery, sortBy]);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale': return <Scale className="w-4 h-4" />;
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4" />;
      case 'Activity': return <Activity className="w-4 h-4" />;
      case 'HeartHandshake': return <HeartHandshake className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSelectedGoalTag('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section id="products" className="py-16 bg-[#fbfbf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Authentic Product Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
              Nutritional Formulas & Shakes
            </h2>
            <p className="text-sm text-gray-600 mt-1 max-w-xl">
              100% Genuine, sealed wellness products available for pickup at our Jaunpur Center or home delivered with personal coaching.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-500">
              Showing {filteredProducts.length} Products
            </span>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CATEGORIES.map(category => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                id={`cat-btn-${category.id}`}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  isActive
                    ? 'bg-[#0f3822] text-white shadow-md shadow-emerald-950/10'
                    : 'bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-900 border border-gray-200'
                }`}
              >
                {getCategoryIcon(category.iconName)}
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Search, Goal Pills & Sort Filters Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search formulas by name, flavor, ingredient or benefit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                <option value="featured">Featured / Most Popular</option>
                <option value="rating">Highest Rated ★</option>
                <option value="price-low">Price: Low to High (₹)</option>
                <option value="price-high">Price: High to Low (₹)</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="md:col-span-2">
              <button
                onClick={handleResetFilters}
                className="w-full py-2.5 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-600 flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

          </div>

          {/* Goal Filter Chips */}
          <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-gray-100 text-xs">
            <span className="font-bold text-gray-500 flex items-center gap-1">
              <Filter className="w-3 h-3" />
              Goal Filter:
            </span>
            <button
              onClick={() => setSelectedGoalTag('all')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                selectedGoalTag === 'all'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Goals
            </button>
            {allGoalTags.slice(0, 7).map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedGoalTag(tag)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                  selectedGoalTag === tag
                    ? 'bg-emerald-800 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 p-8 max-w-md mx-auto">
            <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">No products found</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              We couldn’t find products matching your filters. Try resetting the search or category.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-emerald-800 text-white text-xs font-bold rounded-xl"
            >
              View All Nutrition Products
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
