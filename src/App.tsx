/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import HeroShowcase from './components/HeroShowcase';
import Features from './components/Features';
import SpecsComparison from './components/SpecsComparison';
import GalleryAndVariants from './components/GalleryAndVariants';
import FAQAndTestimonials from './components/FAQAndTestimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import CoreAttribution from './components/core-attribution';

import { BIKE_VARIANTS } from './data';
import { BikeVariant, CartItem } from './types';
import { Check, Sparkles, Shield, Rocket, Flame } from 'lucide-react';

export default function App() {
  // Global active bike variant selection state
  const [activeVariant, setActiveVariant] = useState<BikeVariant>(BIKE_VARIANTS[0]);

  // Cart / Configured Bays States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Active highlighted navbar scroll section tracker
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Checkout Notification Modal States
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState<boolean>(false);
  const [lastCheckedOutAmount, setLastCheckedOutAmount] = useState<number>(0);

  // Scroll spy effect to highlight navigation titles dynamically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'features', 'specs', 'reviews', 'pricing'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart operations
  const handleAddToCart = (variant: BikeVariant) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.variant.id === variant.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { variant, quantity: 1, selectedColor: variant.accentColor }];
    });
    // Autocall cart panel
    setIsCartOpen(true);
  };

  const handleUpdateQty = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleExecuteCheckout = () => {
    const totalAmount = cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
    setLastCheckedOutAmount(totalAmount);
    setCart([]);
    setIsCartOpen(false);
    setShowCheckoutSuccess(true);
  };

  return (
    <div className="bg-navy-950 min-h-screen text-gray-100 selection:bg-copper selection:text-navy-950 font-sans relative">
      
      {/* Upper Subtle visual indicator for Sandbox environments */}
      <div className="bg-navy-950 text-center py-2 border-b border-white/5 opacity-80 relative z-50">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#3b82f6] flex items-center justify-center gap-1.5">
          <Flame className="w-3 h-3 text-copper animate-bounce" /> Spatial FTR Design Center — Prototypes Active
        </span>
      </div>

      {/* Main sticky navigation */}
      <Navbar 
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
        onNavigate={(id) => setActiveSection(id)}
      />

      {/* Modular Section segments */}
      <main className="relative z-10">
        
        {/* HERO Product focus & variant switcher */}
        <HeroShowcase 
          variants={BIKE_VARIANTS}
          activeVariant={activeVariant}
          onSelectVariant={(v) => setActiveVariant(v)}
          onAddToCart={handleAddToCart}
        />

        {/* FEATURES Overview */}
        <Features 
          variants={BIKE_VARIANTS}
          activeVariant={activeVariant}
          onSelectVariant={(v) => setActiveVariant(v)}
          onAddToCart={handleAddToCart}
        />

        {/* DETAILED SPECS Matrices comparisons */}
        <SpecsComparison 
          activeVariant={activeVariant}
          onSelectVariant={(v) => setActiveVariant(v)}
        />

        {/* SLIDING INTERACTIVE GALLERY */}
        <GalleryAndVariants 
          variants={BIKE_VARIANTS}
          activeVariant={activeVariant}
          onSelectVariant={(v) => {
            setActiveVariant(v);
            const el = document.getElementById('hero');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* TESTIMONIALS & FAQ Accordion disclosures */}
        <FAQAndTestimonials />

        {/* TIER PRICING CARDS & CUSTOM BUILD CONFIGURATOR */}
        <ContactForm 
          variants={BIKE_VARIANTS}
          activeVariant={activeVariant}
          onAddToCart={handleAddToCart}
        />

      </main>

      {/* FOOTER links & updates */}
      <Footer />

      {/* FLOATING ATTRIBUTION */}
      <CoreAttribution variant="floating" />

      {/* SHOPPING CART OVERLAY DRAWER */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleExecuteCheckout}
      />

      {/* GLOBAL MODAL: Telemetry Checkout Success Alert */}
      {showCheckoutSuccess && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6">
          <div className="glass-panel p-8 rounded-3xl max-w-md w-full border-copper/30 relative text-center shadow-[0_0_50px_rgba(59,130,246,0.25)]">
            <div className="w-16 h-16 rounded-full bg-copper/10 border border-copper/30 flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-8 h-8 text-copper animate-bounce" />
            </div>

            <span className="font-mono text-[9px] uppercase tracking-widest text-copper block mb-1">
              FINANCIAL SIGNAL RESOLVED
            </span>
            <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">
              Order Dispatched
            </h3>
            
            <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed font-light">
              Your acquisition total of <strong className="text-white font-mono">${lastCheckedOutAmount.toLocaleString()}</strong> has been securely logged. Your tailored carbon monocoque is now entering the vacuum-molding phase at Kyoto Zone-C.
            </p>

            <div className="my-6 p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-center space-x-3 text-left">
              <Shield className="w-5 h-5 text-copper shrink-0" />
              <span className="text-[10px] text-gray-500 leading-relaxed font-sans">
                A verification code key containing your decentralized manufacturing ledger has been emitted over standard channels.
              </span>
            </div>

            <button
              onClick={() => setShowCheckoutSuccess(false)}
              className="w-full bg-copper hover:bg-copper/90 text-navy-950 font-display font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all duration-300"
            >
              Return To Command Center
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
