import React, { useState } from 'react';
import { Search, ShoppingBag, X, Menu, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ cart, onOpenCart, activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', id: 'hero' },
    { label: 'Product', id: 'features' },
    { label: 'Specifications', id: 'specs' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Pricing', id: 'pricing' }
  ];

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  const triggerScroll = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      onNavigate(id);
    }
  };

  return (
    <header id="main-navbar" className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="absolute inset-0 bg-navy-950/40 backdrop-blur-md border-b border-white/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-10">
        
        {/* Brand Logo - As per FTR in Reference */}
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => triggerScroll('hero')}
        >
          <span className="font-display text-2xl font-bold tracking-widest text-white group-hover:text-glow-blue transition-colors duration-300">
            FTR
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-copper animate-pulse" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => triggerScroll(link.id)}
                className={`relative font-sans text-xs uppercase tracking-widest transition-all duration-300 py-2 cursor-pointer text-gray-400 hover:text-white ${
                  isActive ? 'text-white font-medium' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 r-0 h-[2px] bg-copper w-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Utility Controls */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Subtle Guarantees badge */}
          <div className="hidden lg:flex items-center text-[10px] uppercase tracking-widest text-copper/80 border border-copper/20 rounded-full px-3 py-1 bg-copper/5">
            <Shield className="w-3 h-3 mr-1" /> FTR Absolute secure
          </div>

          <button className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer p-2">
            <Search className="w-4 h-4" />
          </button>

          {/* Checkout Bag button */}
          <button 
            onClick={onOpenCart}
            className="relative text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer p-2 flex items-center"
          >
            <ShoppingBag className="w-4 h-4" />
            <AnimatePresence>
              {totalCartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 bg-copper text-navy-950 font-mono font-bold text-[9px] h-4 w-4 rounded-full flex items-center justify-center border border-navy-950"
                >
                  {totalCartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center space-x-4">
          <button
            onClick={onOpenCart}
            className="relative text-gray-400 hover:text-white p-2 flex items-center"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-copper text-navy-950 font-mono font-bold text-[9px] h-4 w-4 rounded-full flex items-center justify-center border border-navy-950">
                {totalCartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-400 hover:text-white p-2 z-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-0 w-full bg-navy-900 border-b border-white/10 z-40 block md:hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => triggerScroll(link.id)}
                  className="text-left font-display text-sm uppercase tracking-widest text-gray-300 hover:text-white transition-colors duration-200 py-2 border-b border-white/5"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center text-[10px] uppercase tracking-widest text-copper/80">
                  <Shield className="w-3.5 h-3.5 mr-1" /> SECURE WORLDWIDE DISPATCH
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCart();
                  }}
                  className="flex items-center space-x-2 text-xs text-white bg-copper/10 border border-copper/30 px-3 py-1.5 rounded-full"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Cart ({totalCartCount})</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
