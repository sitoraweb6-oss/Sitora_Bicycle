import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Eye, Grid3X3, ZoomIn } from 'lucide-react';
import { BikeVariant } from '../types';

interface GalleryAndVariantsProps {
  variants: BikeVariant[];
  activeVariant: BikeVariant;
  onSelectVariant: (v: BikeVariant) => void;
}

export default function GalleryAndVariants({ variants, activeVariant, onSelectVariant }: GalleryAndVariantsProps) {
  const [activeTab, setActiveTab] = useState<'variants' | 'engineering'>('variants');
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  // Core Engineering Close-up items list
  const engineeringItems = [
    {
      title: "Smart Lidar Cockpit Integration",
      desc: "An active digital curved glass heads-up navigation display. Receives and processes real-time 360-degree obstacle tracking directly into the riders vision path.",
      image: "/images/cruxon_cockpit_1780937235412.png",
      tag: "DIGITAL COCKPIT"
    },
    {
      title: "Mag-Lev Spokeless Hub Architecture",
      desc: "Utilizes super-conducting rare-earth magnets suspended inside a weather-sealed electromagnetic sleeve. Translates continuous motor torque with zero kinetic friction loss.",
      image: "/images/cruxon_wheel_1780937252236.png",
      tag: "SPOKELESS WHEEL"
    },
    {
      title: "Aero Track Model A Frame Focus",
      desc: "Our gold-copper reinforcement grids embedded within the woven polymer matrix. Eliminates micro-shocks on high speed circuits.",
      image: "/images/cruxon_model_a_1780937006535.png",
      tag: "CHASSIS SHIELD"
    }
  ];

  const carouselItems = activeTab === 'variants' 
    ? variants.map(v => ({ title: v.name, desc: v.tagline + ': ' + v.description, image: v.image, tag: 'MODEL PRESET' }))
    : engineeringItems;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  return (
    <section id="gallery" className="py-24 bg-navy-900 border-t border-b border-white/5 relative overflow-hidden">
      <div className="absolute -top-32 right-1/4 w-[600px] h-[300px] copper-glow rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header containing variant switches */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
              VISUAL EXPLORER
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mt-4">
              INTERACTIVE GALLERY
            </h2>
            <p className="max-w-md font-sans text-xs sm:text-sm text-gray-400 mt-2 font-light">
              Toggle between high-performance design presets and specialized micro-engineering telemetry logs.
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex bg-navy-950 p-1 rounded-xl border border-white/5 max-w-xs">
            <button
              onClick={() => { setActiveTab('variants'); setActiveIndex(0); }}
              className={`flex-1 font-mono text-[10px] uppercase tracking-widest py-2 px-4 rounded-lg transition-all ${
                activeTab === 'variants' 
                  ? 'bg-copper text-navy-950 font-bold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Models
            </button>
            <button
              onClick={() => { setActiveTab('engineering'); setActiveIndex(0); }}
              className={`flex-1 font-mono text-[10px] uppercase tracking-widest py-2 px-4 rounded-lg transition-all ${
                activeTab === 'engineering' 
                  ? 'bg-copper text-navy-950 font-bold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Telemetry
            </button>
          </div>
        </div>

        {/* Carousel Showcase */}
        <div className="grid grid-cols-12 gap-8 items-center">
          
          {/* Main big display */}
          <div className="col-span-12 lg:col-span-8 bg-navy-950 rounded-3xl border border-white/5 p-6 md:p-8 relative overflow-hidden group shadow-2xl min-h-[350px] sm:min-h-[450px] flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-navy-950 via-transparent to-transparent z-10" />
            
            {/* Tag in corner */}
            <div className="absolute top-6 left-6 z-20">
              <span className="font-mono text-[9px] font-bold tracking-widest uppercase bg-copper text-navy-950 px-2.5 py-1 rounded-md">
                {carouselItems[activeIndex]?.tag}
              </span>
            </div>

            {/* Zoom tool trigger */}
            <div className="absolute top-6 right-6 z-20">
              <button
                onClick={() => setFullscreenImage(carouselItems[activeIndex]?.image)}
                className="p-2 sm:p-2.5 rounded-full bg-navy-900 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                title="Expand Visual"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* Img Center frame */}
            <div className="flex-1 flex items-center justify-center py-6 sm:py-10 z-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${activeIndex}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  className="w-full flex items-center justify-center"
                >
                  <img
                    src={carouselItems[activeIndex]?.image}
                    alt={carouselItems[activeIndex]?.title}
                    className="max-h-[220px] sm:max-h-[320px] w-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] transform group-hover:scale-[1.02] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Description card underlay */}
            <div className="z-20 pt-4 border-t border-white/5 relative">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-white text-base sm:text-lg font-bold tracking-tight uppercase">
                    {carouselItems[activeIndex]?.title}
                  </h4>
                  <p className="font-sans text-xs text-gray-400 max-w-xl mt-1 leading-relaxed font-light">
                    {carouselItems[activeIndex]?.desc}
                  </p>
                </div>

                {/* Arrow switches */}
                <div className="flex space-x-2 shrink-0">
                  <button
                    onClick={handlePrev}
                    className="p-3 bg-navy-900 border border-white/5 text-gray-400 hover:text-white hover:border-white/20 rounded-xl transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-3 bg-navy-900 border border-white/5 text-gray-400 hover:text-white hover:border-white/20 rounded-xl transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Side Thumbnail List column */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-center space-y-4">
            <span className="block font-mono text-[10px] uppercase text-gray-500 tracking-widest pl-1">
              {activeTab === 'variants' ? 'SYSTEM CONFIGURES' : 'CLOSE UP ARCHIVE'}
            </span>
            
            {carouselItems.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border flex items-center space-x-4 cursor-pointer ${
                    isActive 
                      ? 'bg-navy-950 border-copper/30 shadow-lg' 
                      : 'bg-navy-950/20 border-white/5 hover:bg-navy-950/40 hover:border-white/10'
                  }`}
                >
                  <div className="w-16 h-12 bg-navy-950 rounded-lg overflow-hidden shrink-0 border border-white/5 p-1 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[8px] text-copper uppercase bg-copper/5 px-1.5 py-0.5 rounded w-max mb-1">
                      {item.tag}
                    </span>
                    <h5 className="font-display font-medium text-xs text-white truncate uppercase">
                      {item.title}
                    </h5>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>

      {/* Fullscreen zoom Modal */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
            onClick={() => setFullscreenImage(null)}
          >
            <button
              onClick={() => setFullscreenImage(null)}
              className="absolute top-6 right-6 font-mono text-xs uppercase text-gray-400 hover:text-white"
            >
              Close [ESC]
            </button>
            <div className="max-w-5xl w-full h-[80vh] flex items-center justify-center">
              <img
                src={fullscreenImage}
                alt="Zoomed product"
                className="max-h-full max-w-full object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
