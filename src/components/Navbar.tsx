import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Instagram, 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  MessageCircle, 
  Leaf,
  ShieldCheck
} from 'lucide-react';
import { COACH_DETAILS } from '../data/nutritionData';
import { CartItem, Product } from '../types';
import { formatINR } from '../utils/nutritionUtils';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
  onNavigateToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  onOpenCart,
  onSelectProduct,
  products,
  onNavigateToSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartValue = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const filteredSearchResults = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.hindiName && p.hindiName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.goalTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Well / Announcement & Direct Coach Bar */}
      <div className="bg-[#071f13] text-emerald-100 text-xs py-2 px-3 sm:px-6 border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
          
          {/* Left Side: Coach Aman Sir direct contact */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-0.5">
            <a 
              href={`tel:${COACH_DETAILS.phoneRaw}`}
              id="topbar-call-coach"
              className="flex items-center gap-1.5 font-medium hover:text-white transition-colors bg-emerald-950/80 hover:bg-emerald-900/90 px-2.5 py-1 rounded-full border border-emerald-800/60"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-200">Coach Aman Sir:</span>
              <strong className="text-white font-bold">{COACH_DETAILS.phone}</strong>
            </a>

            <a 
              href={COACH_DETAILS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="topbar-whatsapp-coach"
              className="hidden sm:inline-flex items-center gap-1 text-emerald-300 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Chat</span>
            </a>

            <span className="hidden sm:inline text-emerald-700">|</span>

            <a 
              href={COACH_DETAILS.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              id="topbar-instagram-link"
              className="flex items-center gap-1 text-pink-300 hover:text-pink-200 transition-colors"
              title="Follow Coach Aman Sir on Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-[11px] sm:text-xs">@{COACH_DETAILS.instagram}</span>
            </a>
          </div>

          {/* Right Side: Center Location & Authenticity */}
          <div className="hidden md:flex items-center gap-3 text-xs text-emerald-200">
            <span className="flex items-center gap-1 text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              100% Genuine Nutrition
            </span>
            <span className="text-emerald-700">•</span>
            <a className="flex items-center gap-1 text-emerald-300/90 hover:text-white" href="https://www.google.com/maps/place/Bhonda+Jaunpur,anei/@25.4705106,82.7097248,17z/data=!3m1!4b1!4m6!3m5!1s0x398fd976385763b7:0x825d33992e199d3f!8m2!3d25.4705106!4d82.7097248!16s%2Fg%2F11s8x0z8wj?entry=ttu&g_ep=EgoyMDI2MDgxNy4wIKXMDSoASAFQAw%3D%3D" target='_blank'>
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              Bhonda, Jaunpur Center (PIN 221201)
            </a>
          </div>

        </div>
      </div>

      {/* Main Navigation Header */}
      <div className={`bg-white transition-all duration-200 ${
        isScrolled ? 'shadow-md border-b border-gray-100' : 'border-b border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20 gap-3 sm:gap-4">
            
            {/* Brand Logo & Title */}
            <div 
              className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none flex-shrink-0"
              onClick={() => handleNavClick('hero')}
              id="brand-logo-btn"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#0f3822] via-[#166534] to-[#15803d] flex items-center justify-center text-white shadow-md shadow-emerald-950/15 group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
                <div className="relative flex items-center justify-center">
                  <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-300" />
                  <span className="absolute text-[8px] sm:text-[9px] font-black tracking-tighter text-amber-300 top-2 sm:top-2.5">JP</span>
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold tracking-tight text-lg sm:text-2xl text-[#0f3822] font-display whitespace-nowrap">
                    JP & SONS
                  </span>
                </div>
                  <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-bold bg-emerald-100 text-emerald-800 tracking-wider flex-shrink-0">
                    NUTRITION
                  </span>
               
              </div>
            </div>

            {/* Desktop Navigation Links (Cleaned: removed "Coach Aman Sir" & "Bhonda, Jaunpur Center" as requested) */}
            <nav className="hidden lg:flex items-center space-x-1.5 font-medium text-sm text-gray-700">
              <button 
                onClick={() => handleNavClick('products')}
                className="px-3.5 py-2 rounded-lg hover:text-[#0f3822] hover:bg-emerald-50/80 transition-colors"
              >
                Products & Formulas
              </button>
              <button 
                onClick={() => handleNavClick('goal-stacks')}
                className="px-3.5 py-2 rounded-lg hover:text-[#0f3822] hover:bg-emerald-50/80 transition-colors"
              >
                30-Day Combos
              </button>
              <button 
                onClick={() => handleNavClick('bmi-calculator')}
                className="px-3.5 py-2 rounded-lg hover:text-[#0f3822] hover:bg-emerald-50/80 transition-colors"
              >
                BMI & Diet Calculator
              </button>
              <button 
                onClick={() => handleNavClick('transformations')}
                className="px-3.5 py-2 rounded-lg hover:text-[#0f3822] hover:bg-emerald-50/80 transition-colors"
              >
                Transformations
              </button>
            </nav>

            {/* Actions: Search, Consultation Cart, Free Diet Chart CTA */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              
              {/* Search Bar (Desktop) */}
              <div className="relative hidden md:block w-48 xl:w-60">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search shakes, tea..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                    id="desktop-search-input"
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-full pl-9 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Instant Search Results Dropdown */}
                {searchFocused && filteredSearchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 overflow-hidden">
                    <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400 border-b border-gray-50">
                      Matching Formulas
                    </div>
                    {filteredSearchResults.map(product => (
                      <button
                        key={product.id}
                        onMouseDown={() => {
                          onSelectProduct(product);
                          setSearchQuery('');
                        }}
                        className="w-full px-3 py-2 text-left flex items-center gap-3 hover:bg-emerald-50/80 transition-colors"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-9 h-9 object-cover rounded-md flex-shrink-0" 
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">{product.name}</p>
                          <p className="text-[11px] text-emerald-700 font-medium">{formatINR(product.price)} • {product.subcategory}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Consultation Cart Button */}
              <button
                onClick={onOpenCart}
                id="cart-drawer-toggle-btn"
                className="relative p-2.5 rounded-xl border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-gray-700 transition-all flex items-center gap-1.5"
                aria-label="View Order Inquiry"
              >
                <ShoppingBag className="w-5 h-5 text-[#0f3822]" />
                {totalCartCount > 0 && (
                  <span className="flex items-center justify-center text-[10px] font-bold bg-[#16a34a] text-white rounded-full w-5 h-5 px-1">
                    {totalCartCount}
                  </span>
                )}
                <span className="hidden sm:inline text-xs font-bold text-[#0f3822]">
                  {totalCartValue > 0 ? formatINR(totalCartValue) : 'Cart'}
                </span>
              </button>

              {/* Free Diet Chart CTA */}
              <button
                onClick={() => handleNavClick('consultation')}
                id="header-free-consultation-btn"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0f3822] to-[#15803d] hover:from-[#14532d] hover:to-[#166534] shadow-sm hover:shadow transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Free Diet Chart</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                id="mobile-menu-toggle-btn"
                className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Organized & no overlap) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-3.5 animate-in slide-in-from-top-2 duration-200">
            {/* Mobile Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search nutrition formulas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {searchQuery && filteredSearchResults.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-2 space-y-1">
                {filteredSearchResults.map(product => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      setSearchQuery('');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full p-2 text-left flex items-center gap-2.5 rounded-lg hover:bg-white"
                  >
                    <img src={product.image} alt={product.name} className="w-8 h-8 rounded object-cover" />
                    <div>
                      <p className="text-xs font-bold text-gray-800">{product.name}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">{formatINR(product.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* 4 Main Nav Action Buttons */}
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <button 
                onClick={() => handleNavClick('products')}
                className="p-3 text-left rounded-xl bg-emerald-50/50 hover:bg-emerald-100/70 text-gray-900 font-semibold border border-emerald-100 flex flex-col gap-1"
              >
                <span className="text-base">🥗</span>
                <span className="text-xs font-bold">Products & Shakes</span>
              </button>

              <button 
                onClick={() => handleNavClick('goal-stacks')}
                className="p-3 text-left rounded-xl bg-emerald-50/50 hover:bg-emerald-100/70 text-gray-900 font-semibold border border-emerald-100 flex flex-col gap-1"
              >
                <span className="text-base">⚡</span>
                <span className="text-xs font-bold">30-Day Combos</span>
              </button>

              <button 
                onClick={() => handleNavClick('bmi-calculator')}
                className="p-3 text-left rounded-xl bg-emerald-50/50 hover:bg-emerald-100/70 text-gray-900 font-semibold border border-emerald-100 flex flex-col gap-1"
              >
                <span className="text-base">📊</span>
                <span className="text-xs font-bold">BMI & Diet Tool</span>
              </button>

              <button 
                onClick={() => handleNavClick('transformations')}
                className="p-3 text-left rounded-xl bg-emerald-50/50 hover:bg-emerald-100/70 text-gray-900 font-semibold border border-emerald-100 flex flex-col gap-1"
              >
                <span className="text-base">✨</span>
                <span className="text-xs font-bold">Real Transformations</span>
              </button>
            </div>

            {/* Coach Quick Card on Mobile */}
            <div className="bg-[#0f3822] text-white p-3.5 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">Certified Wellness Coach</p>
                  <p className="text-sm font-black">Mr. Aman Sir</p>
                </div>
                <span className="text-[10px] bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded-full font-semibold">
                  Bhonda, Bhonda, Jaunpur
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${COACH_DETAILS.phoneRaw}`}
                  className="py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Call Aman Sir</span>
                </a>
                <a
                  href={COACH_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Free Consultation Action */}
            <button
              onClick={() => handleNavClick('consultation')}
              className="w-full py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#0f3822] to-[#15803d] flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Book Free Diet & Body Assessment</span>
            </button>

          </div>
        )}
      </div>
    </header>
  );
};
