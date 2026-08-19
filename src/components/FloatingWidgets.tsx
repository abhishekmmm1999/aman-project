import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';

export const FloatingWidgets: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          id="floating-back-to-top-btn"
          className="p-3 rounded-full bg-white text-gray-700 hover:text-emerald-800 hover:bg-emerald-50 shadow-lg border border-gray-200 transition-all hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Direct Call Button */}
      <a
        href={`tel:${COACH_DETAILS.phoneRaw}`}
        id="floating-call-btn"
        className="p-3.5 rounded-full bg-[#0f3822] text-white shadow-xl hover:bg-[#14532d] transition-all hover:scale-110 flex items-center justify-center border-2 border-emerald-400/30"
        title="Call Mr. Aman Sir (+91 87262 47775)"
      >
        <Phone className="w-5 h-5 text-emerald-300" />
      </a>

      {/* Floating WhatsApp Action Button */}
      <a
        href={COACH_DETAILS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        className="relative group p-3.5 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#20ba59] transition-all hover:scale-110 flex items-center justify-center animate-subtle-pulse"
        title="Chat with Mr. Aman Sir on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-white" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0f3822] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with Coach Aman Sir 🌿
        </span>
      </a>
    </div>
  );
};
