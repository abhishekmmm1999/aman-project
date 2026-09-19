import React from 'react';
import { 
  Award, 
  Phone, 
  Instagram, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles, 
  HeartHandshake, 
  ShieldCheck, 
  Users, 
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';

interface CoachSectionProps {
  onBookConsultation: () => void;
}

export const CoachSection: React.FC<CoachSectionProps> = ({ onBookConsultation }) => {
  return (
    <section id="coach" className="py-14 sm:py-20 bg-[#fbfbf9] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-gray-200 shadow-xl overflow-hidden relative">
          
          {/* Subtle green ambient background accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Left Coach Image / Visual Bio Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              
              <div className="relative w-full max-w-sm">
                <div className="aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-tr from-[#0f3822] via-[#166534] to-[#15803d] p-1.5 shadow-2xl">
                  <div className="w-full h-full rounded-xl overflow-hidden bg-emerald-950 flex items-center justify-center relative">
                    <img 
                      src={COACH_DETAILS.coachImage} 
                      alt="Mr. Aman Sir — Certified Wellness Coach" 
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-emerald-950 uppercase tracking-wider w-max mb-1.5 shadow-sm">
                        Proprietor & Mentor
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                        {COACH_DETAILS.name}
                      </h3>
                      <p className="text-base text-emerald-200 font-medium mt-0.5">
                        {COACH_DETAILS.title1}
                      </p>
                      <p className="text-xs text-emerald-200 font-medium mt-0.5">
                        {COACH_DETAILS.title}
                      </p>
                      <p className="text-[11px] text-emerald-300/90 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>Bhonda, Jaunpur Center (PIN 221201)</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-3 sm:-bottom-4 -right-1 sm:-right-2 bg-white rounded-2xl p-3 sm:p-3.5 shadow-xl border border-gray-100 flex items-center gap-2.5 sm:gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold text-sm shadow-sm">
                    2+
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-900">Years Active</p>
                    <p className="text-[10px] text-gray-500 font-semibold">{COACH_DETAILS.activeClients}</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Chips */}
              <div className="mt-7 sm:mt-8 flex flex-wrap justify-center gap-2.5 w-full">
                <a
                  href={`tel:${COACH_DETAILS.phoneRaw}`}
                  id="coach-call-pill-btn"
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-bold bg-[#0f3822] hover:bg-[#166534] text-white flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Call: {COACH_DETAILS.phone}</span>
                </a>

                <a
                  href={COACH_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="coach-insta-pill-btn"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-pink-50 hover:bg-pink-100 text-pink-900 border border-pink-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-600" />
                  <span>@{COACH_DETAILS.instagram}</span>
                </a>
              </div>

            </div>

            {/* Right Column: Coaching Philosophy & Pillars */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-2.5">
                  <Award className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Personalized Wellness Coaching</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
                  Guiding Your Health Journey with Science & Sincerity
                </h2>
                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                  {COACH_DETAILS.bio}
                </p>
              </div>

              {/* Coaching Philosophy Highlight */}
              <div className="bg-gradient-to-r from-[#0f3822] to-[#166534] text-white p-5 rounded-2xl space-y-1.5 shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Our Core Golden Rule
                </span>
                <p className="text-base sm:text-lg font-black tracking-tight leading-snug">
                  &ldquo;80% Cellular Nutrition + 20% Physical Activity = 100% Mindset&rdquo;
                </p>
                <p className="text-xs text-emerald-100">
                  We don&apos;t believe in crash starvation diets or exhausting gym hours. We replenish your body at the cellular level so metabolism naturally accelerates.
                </p>
              </div>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">Personalized Indian Diet Charts</h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">Customized to your daily routine, food preferences (veg/non-veg), and work schedule.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">Daily WhatsApp Meal Verification</h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">Send photos of your plates daily to get instant correction and motivation.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">Weekly Body Fat & Inch Analysis</h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">Track visceral fat, muscle mass, metabolic age, and water percentage weekly.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">100% Genuine Certified Stock</h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">Directly sourced sealed authentic supplements with complete quality guarantee.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={onBookConsultation}
                  className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0f3822] hover:bg-[#14532d] flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Book Free 1-on-1 Consultation</span>
                </button>

                <a
                  href={COACH_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>Chat with Aman Sir on WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
