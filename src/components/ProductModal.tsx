import React, { useState } from 'react';
import { 
  X, 
  Star, 
  CheckCircle2, 
  ShoppingBag, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles,
  Info,
  Clock,
  Droplet
} from 'lucide-react';
import { Product } from '../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../utils/nutritionUtils';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, flavor?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedFlavor, setSelectedFlavor] = useState<string>(
    product.defaultFlavor || (product.flavors && product.flavors[0]) || ''
  );
  const [activeTab, setActiveTab] = useState<'benefits' | 'howToUse' | 'ingredients' | 'nutrition'>('benefits');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedFlavor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200 border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="product-modal-close-btn"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          
          {/* Left Column: Image & Highlights */}
          <div className="md:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-gray-50 aspect-square flex items-center justify-center p-4 border border-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#0f3822] text-white shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Quick Specs Pill Box */}
            <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-100/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 font-medium">Net Quantity / Size:</span>
                <span className="font-bold text-[#0f3822]">{product.size}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 font-medium">Total Servings:</span>
                <span className="font-bold text-[#0f3822]">~{product.servings} Servings</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 font-medium">Authenticity:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Genuine Sealed
                </span>
              </div>
            </div>

            {/* Nutrition Highlights Chips */}
            {product.nutritionHighlights && product.nutritionHighlights.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {product.nutritionHighlights.map((stat, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-center">
                    <p className="text-xs font-extrabold text-[#0f3822]">{stat.value}</p>
                    <p className="text-[10px] text-gray-500 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information, Flavors & Actions */}
          <div className="md:col-span-7 flex flex-col">
            
            {/* Category & Rating */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-md">
                {product.subcategory}
              </span>
              <div className="flex items-center gap-1 text-xs">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-gray-900">{product.rating}</span>
                <span className="text-gray-400">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Title & Hindi */}
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
              {product.name}
            </h2>
            {product.hindiName && (
              <p className="text-sm font-semibold text-emerald-800 mt-0.5 mb-3">
                {product.hindiName}
              </p>
            )}

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 py-3 border-y border-gray-100 my-2">
              <div>
                <span className="text-[11px] text-gray-500 block font-medium">Club Member Price:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[#0f3822]">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    MRP {formatINR(product.mrp)}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                Save {discountPercent}% OFF
              </span>
            </div>

            {/* Flavor Selection if applicable */}
            {product.flavors && product.flavors.length > 0 && (
              <div className="my-3 space-y-1.5">
                <label className="text-xs font-bold text-gray-800 flex items-center justify-between">
                  <span>Choose Flavor:</span>
                  <span className="text-emerald-700 font-semibold">{selectedFlavor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flv, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedFlavor(flv)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        selectedFlavor === flv
                          ? 'bg-[#0f3822] text-white shadow-sm'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200/80'
                      }`}
                    >
                      {flv}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs for detailed content */}
            <div className="flex items-center gap-1 border-b border-gray-200 mt-3 mb-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`py-2 px-3 border-b-2 transition-colors ${
                  activeTab === 'benefits'
                    ? 'border-emerald-600 text-emerald-900'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Key Benefits
              </button>
              <button
                onClick={() => setActiveTab('howToUse')}
                className={`py-2 px-3 border-b-2 transition-colors ${
                  activeTab === 'howToUse'
                    ? 'border-emerald-600 text-emerald-900'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                How to Use
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`py-2 px-3 border-b-2 transition-colors ${
                  activeTab === 'ingredients'
                    ? 'border-emerald-600 text-emerald-900'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Ingredients
              </button>
            </div>

            {/* Tab Contents */}
            <div className="text-xs text-gray-700 leading-relaxed mb-6 min-h-[100px]">
              {activeTab === 'benefits' && (
                <div className="space-y-2">
                  <p className="text-gray-600 mb-2">{product.description}</p>
                  {product.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'howToUse' && (
                <div className="space-y-3 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#0f3822] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-gray-900 block">Recommended Usage Instructions:</strong>
                      <p className="text-gray-600 mt-1">{product.howToUse}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-emerald-800 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                    💡 Tip from Coach Aman Sir: Combine with consistent daily hydration (3 to 4 Liters) for maximum efficacy and metabolism acceleration.
                  </p>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-2">
                  <p className="font-bold text-gray-800">Scientifically Sourced Actives:</p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    {product.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto pt-4 border-t border-gray-100">
              <button
                onClick={handleAdd}
                id="modal-add-to-plan-btn"
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  added 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? 'Added to Inquiry Plan! ✓' : 'Add to Inquiry Plan'}</span>
              </button>

              <a
                href={generateSingleProductWhatsAppUrl(product, selectedFlavor)}
                target="_blank"
                rel="noopener noreferrer"
                id="modal-whatsapp-order-btn"
                className="py-3 px-4 rounded-xl text-xs font-bold bg-[#0f3822] hover:bg-[#14532d] text-white transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Order Directly on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
