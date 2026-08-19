import React, { useState } from 'react';
import { Star, ShoppingBag, MessageCircle, Eye, CheckCircle, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatINR, generateSingleProductWhatsAppUrl } from '../utils/nutritionUtils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, flavor?: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView
}) => {
  const [selectedFlavor, setSelectedFlavor] = useState<string>(
    product.defaultFlavor || (product.flavors && product.flavors[0]) || ''
  );
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedFlavor);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="flex flex-col bg-white rounded-2xl border border-gray-200/90 hover:border-emerald-500/70 hover:shadow-xl transition-all duration-300 overflow-hidden group">
      
      {/* Product Image Stage */}
      <div className="relative h-56 bg-gray-50 overflow-hidden flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#0f3822] text-white shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-emerald-950 shadow-sm w-max">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick View Button on Image */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 backdrop-blur-sm text-gray-700 hover:text-emerald-800 hover:bg-white shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200"
          title="Quick View Details"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Subcategory Label */}
        <div className="absolute bottom-3 left-3">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/90 backdrop-blur-sm text-gray-700 border border-gray-200/60">
            {product.subcategory}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Rating & Servings */}
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-gray-900">{product.rating}</span>
            <span className="text-gray-400 text-[11px]">({product.reviewCount})</span>
          </div>
          <span className="text-[11px] text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded-md">
            {product.size}
          </span>
        </div>

        {/* Product Title & Hindi Name */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-base font-bold text-gray-900 group-hover:text-[#0f3822] cursor-pointer transition-colors leading-snug line-clamp-2"
        >
          {product.name}
        </h3>
        {product.hindiName && (
          <p className="text-[11px] text-emerald-800 font-medium mt-0.5 mb-2 line-clamp-1">
            {product.hindiName}
          </p>
        )}

        {/* Flavor Selector if product has flavors */}
        {product.flavors && product.flavors.length > 0 && (
          <div className="mb-3 mt-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1">
              Select Flavor:
            </label>
            <select
              value={selectedFlavor}
              onChange={(e) => setSelectedFlavor(e.target.value)}
              className="w-full text-xs bg-emerald-50/50 border border-emerald-200 rounded-lg px-2.5 py-1.5 font-medium text-emerald-950 focus:outline-none focus:ring-1 focus:ring-emerald-600 cursor-pointer"
            >
              {product.flavors.map((flavor, i) => (
                <option key={i} value={flavor}>
                  {flavor}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Key Benefit Highlights */}
        <div className="space-y-1 my-2 flex-grow">
          {product.benefits.slice(0, 2).map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-1.5 text-[11px] text-gray-600 leading-tight">
              <CheckCircle className="w-3 h-3 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-1">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Price Row */}
        <div className="pt-3 border-t border-gray-100 flex items-baseline justify-between mb-4">
          <div>
            <span className="text-xs text-gray-400 block font-medium">Club Price</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-[#0f3822]">
                {formatINR(product.price)}
              </span>
              <span className="text-xs text-gray-400 line-through">
                {formatINR(product.mrp)}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
            100% Genuine
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          {/* Add to Inquiry Cart Button */}
          <button
            onClick={handleAdd}
            id={`add-to-cart-${product.id}`}
            className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              addedAnimation 
                ? 'bg-emerald-600 text-white' 
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{addedAnimation ? 'Added! ✓' : 'Add to Plan'}</span>
          </button>

          {/* Direct WhatsApp Order */}
          <a
            href={generateSingleProductWhatsAppUrl(product, selectedFlavor)}
            target="_blank"
            rel="noopener noreferrer"
            id={`whatsapp-order-${product.id}`}
            className="py-2 px-2.5 rounded-xl text-xs font-bold bg-[#0f3822] hover:bg-[#14532d] text-white transition-all flex items-center justify-center gap-1.5 shadow-sm"
            title="Order directly on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
