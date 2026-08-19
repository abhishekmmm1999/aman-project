import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GoalStacks } from './components/GoalStacks';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { BmiCalculator } from './components/BmiCalculator';
import { Transformations } from './components/Transformations';
import { CoachSection } from './components/CoachSection';
import { ConsultationSection } from './components/ConsultationSection';
import { CenterInfo } from './components/CenterInfo';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { PRODUCTS } from './data/nutritionData';
import { CartItem, Product } from './types';

export default function App() {
  // Cart state with localStorage persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('jp_nutrition_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Save cart changes
  useEffect(() => {
    try {
      localStorage.setItem('jp_nutrition_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const handleAddToCart = (product: Product, flavor?: string) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.product.id === product.id && item.selectedFlavor === flavor
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + 1
        };
        return newCart;
      } else {
        return [...prevCart, { product, selectedFlavor: flavor, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, flavor: string | undefined, delta: number) => {
    setCart(prevCart => {
      return prevCart
        .map(item => {
          if (item.product.id === productId && item.selectedFlavor === flavor) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (productId: string, flavor: string | undefined) => {
    setCart(prevCart =>
      prevCart.filter(item => !(item.product.id === productId && item.selectedFlavor === flavor))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectGoalCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    handleNavigateToSection('products');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-[#1c241e] selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Sticky Header & Navbar */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectProduct={(product) => setSelectedProductForModal(product)}
        products={PRODUCTS}
        onNavigateToSection={handleNavigateToSection}
      />

      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero
          onExploreProducts={() => handleNavigateToSection('products')}
          onBookConsultation={() => handleNavigateToSection('consultation')}
          onSelectGoal={handleSelectGoalCategory}
        />

        
        <CoachSection
          onBookConsultation={() => handleNavigateToSection('consultation')}
        />

        {/* 30-Day Curated Transformation Stacks */}
        <GoalStacks
          onBookConsultation={() => handleNavigateToSection('consultation')}
          onExploreProducts={() => handleNavigateToSection('products')}
        />


        {/* Full Nutritional Product Catalog */}
        <ProductCatalog
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          onQuickView={(prod) => setSelectedProductForModal(prod)}
        />

        {/* Interactive BMI & Nutrition Calculator */}
        <BmiCalculator
          onBookConsultation={() => handleNavigateToSection('consultation')}
        />

        {/* Transformation Stories & Results Showcase */}
        <Transformations
          onStartTransformation={() => handleNavigateToSection('consultation')}
        />

        {/* Coach Profile & Philosophy (Mr. Aman Sir) */}
        {/* <CoachSection
          onBookConsultation={() => handleNavigateToSection('consultation')}
        /> */}

        {/* Free Consultation & Diet Chart Form */}
        <ConsultationSection />

        {/* Physical Center & Visit Info (Bhonda, Jaunpur) */}
        <CenterInfo />

        {/* Community Testimonials */}
        <TestimonialsSection />

        {/* Frequently Asked Questions */}
        <FaqSection />

      </main>

      {/* Footer */}
      <Footer onNavigateToSection={handleNavigateToSection} />

      {/* Floating Quick Action Widgets (WhatsApp, Direct Call, Scroll Top) */}
      <FloatingWidgets />

      {/* Product Quick View Modal */}
      <ProductModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Consultation & Order Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onExploreProducts={() => handleNavigateToSection('products')}
      />

    </div>
  );
}
