import React from 'react';
import { 
  Phone, 
  MapPin, 
  Instagram, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Leaf, 
  Clock, 
  MessageCircle 
} from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  return (
    <footer className="bg-[#0b2617] text-emerald-100/90 pt-16 pb-12 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-emerald-900/60">
          
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center text-emerald-950 shadow-md">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-xl text-white font-display">
                  JP & SONS NUTRITION
                </h3>
                <p className="text-[11px] text-emerald-300 font-semibold tracking-wider uppercase">
                  Health • Energy • Transformation
                </p>
              </div>
            </div>

            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Official wellness coaching and nutrition center in Bhonda, Jaunpur, Uttar Pradesh. Guided by Mr. Aman Sir to help families adopt healthy active lifestyles with balanced nutrition.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={COACH_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-900/70 hover:bg-emerald-800 text-white transition-colors border border-emerald-700/50"
                title="WhatsApp Coach"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
              </a>
              <a
                href={`tel:${COACH_DETAILS.phoneRaw}`}
                className="p-2.5 rounded-xl bg-emerald-900/70 hover:bg-emerald-800 text-white transition-colors border border-emerald-700/50"
                title="Call Coach"
              >
                <Phone className="w-4 h-4 text-emerald-300" />
              </a>
              <a
                href={COACH_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-pink-950/70 hover:bg-pink-900 text-pink-300 transition-colors border border-pink-800/50"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors"
                >
                  Products & Shakes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('goal-stacks')}
                  className="hover:text-white transition-colors"
                >
                  30-Day Combos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('bmi-calculator')}
                  className="hover:text-white transition-colors"
                >
                  BMI & Diet Tool
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('transformations')}
                  className="hover:text-white transition-colors"
                >
                  Transformation Stories
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('coach')}
                  className="hover:text-white transition-colors"
                >
                  Coach Aman Sir
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('center')}
                  className="hover:text-white transition-colors"
                >
                  Bhonda, Jaunpur Center
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Nutrition Stacks */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Targeted Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors text-left"
                >
                  Weight Management & Fat Loss
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors text-left"
                >
                  Afresh Energy & Metabolism Booster
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors text-left"
                >
                  Personalized Protein & Lean Muscle
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors text-left"
                >
                  Digestive Aloe & Gut Health
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateToSection('products')}
                  className="hover:text-white transition-colors text-left"
                >
                  Skin Collagen & Anti-Aging
                </button>
              </li>
            </ul>
          </div>

          {/* Center Address & Contact info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Bhonda, Jaunpur Center Info
            </h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>JP & Sons Nutrition</strong><br />
                  Vill-Bhonda, Post-Bhonda,<br />
                  Dist-Bhonda, Jaunpur, UP - 221201
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Coach: <strong className="text-white">+91 87262 47775</strong></span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Mon-Sat: 7 AM – 8 PM | Sun: 8 AM – 2 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Health Disclaimer & FSSAI Note */}
        <div className="py-6 border-b border-emerald-900/60 text-[11px] text-emerald-300/70 leading-relaxed space-y-2">
          <p>
            <strong className="text-emerald-200">Quality & Health Disclaimer:</strong> All nutritional supplements distributed by <b>JP & Sons</b> Nutrition through <a href="https://www.herbalife.com/en-in/u/category/all-products?utm_source=S-Herbalife-Search&utm_medium=CPC&utm_campaign=S-Awareness&utm_product=S-products&gad_source=1&gad_campaignid=20877704392&gbraid=0AAAAAoP5TcvBT1hBbtAELw2c47nR2aM-U&gclid=CjwKCAjwqJXUBhBNEiwA8BgG7jnHJ4peEG01eglSlU3CxDOcJ25ZjTyentoB5ij2dLlh737MOjsLVBoCG20QAvD_BwE" target="_blank" rel="noopener noreferrer" className="text-emerald-200 hover:underline">Herbal Life</a> are genuine dietary food supplements intended to promote overall health, vitality, and balanced nutrition. These products are not intended to diagnose, treat, cure, or prevent any medical disease. Weight loss and fitness outcomes vary from individual to individual based on metabolic rate, caloric adherence, and physical activity.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-400/80">
          <p>
            © {new Date().getFullYear()} JP & Sons Nutrition. All Rights Reserved. Proprietor: Mr. Aman Sir.
          </p>
          <p className="flex items-center gap-1">
            <span>Dedicated to Healthy Living in Bhonda, Jaunpur</span>
            <Leaf className="w-3.5 h-3.5 text-emerald-400" />
          </p>
        </div>

      </div>
    </footer>
  );
};
