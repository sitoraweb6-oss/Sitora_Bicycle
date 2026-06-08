import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Compass, Zap, Gauge, Weight } from 'lucide-react';
import { BikeVariant } from '../types';

interface HeroShowcaseProps {
  variants: BikeVariant[];
  onAddToCart: (variant: BikeVariant) => void;
  activeVariant: BikeVariant;
  onSelectVariant: (variant: BikeVariant) => void;
}

export default function HeroShowcase({ variants, onAddToCart, activeVariant, onSelectVariant }: HeroShowcaseProps) {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  return (
    <section id="hero" className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-navy-950">
      
      {/* Absolute Ambient Glow Lights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] blue-glow rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[350px] copper-glow rounded-full" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(1001deg, rgba(255,255,255,0.15) 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-12 relative z-10 gap-x-4 md:gap-x-8 items-center">
        
        {/* LEFT COLUMN: Reference Vertical Thumbnails (Cruxon model Selector) */}
        <div className="col-span-12 md:col-span-3 flex md:flex-col justify-start md:justify-center space-x-4 md:space-x-0 md:space-y-6 mb-8 md:mb-0 order-2 md:order-1">
          <div className="glass-panel p-4 rounded-2xl flex md:flex-col space-x-3 md:space-x-0 md:space-y-4 w-full md:max-w-[210px] border-white/5 shadow-2xl relative">
            <span className="hidden md:absolute -top-3 left-6 px-2.5 py-0.5 text-[8px] font-mono tracking-widest text-copper bg-navy-950 border border-copper/30 rounded-full font-bold uppercase">
              SELECT VARIANT
            </span>

            {variants.map((v) => {
              const isSelected = v.id === activeVariant.id;
              return (
                <button
                  key={v.id}
                  onClick={() => onSelectVariant(v)}
                  className={`w-full group text-left rounded-xl p-2.5 transition-all duration-300 relative overflow-hidden flex flex-col md:block ${
                    isSelected 
                      ? 'bg-navy-800 border border-white/10 shadow-lg' 
                      : 'border border-transparent hover:bg-white/5'
                  }`}
                >
                  {/* Subtle active state line */}
                  {isSelected && (
                    <motion.div 
                      layoutId="sidebarActiveIndicator" 
                      className="absolute left-0 top-0 bottom-0 w-[3px]"
                      style={{ backgroundColor: activeVariant.accentColor }}
                    />
                  )}

                  {/* Thumbnail Image */}
                  <div className="w-full h-16 bg-navy-950/80 rounded-lg flex items-center justify-center p-1 relative border border-white/5 overflow-hidden">
                    <img 
                      src={v.image} 
                      alt={v.name} 
                      className="h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Model labels */}
                  <div className="mt-2 text-left">
                    <span className="block font-mono text-[9px] text-gray-500 tracking-wider">
                      {v.tagline}
                    </span>
                    <span className="block font-display text-xs font-bold text-white group-hover:text-copper transition-colors">
                      {v.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER INTERACTIVE COMPOSITION AREA (Product title, image, and price indicator) */}
        <div className="col-span-12 md:col-span-8 grid grid-cols-12 relative order-1 md:order-2">
          
          {/* Main textual overview label - Left upper inside */}
          <div className="col-span-12 lg:col-span-11 z-20 pointer-events-none mb-4 lg:mb-0">
            <motion.div
              key={activeVariant.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2 text-left"
            >
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] tracking-widest text-copper/80 uppercase">
                  {activeVariant.tagline}
                </span>
                <span className="h-[1px] w-6 bg-copper/30" />
                <span className="font-mono text-[10px] tracking-widest text-gray-400">
                  CRUXON SERIES
                </span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase leading-none">
                Peugeot <br />
                <span className="text-gray-400 font-light">future bicycle</span>
              </h1>

              <p className="max-w-md font-sans text-xs sm:text-sm text-gray-400 mt-4 leading-relaxed font-light">
                {activeVariant.description}
              </p>
            </motion.div>

            {/* Main CTA button on the screen */}
            <motion.div 
              className="mt-6 flex items-center space-x-3 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <button
                onClick={() => onAddToCart(activeVariant)}
                className="group relative bg-white text-navy-950 font-display font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-full overflow-hidden transition-all duration-300 hover:bg-copper hover:text-navy-950 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] flex items-center space-x-2"
              >
                <ShoppingCart className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                <span>Add to cart</span>
              </button>

              <a
                href="#features"
                className="font-mono text-[10px] uppercase tracking-widest text-gray-400 hover:text-white border border-white/15 hover:border-white/40 rounded-full px-6 py-3.5 transition-colors"
              >
                View Full Specifications
              </a>
            </motion.div>
          </div>

          {/* Large Center Product Image Showcase */}
          <div className="col-span-12 relative flex items-center justify-center min-h-[300px] sm:min-h-[420px] lg:min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVariant.id}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.7, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center p-4 lg:p-10 pointer-events-none"
              >
                {/* Underlay glow ring matching variant accent */}
                <div 
                  className="absolute w-[240px] sm:w-[350px] lg:w-[480px] h-[240px] sm:h-[350px] lg:h-[480px] rounded-full filter blur-[100px] opacity-10 transition-all duration-700"
                  style={{ backgroundColor: activeVariant.accentColor }}
                />

                <img
                  src={activeVariant.image}
                  alt={activeVariant.name}
                  className="max-h-[250px] sm:max-h-[360px] lg:max-h-[460px] w-auto object-contain drop-shadow-[0_25px_50px_rgba(3,7,18,0.9)] transform hover:rotate-2 transition-transform duration-500 select-none"
                  referrerPolicy="no-referrer"
                />

                {/* Floating specifications badges */}
                <div className="absolute top-[20%] right-[10%] bg-navy-900/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl flex items-center space-x-2 shadow-xl">
                  <Gauge className="w-3.5 h-3.5 text-copper" />
                  <span className="font-mono text-[10px] font-bold text-white tracking-wider">{activeVariant.specs.speed}</span>
                </div>

                <div className="absolute bottom-[20%] left-[8%] bg-navy-900/80 backdrop-blur-md border border-white/11 px-3 py-1.5 rounded-xl flex items-center space-x-2 shadow-xl">
                  <Zap className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-mono text-[10px] font-bold text-white tracking-wider">{activeVariant.specs.range}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* FLOATING PRICING: Replicating "— $1,250" positioned next to the wheels */}
            <div className="absolute right-[5%] sm:right-[15%] bottom-[5%] lg:bottom-[15%] z-30">
              <motion.div
                key={activeVariant.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-2 cursor-pointer group"
                onClick={() => onAddToCart(activeVariant)}
              >
                <div className="h-[2px] w-12 bg-white/40 group-hover:bg-copper transition-colors" />
                <span className="font-display text-2xl lg:text-4xl font-bold text-white group-hover:text-copper transition-colors font-mono">
                  ${activeVariant.price.toLocaleString()}
                </span>
                <span className="bg-white/10 hover:bg-copper text-white group-hover:text-navy-950 p-2.5 rounded-full transition-all duration-300">
                  <Plus className="w-4 h-4" />
                </span>
              </motion.div>
            </div>
          </div>

          {/* Quick Specifications list under the showcase */}
          <div className="col-span-12 mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel p-3 rounded-xl border-white/5 flex items-center space-x-3">
              <Gauge className="w-4 h-4 text-copper" />
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Velocity Core</span>
                <span className="text-xs font-bold text-white font-sans">{activeVariant.specs.speed}</span>
              </div>
            </div>
            <div className="glass-panel p-3 rounded-xl border-white/5 flex items-center space-x-3">
              <Zap className="w-4 h-4 text-copper" />
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Range Autonomy</span>
                <span className="text-xs font-bold text-white font-sans">{activeVariant.specs.range}</span>
              </div>
            </div>
            <div className="glass-panel p-3 rounded-xl border-white/5 flex items-center space-x-3">
              <Weight className="w-4 h-4 text-copper" />
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Chassis Weight</span>
                <span className="text-xs font-bold text-white font-sans">{activeVariant.specs.weight}</span>
              </div>
            </div>
            <div className="glass-panel p-3 rounded-xl border-white/5 flex items-center space-x-3">
              <Compass className="w-4 h-4 text-copper" />
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Power Output</span>
                <span className="text-xs font-bold text-white font-sans">{activeVariant.specs.power}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR RAIL: Replicating reference sidebar vertical handles */}
        <div className="hidden lg:col-span-1 lg:flex flex-col items-center justify-between h-[340px] border-l border-white/5 pl-4 ml-auto self-center select-none">
          <div className="h-4 w-[1px] bg-white/20 animate-bounce" />
          <div className="text-[10px] font-mono tracking-widest text-gray-500 transform rotate-90 my-10 uppercase origin-center whitespace-nowrap">
            PREVIEW PROTO 01
          </div>
          <div className="flex flex-col space-y-4 items-center">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-[10px] font-mono text-gray-500 hover:text-white uppercase tracking-widest hover:text-glow transition-all duration-300">
              TWITTER
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[10px] font-mono text-gray-500 hover:text-white uppercase tracking-widest hover:text-glow transition-all duration-300">
              INST
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-[10px] font-mono text-gray-500 hover:text-white uppercase tracking-widest hover:text-glow transition-all duration-300">
              FB
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
