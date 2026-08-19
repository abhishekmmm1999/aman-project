import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  Phone, 
  Calendar, 
  Clock, 
  ShieldCheck,
  Award
} from 'lucide-react';
import { ConsultationRequest } from '../types';
import { COACH_DETAILS } from '../data/nutritionData';
import { generateConsultationWhatsAppUrl } from '../utils/nutritionUtils';

export const ConsultationSection: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationRequest>({
    fullName: '',
    phone: '',
    age: '',
    gender: 'Male',
    city: '',
    currentWeight: '',
    targetWeight: '',
    height: '',
    primaryGoal: 'Weight Loss (वजन घटाना)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    // Launch WhatsApp with filled details
    const waUrl = generateConsultationWhatsAppUrl(formData);
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="consultation" className="py-16 bg-gradient-to-b from-[#f2f7f4] via-white to-[#fbfbf9] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Explanatory Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>100% Free Health Assessment</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
              Request Your Free Customized Diet Chart
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              No generic meal plans. Mr. Aman Sir will personally evaluate your age, lifestyle, dietary habits, and metabolic rate to design a realistic step-by-step roadmap.
            </p>

            {/* What you will receive list */}
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                What’s Included in Your Free Consultation:
              </p>
              
              <div className="flex items-start gap-2.5 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Calorie & Protein Breakdown:</strong> Exact grams suited to your body weight.</span>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Indian Kitchen Meal Timing:</strong> Breakfast, lunch, evening snack & dinner routine.</span>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Authentic Shake Protocol:</strong> Ideal flavor combination & protein dosage.</span>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Direct WhatsApp Guidance:</strong> 1-on-1 access to Mr. Aman Sir for progress reviews.</span>
              </div>
            </div>

            {/* Direct Contact Backup */}
            <div className="bg-emerald-950 text-white p-5 rounded-2xl space-y-2">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Prefer to talk directly right now?
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${COACH_DETAILS.phoneRaw}`}
                  className="text-sm font-extrabold text-white hover:text-emerald-300 flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call: +91 87262 47775</span>
                </a>
              </div>
              <p className="text-[11px] text-emerald-300">
                Center Address: Vill-Bhonda, Post-Bhonda, Jaunpur - 221201
              </p>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-200">
            
            {submitted ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#0f3822]">
                  Consultation Request Sent!
                </h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Your details have been forwarded to Mr. Aman Sir’s WhatsApp. He will connect with your customized diet chart shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Fill in Your Details
                  </h3>
                  <p className="text-xs text-gray-500">
                    All information is strictly private and used solely for your wellness chart.
                  </p>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Full Name (पूरा नाम) *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      WhatsApp Mobile Number (मोबाइल) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Age, Gender & City */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Age (उम्र)
                    </label>
                    <input
                      type="number"
                      name="age"
                      placeholder="e.g. 32"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Gender (लिंग)
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                    >
                      <option value="Male">Male (पुरुष)</option>
                      <option value="Female">Female (महिला)</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      City / District (शहर)
                    </label>
                    <input
                      type="text"
                      name="city"
                      placeholder="e.g. Jaunpur, Varanasi"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Height, Current Weight, Target Weight */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Height (लंबाई)
                    </label>
                    <input
                      type="text"
                      name="height"
                      placeholder="e.g. 5 ft 8 in / 172 cm"
                      value={formData.height}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Current Weight (वर्तमान वजन)
                    </label>
                    <input
                      type="text"
                      name="currentWeight"
                      placeholder="e.g. 82 kg"
                      value={formData.currentWeight}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Target Weight (लक्ष्य वजन)
                    </label>
                    <input
                      type="text"
                      name="targetWeight"
                      placeholder="e.g. 70 kg"
                      value={formData.targetWeight}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Primary Wellness Goal */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Primary Goal (मुख्य लक्ष्य)
                  </label>
                  <select
                    name="primaryGoal"
                    value={formData.primaryGoal}
                    onChange={handleChange}
                    className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                  >
                    <option value="Weight Loss & Inch Loss (वजन घटाना)">Weight Loss & Inch Loss (वजन घटाना)</option>
                    <option value="Lean Muscle & Weight Gain (वजन और मांसपेशी बढ़ाना)">Lean Muscle & Weight Gain (वजन और मांसपेशी बढ़ाना)</option>
                    <option value="Energy, Stamina & Tea Replacement (एनर्जी व फुर्ती)">Energy, Stamina & Tea Replacement (एनर्जी व फुर्ती)</option>
                    <option value="Digestive Comfort & Gut Detox (पेट की समस्या / एसिडिटी)">Digestive Comfort & Gut Detox (पेट की समस्या / एसिडिटी)</option>
                    <option value="Glowing Skin & Anti-Aging (त्वचा का निखार)">Glowing Skin & Anti-Aging (त्वचा का निखार)</option>
                    <option value="Kids Healthy Growth & Immunity (बच्चों का पोषण)">Kids Healthy Growth & Immunity (बच्चों का पोषण)</option>
                  </select>
                </div>

                {/* Message / Health Notes */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Any Health Concerns or Questions (optional)
                  </label>
                  <textarea
                    name="message"
                    rows={2}
                    placeholder="e.g. Struggling with belly fat and thyroid, work night shifts..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="consultation-form-submit-btn"
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-[#0f3822] hover:bg-[#14532d] text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/15 transition-all"
                >
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Send My Details to Mr. Aman Sir via WhatsApp</span>
                </button>

                <p className="text-[11px] text-center text-gray-500">
                  🔒 We respect your privacy. No spam. Instant direct reply from Coach Aman Sir.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
