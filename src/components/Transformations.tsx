import React, { useState } from 'react';
import { 
  Sparkles, 
  Star, 
  MapPin, 
  Calendar, 
  TrendingDown, 
  CheckCircle2, 
  Award,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { TRANSFORMATION_STORIES } from '../data/nutritionData';

interface TransformationsProps {
  onStartTransformation: () => void;
}

export const Transformations: React.FC<TransformationsProps> = ({ onStartTransformation }) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number>(0);
  const activeStory = TRANSFORMATION_STORIES[selectedStoryIndex];

  return (
    <section id="transformations" className="py-14 sm:py-20 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Proven Community Results</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3822] tracking-tight font-display">
            Real Transformations, Real Lives Changed
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Real client journeys guided by Mr. Aman Sir at JP & Sons Nutrition Center in Jaunpur and surrounding regions.
          </p>
        </div>

        {/* Featured Interactive Transformation Showcase */}
        <div className="bg-[#fbfbf9] rounded-3xl p-5 sm:p-8 border border-gray-200 shadow-lg mb-8 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Visual Before & After Showcase */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-gray-900 border-2 border-emerald-600 shadow-xl aspect-[16/11] sm:aspect-[16/10]">
                <img
                  src={activeStory.imageAfter}
                  alt={`${activeStory.name} Before & After Transformation`}
                  className="w-full"
                />
                
                {/* Overlay Header Tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="bg-[#0f3822]/90 backdrop-blur-md text-emerald-200 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-emerald-700/60 shadow">
                    Verified Journey
                  </span>
                  <span className="bg-amber-400 text-emerald-950 text-[10px] sm:text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                    {activeStory.duration}
                  </span>
                </div>

                {/* Bottom Weight comparison chips */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <div className="bg-black/80 backdrop-blur-md text-red-300 px-3 py-1 rounded-lg text-xs font-bold border border-red-900/50">
                    Initial: {activeStory.beforeWeight}
                  </div>
                  <div className="bg-[#16a34a]/95 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-black shadow-md border border-emerald-400/50">
                    Result: {activeStory.afterWeight}
                  </div>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="bg-emerald-100 text-[#0f3822] font-black text-center py-2.5 px-4 rounded-xl text-xs sm:text-sm border border-emerald-300 flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Total Result: {activeStory.weightChange} ({activeStory.duration})</span>
              </div>
            </div>

            {/* Story Details & Testimonial */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 font-display">
                    {activeStory.name} <span className="text-sm font-semibold text-gray-500">({activeStory.age} yrs)</span>
                  </h3>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{activeStory.location}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>5.0 Verified Result</span>
                </div>
              </div>

              {/* Program Used */}
              <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-gray-200/80 text-gray-800">
                {/* Recommended Plan: {activeStory.program} */}
                Disclaimer: Results may vary from person to person depending on individual factors, lifestyle, diet, and consistency.
              </div>

              {/* Personal Story Quote */}
              <blockquote className="text-xs sm:text-sm text-gray-700 italic bg-white p-4 rounded-2xl border border-gray-200/90 leading-relaxed shadow-sm">
                &ldquo;{activeStory.story}&rdquo;
              </blockquote>

              {/* Coach Note */}
              <div className="bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f3822]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Coach Aman Sir’s Observation:</span>
                </div>
                <p className="text-xs text-gray-600 leading-normal">
                  {activeStory.coachNote}
                </p>
              </div>

              {/* CTA */}
              <div className="pt-2">
                <button
                  onClick={onStartTransformation}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0f3822] hover:bg-[#14532d] flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Start Your Personal Transformation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Thumbnail Selector List */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
          {TRANSFORMATION_STORIES.map((story, index) => {
            const isSelected = selectedStoryIndex === index;
            return (
              <button
                key={story.id}
                onClick={() => setSelectedStoryIndex(index)}
                className={`p-3 rounded-2xl text-left transition-all border ${
                  isSelected
                    ? 'bg-[#0f3822] text-white border-[#0f3822] shadow-md ring-2 ring-emerald-500'
                    : 'bg-white text-gray-800 border-gray-200 hover:bg-emerald-50/60'
                }`}
              >
                <p className={`text-xs font-black truncate ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                  {story.name}
                </p>
                <p className={`text-[11px] font-bold mt-0.5 truncate ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`}>
                  {story.weightChange}
                </p>
                <p className={`text-[10px] mt-1 truncate ${isSelected ? 'text-gray-300' : 'text-gray-400'}`}>
                  {story.location}
                </p>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
