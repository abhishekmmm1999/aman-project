import React from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Compass, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck,
  ExternalLink,
  Navigation,
  MessageCircle
} from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';

export const CenterInfo: React.FC = () => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Bhonda Jaunpur Uttar Pradesh 221201')}`;

  return (
    <section id="center" className="py-14 sm:py-20 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span>Visit Our Physical Nutrition Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
            JP & Sons Nutrition Center, Jaunpur
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Conveniently located in Bhonda, Jaunpur. Visit us for complimentary body composition scanning, live shake tastings, and in-person counseling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Center Details & Schedule */}
          <div className="lg:col-span-6 bg-[#fbfbf9] rounded-3xl p-5 sm:p-8 border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-[#0f3822] flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-700" />
                <span>Center Location & Contact Details</span>
              </h3>

              {/* Address Card */}
              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Postal Address:</p>
                    <p className="text-sm font-bold text-gray-900 leading-snug">
                      JP & Sons Nutrition Center
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Vill-Bhonda, Post-Bhonda, Dist-Jaunpur, Uttar Pradesh
                    </p>
                    <p className="text-xs font-bold text-emerald-800 mt-0.5">
                      PIN Code: 221201
                    </p>
                  </div>
                </div>
              </div>

              {/* Consultation Photo Card */}
              <div className="rounded-2xl overflow-hidden border border-emerald-200/90 relative aspect-[16/9] shadow-sm">
                <img 
                  src={COACH_DETAILS.consultationImage} 
                  alt="Aman Sir Consultation at Jaunpur Center" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-400 text-emerald-950 px-2 py-0.5 rounded-full">
                      In-Person Scanning Hub
                    </span>
                    <p className="text-white text-xs font-bold mt-1">
                      Live Body Composition & Diet Counseling at Bhonda Center
                    </p>
                  </div>
                </div>
              </div>

              {/* Timings Card */}
              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Operating Hours:</p>
                    <p className="text-xs font-bold text-gray-900">
                      Monday to Saturday: <span className="text-emerald-800 font-semibold">7:00 AM – 8:00 PM</span>
                    </p>
                    <p className="text-xs font-bold text-gray-900 mt-0.5">
                      Sunday: <span className="text-emerald-800 font-semibold">8:00 AM – 2:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Proprietor & Direct Phone */}
              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Proprietor & Direct Helpline:</p>
                    <p className="text-sm font-bold text-gray-900">
                      Mr. Aman Sir: <a href={`tel:${COACH_DETAILS.phoneRaw}`} className="text-[#0f3822] hover:underline font-extrabold">+91 87262 47775</a>
                    </p>
                    <p className="text-xs text-pink-700 font-semibold mt-0.5 flex items-center gap-1">
                      <Instagram className="w-3.5 h-3.5 text-pink-600" /> Instagram: @{COACH_DETAILS.instagram}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="center-open-maps-btn"
                className="py-3 px-4 rounded-xl text-xs font-bold bg-[#0f3822] hover:bg-[#14532d] text-white flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={`tel:${COACH_DETAILS.phoneRaw}`}
                id="center-call-now-btn"
                className="py-3 px-4 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-700" />
                <span>Call Before Visiting</span>
              </a>
            </div>

          </div>

          {/* In-Center Facilities Showcase */}
          <div className="lg:col-span-6 bg-gradient-to-br from-emerald-900 via-[#14532d] to-[#0f3822] text-white rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-emerald-950 uppercase tracking-wider">
                Center Experience
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display leading-tight">
                What Can You Do at JP & Sons Nutrition Center?
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                Step in anytime during club hours to experience healthy living firsthand in a supportive, energizing community atmosphere.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Free Full Body Fat & Visceral Scan</h4>
                    <p className="text-[11px] text-emerald-200 mt-0.5">Know your precise body fat percentage, skeletal muscle mass, hydration index, and metabolic age on medical-grade sensors.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Fresh Nutritional Shake & Afresh Bar</h4>
                    <p className="text-[11px] text-emerald-200 mt-0.5">Taste fresh Formula 1 shakes in delicious Kulfi, Chocolate, or Mango, mixed fresh on the spot.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">100% Genuine Sealed Stock Pickup</h4>
                    <p className="text-[11px] text-emerald-200 mt-0.5">Instant on-counter purchase with direct bill, warranty of freshness, and verified QR batch security.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Face-to-Face Counseling with Mr. Aman Sir</h4>
                    <p className="text-[11px] text-emerald-200 mt-0.5">Sit down together to review your previous medical history, daily routine, and construct your diet chart.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-800 flex items-center justify-between text-xs text-emerald-200">
              <span>📍 Vill-Bhonda, Jaunpur (221201)</span>
              <span className="text-amber-300 font-bold">Open Today</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
