import React from 'react';
import { Sparkles, Check, ArrowRight, MessageCircle, ShoppingBag, ShieldCheck } from 'lucide-react';
import { WELLNESS_STACKS } from '../data/nutritionData';
import { formatINR, generateStackWhatsAppUrl } from '../utils/nutritionUtils';

interface GoalStacksProps {
  onBookConsultation: () => void;
  onExploreProducts: () => void;
}

export const GoalStacks: React.FC<GoalStacksProps> = ({
  onBookConsultation,
  onExploreProducts
}) => {
  return (
    <section id="goal-stacks" className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Targeted 30-Day Nutrition Protocols</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
            Curated Transformation Stacks
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Scientifically combined product kits formulated to accelerate your specific wellness goal under Mr. Aman Sir’s daily coaching.
          </p>
        </div>

        {/* Stacks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WELLNESS_STACKS.map((stack) => (
            <div 
              key={stack.id}
              className="relative flex flex-col bg-[#fbfbf9] rounded-2xl p-6 border border-gray-200 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Tag / Badge */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#0f3822] text-white">
                  {stack.tag}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">
                  {stack.discount}
                </span>
              </div>

              {/* Title & Hindi Subtitle */}
              <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-emerald-800 transition-colors">
                {stack.name}
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-0.5 mb-3">
                {stack.hindiName}
              </p>

              {/* Pricing */}
              <div className="flex items-baseline gap-2 py-2 border-y border-gray-100 my-2">
                <span className="text-xl font-extrabold text-[#0f3822]">
                  {formatINR(stack.price)}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  MRP {formatINR(stack.mrp)}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 leading-relaxed mb-4 flex-grow">
                {stack.description}
              </p>

              {/* What's Inside */}
              <div className="space-y-2 mb-6">
                <p className="text-[11px] font-bold text-gray-900 uppercase tracking-wider">
                  What’s Included:
                </p>
                {stack.products.map((prod, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{prod}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2 mt-auto">
                <a
                  href={generateStackWhatsAppUrl(stack.name, stack.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#0f3822] hover:bg-[#166534] text-white flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Order Combo via WhatsApp</span>
                </a>

                <button
                  onClick={onBookConsultation}
                  className="w-full py-2 rounded-xl font-semibold text-xs text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                >
                  Customize with Aman Sir
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0f3822] via-[#14532d] to-[#166534] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              Not sure which stack is right for your body?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
              Get a 100% Free Body Composition & Fat Analysis with Mr. Aman Sir. We will calculate your exact caloric deficit and protein requirement before starting any program.
            </p>
          </div>
          <button
            onClick={onBookConsultation}
            className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-emerald-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md flex-shrink-0"
          >
            Claim Free Diet Evaluation
          </button>
        </div>

      </div>
    </section>
  );
};
