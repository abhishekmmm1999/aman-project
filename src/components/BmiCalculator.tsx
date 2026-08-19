import React, { useState, useMemo } from 'react';
import { 
  Scale, 
  Activity, 
  Flame, 
  Droplet, 
  Dumbbell, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { calculateBmiAnalysis } from '../utils/nutritionUtils';
import { COACH_DETAILS } from '../data/nutritionData';

interface BmiCalculatorProps {
  onBookConsultation: () => void;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ onBookConsultation }) => {
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [age, setAge] = useState<number>(30);
  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(78);
  const [activityLevel, setActivityLevel] = useState<'sedentary' | 'light' | 'moderate' | 'very_active'>('light');
  const [goal, setGoal] = useState<'loss' | 'gain' | 'maintain' | 'vitality'>('loss');

  const analysis = useMemo(() => {
    return calculateBmiAnalysis(weightKg, heightCm, age, gender, activityLevel, goal);
  }, [weightKg, heightCm, age, gender, activityLevel, goal]);

  const handleShareOnWhatsApp = () => {
    const message = `🌿 *My Free Health & BMI Analysis Report — JP & Sons Nutrition*
Hello Mr. Aman Sir,

I calculated my metrics on your website:
• *Gender / Age:* ${gender}, ${age} years
• *Height / Weight:* ${heightCm} cm | ${weightKg} kg
• *Calculated BMI:* ${analysis.bmi} (${analysis.category})
• *Target Goal:* ${goal === 'loss' ? 'Fat & Weight Loss' : goal === 'gain' ? 'Muscle & Weight Gain' : 'Daily Energy & Vitality'}
• *Ideal Weight Range:* ${analysis.idealWeightMin} - ${analysis.idealWeightMax} kg
• *Daily Calorie Target:* ${analysis.dailyCalories} kcal/day
• *Daily Protein Target:* ${analysis.dailyProtein} g/day
• *Recommended Water Intake:* ${analysis.waterIntakeLiters} L/day

Please guide me with the exact nutrition plan and Formula 1 combo for my body.`;

    window.open(`https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="bmi-calculator" className="py-16 bg-gradient-to-b from-white to-[#f2f7f4] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5 text-emerald-700" />
            <span>Interactive Health Diagnostic Tool</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
            BMI, Calorie & Protein Requirement Calculator
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Get instant scientific insights into your body mass index, ideal target weight, and customized nutritional requirements.
          </p>
        </div>

        {/* Interactive Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
          
          {/* Left Inputs Column */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
              <Scale className="w-5 h-5 text-emerald-700" />
              <span>Step 1: Enter Your Body Measurements</span>
            </h3>

            {/* Gender Switch */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                Gender:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('Male')}
                  className={`py-2.5 rounded-xl font-bold text-xs transition-all ${
                    gender === 'Male'
                      ? 'bg-[#0f3822] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  👨 Male (पुरुष)
                </button>
                <button
                  type="button"
                  onClick={() => setGender('Female')}
                  className={`py-2.5 rounded-xl font-bold text-xs transition-all ${
                    gender === 'Female'
                      ? 'bg-[#0f3822] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  👩 Female (महिला)
                </button>
              </div>
            </div>

            {/* Age & Height Sliders/Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Age */}
              <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-gray-700">Age (उम्र):</label>
                  <span className="text-sm font-extrabold text-[#0f3822]">{age} Years</span>
                </div>
                <input
                  type="range"
                  min="14"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Height */}
              <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-gray-700">Height (लंबाई):</label>
                  <span className="text-sm font-extrabold text-[#0f3822]">{heightCm} cm ({Math.floor(heightCm / 30.48)}&apos;{Math.round((heightCm % 30.48) / 2.54)}&quot;)</span>
                </div>
                <input
                  type="range"
                  min="130"
                  max="210"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

            </div>

            {/* Weight Input */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200/80">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-700">Current Weight (वर्तमान वजन):</label>
                <span className="text-base font-extrabold text-emerald-800">{weightKg} kg</span>
              </div>
              <input
                type="range"
                min="35"
                max="160"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-medium mt-1">
                <span>35 kg</span>
                <span>80 kg</span>
                <span>160 kg</span>
              </div>
            </div>

            {/* Daily Activity Level */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                Daily Activity Level (दैनिक गतिविधि):
              </label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value as any)}
                className="w-full text-xs font-semibold bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                <option value="sedentary">Sedentary (Little or no exercise, desk job)</option>
                <option value="light">Light Activity (1-3 days brisk walking / light workouts)</option>
                <option value="moderate">Moderate Activity (3-5 days gym / sports / active job)</option>
                <option value="very_active">Very Active (Hard daily training or physical labor)</option>
              </select>
            </div>

            {/* Primary Goal */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                Primary Goal (आपका लक्ष्य):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setGoal('loss')}
                  className={`p-2 rounded-xl text-center text-xs font-bold transition-all border ${
                    goal === 'loss'
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Fat Loss 📉
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('gain')}
                  className={`p-2 rounded-xl text-center text-xs font-bold transition-all border ${
                    goal === 'gain'
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Muscle Gain 💪
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('maintain')}
                  className={`p-2 rounded-xl text-center text-xs font-bold transition-all border ${
                    goal === 'maintain'
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Maintain ⚖️
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('vitality')}
                  className={`p-2 rounded-xl text-center text-xs font-bold transition-all border ${
                    goal === 'vitality'
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Vitality ⚡
                </button>
              </div>
            </div>

          </div>

          {/* Right Results Column */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#f8faf8] to-[#eef5f0] rounded-2xl p-6 border border-emerald-100 flex flex-col justify-between space-y-6">
            
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-emerald-200/60">
                <h3 className="text-base font-bold text-[#0f3822] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Your Scientific Body Analysis</span>
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${analysis.color}`}>
                  {analysis.category}
                </span>
              </div>

              {/* Central BMI Gauge Score */}
              <div className="my-5 p-4 rounded-2xl bg-white shadow-sm border border-emerald-100 text-center">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">
                  Body Mass Index (BMI)
                </span>
                <div className="text-4xl sm:text-5xl font-black text-[#0f3822] my-1 font-display">
                  {analysis.bmi} <span className="text-base font-semibold text-gray-400">kg/m²</span>
                </div>
                <p className="text-xs text-gray-600">
                  Ideal Healthy Weight for your height: <strong className="text-emerald-800">{analysis.idealWeightMin} kg – {analysis.idealWeightMax} kg</strong>
                </p>
              </div>

              {/* 3 Metric Grid Cards */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm">
                  <Flame className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                  <p className="text-sm sm:text-base font-black text-gray-900">{analysis.dailyCalories}</p>
                  <p className="text-[10px] text-gray-500 font-semibold">Calories / Day</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm">
                  <Dumbbell className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <p className="text-sm sm:text-base font-black text-gray-900">{analysis.dailyProtein} g</p>
                  <p className="text-[10px] text-gray-500 font-semibold">Protein / Day</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm">
                  <Droplet className="w-4 h-4 text-cyan-600 mx-auto mb-1" />
                  <p className="text-sm sm:text-base font-black text-gray-900">{analysis.waterIntakeLiters} L</p>
                  <p className="text-[10px] text-gray-500 font-semibold">Water / Day</p>
                </div>
              </div>

              {/* Coach Recommended Nutrition Protocol */}
              <div className="mt-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-950">
                  Recommended Formula Stack for your goals:
                </p>
                <div className="space-y-1.5">
                  {analysis.recommendedProducts.map((prod, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 bg-white/80 px-2.5 py-1.5 rounded-lg border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span className="font-medium truncate">{prod}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp Share / Review Button */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleShareOnWhatsApp}
                id="bmi-share-whatsapp-btn"
                className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-[#0f3822] to-[#166534] hover:from-[#14532d] hover:to-[#15803d] text-white flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Send My Report to Coach Aman Sir on WhatsApp</span>
              </button>

              <p className="text-[10px] text-center text-gray-500">
                100% Free & Confidential • Verified by Certified Nutritionist Mr. Aman Sir
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
