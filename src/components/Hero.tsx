import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  Star,
  Activity,
  Zap,
  TrendingDown,
  Dumbbell
} from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';

interface HeroProps {
  onExploreProducts: () => void;
  onBookConsultation: () => void;
  onSelectGoal: (category: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onBookConsultation,
  onSelectGoal
}) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#f2f7f4] via-[#fbfbf9] to-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-gray-100">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Messaging */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Verification Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300/60 text-emerald-900 text-xs font-bold tracking-wide shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Official Nutrition & Wellness Center — Bhonda, Jaunpur, UP</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#0f3822] tracking-tight leading-[1.15] font-display">
              Scientifically Balanced Nutrition. <br />
              <span className="text-[#16a34a] bg-clip-text">
                Real, Sustainable
              </span> Life Transformation.
            </h1>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl font-normal">
              Welcome to <strong>JP & Sons Nutrition</strong>, where certified coach <strong>Mr. Aman Sir</strong>, provides personalized guidance and nutrition plans to help you manage your weight, support your fitness, meet your nutritional needs, and improve your skincare with genuine meal-replacement products and metabolism-supporting tea mixes.
            </p>

            {/* Quick Goal Selector Chips */}
            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Choose your health & fitness goal:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onSelectGoal('weight-management')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <TrendingDown className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white" />
                  <span>Weight & Fat Loss</span>
                </button>

                <button
                  onClick={() => onSelectGoal('energy-fitness')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Energy & Stamina (Afresh)</span>
                </button>

                <button
                  onClick={() => onSelectGoal('weight-management')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Dumbbell className="w-3.5 h-3.5 text-blue-600" />
                  <span>Lean Muscle & Protein</span>
                </button>

                <button
                  onClick={() => onSelectGoal('digestive-health')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Activity className="w-3.5 h-3.5 text-teal-600" />
                  <span>Gut & Digestion (Aloe)</span>
                </button>

                <button
                  onClick={() => onSelectGoal('skin-targeted')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  <span>Glowing Skin & Collagen</span>
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
              <button
                onClick={onExploreProducts}
                id="hero-explore-products-btn"
                className="px-6 py-3.5 rounded-xl font-bold text-white bg-[#0f3822] hover:bg-[#14532d] shadow-lg shadow-emerald-950/15 flex items-center justify-center gap-2 group transition-all"
              >
                <span>Explore Nutrition Formulas</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onBookConsultation}
                id="hero-free-diet-plan-btn"
                className="px-6 py-3.5 rounded-xl font-bold text-[#0f3822] bg-emerald-100/90 hover:bg-emerald-200 border border-emerald-300/80 flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>Get Free Personalized Diet Plan</span>
              </button>

              <a
                href={COACH_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-direct-btn"
                className="p-3.5 rounded-xl font-bold text-emerald-700 hover:text-emerald-800 bg-white border border-emerald-200 hover:border-emerald-400 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                title="Direct WhatsApp with Aman Sir"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-xs sm:hidden">WhatsApp Coach</span>
              </a>
            </div>

            {/* Trust Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs text-gray-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>100% Genuine Sealed Stock</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Free Weekly Progress Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Doorstep Delivery Across India</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Card & Coach Credibility */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Showcase Card */}
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-emerald-950/10 border border-gray-100">
              
              {/* Top Banner inside card with Aman Sir photo */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-600 flex-shrink-0 shadow-sm">
                    <img 
                      src={COACH_DETAILS.coachImage} 
                      alt="Mr. Aman Sir" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-[#0f3822]">Mr. Aman Sir</h2>
                    <p className="text-[11px] text-gray-500 font-medium">Head Wellness Coach</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full text-xs font-bold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9 / 5.0</span>
                </div>
              </div>

              {/* Central Nutrition Visual Mockup */}
              <div className="my-5 relative rounded-2xl overflow-hidden bg-gradient-to-tr from-emerald-900 to-[#14532d] text-white p-5">
                <div className="relative z-10 space-y-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-emerald-950 uppercase tracking-wider">
                    Jaunpur Wellness Protocol
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold leading-tight">
                    80% Nutrition + 20% Workout & Diet = 100% Guaranteed Transformation
                  </h3>
                  <div className="space-y-1.5 text-xs text-emerald-100 font-normal">
                    <p>✔ Formula 1 Nutritional Meal Replacement Shake</p>
                    <p>✔ Personalized Protein Powder for Lean Muscle</p>
                    <p>✔ Refreshing Afresh Energy & Fat Burner Tea</p>
                    <p>✔ Dedicated WhatsApp Guidance & Meal Verification</p>
                  </div>
                </div>
                {/* Visual subtle overlay */}
                <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-15">
                  <Award className="w-48 h-48 text-white" />
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 text-center pt-2">
                <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                  <p className="text-lg font-black text-[#0f3822]">100+</p>
                  <p className="text-[10px] font-semibold text-gray-600">Transformations</p>
                </div>
                <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                  <p className="text-lg font-black text-[#0f3822]">2+ Yrs</p>
                  <p className="text-[10px] font-semibold text-gray-600">Experience</p>
                </div>
                <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                  <p className="text-lg font-black text-[#0f3822]">100%</p>
                  <p className="text-[10px] font-semibold text-gray-600">Authentic</p>
                </div>
              </div>

              {/* Direct Call Button inside card */}
              <a
                href={`tel:${COACH_DETAILS.phoneRaw}`}
                id="hero-card-direct-call"
                className="mt-4 w-full py-3 rounded-xl font-bold text-xs bg-[#0f3822] hover:bg-[#166534] text-white flex items-center justify-center gap-2 transition-colors"
              >
                <span>Call Center: +91 87262 47775</span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
