import React from 'react';
import { BikeVariant } from '../types';
import { Shield, Sparkles, Sliders, BatteryCharging, ShoppingCart, Cpu, CheckCircle } from 'lucide-react';

interface FeaturesProps {
  variants: BikeVariant[];
  activeVariant: BikeVariant;
  onSelectVariant: (variant: BikeVariant) => void;
  onAddToCart: (variant: BikeVariant) => void;
}

export default function Features({ variants, activeVariant, onSelectVariant, onAddToCart }: FeaturesProps) {
  // Static visual feature highlights to pair with the active bike variant
  const genericTechHighlights = [
    {
      icon: <Cpu className="w-5 h-5 text-copper" />,
      title: "Active HUD Smart Sensor Core",
      desc: "Integrates central processor telemetry displaying speed, incline, and navigational maps right onto your composite handlebars."
    },
    {
      icon: <BatteryCharging className="w-5 h-5 text-blue-400" />,
      title: "Solid-State Regenerative Cell",
      desc: "Recovers electric energy during high-speed decels and braking, extending overall autonomous range by up to 18%."
    },
    {
      icon: <Sliders className="w-5 h-5 text-orange-400" />,
      title: "Biometric Ride Alignment",
      desc: "Micro-adjusts active power assists by sensing muscle stress telemetry from high-performance sensor handgrips."
    }
  ];

  return (
    <section id="features" className="py-24 bg-navy-900 border-t border-b border-white/5 relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] blue-glow rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
            KINETIC INGENUITY
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mt-4">
            Futuristic <br />
            <span className="text-gray-400 font-light">Product features</span>
          </h2>
          <p className="max-w-lg font-sans text-xs sm:text-sm text-gray-400 mt-3 font-light">
            Each FTR prototype is built with a bespoke modular composite layout, granting instant mechanical customizability. Switch variants below to explore key benefits.
          </p>
        </div>

        {/* Feature Layout with Side Product Selector */}
        <div className="grid grid-cols-12 gap-8 items-stretch">
          
          {/* Side Selector (Variant switching) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="block font-mono text-[10px] uppercase text-gray-500 tracking-widest mb-1 pl-1">
                MODEL COMPILATION
              </span>
              
              {variants.map((v) => {
                const isActive = v.id === activeVariant.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => onSelectVariant(v)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex flex-col cursor-pointer ${
                      isActive 
                        ? 'bg-navy-950 border-copper/40 shadow-xl shadow-copper/5' 
                        : 'bg-navy-950/40 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`font-display text-sm font-bold uppercase transition-colors ${isActive ? 'text-copper' : 'text-white'}`}>
                        {v.name}
                      </span>
                      <span className="font-mono text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-md">
                        ${v.price}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                      {v.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Quick checkout CTA under the selector */}
            <div className="glass-panel p-6 rounded-2xl border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full filter blur-xl group-hover:scale-125 transition-transform" />
              <span className="block font-mono text-[9px] text-gray-400 tracking-widest uppercase mb-1">
                READY TO ACQUIRE?
              </span>
              <h4 className="font-display font-bold text-white text-base">
                Secure your {activeVariant.name}
              </h4>
              <p className="font-sans text-xs text-gray-400 mt-2 font-light">
                Secure standard pricing with lifetime complimentary software configurations to your localized cockpit.
              </p>
              
              <button
                onClick={() => onAddToCart(activeVariant)}
                className="mt-4 w-full bg-copper hover:bg-copper/90 text-navy-950 font-display font-bold text-[10px] uppercase tracking-widest py-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Configure & Add</span>
              </button>
            </div>
          </div>

          {/* Center Column: Key specifications & visual image focus */}
          <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-navy-950 rounded-2xl border border-white/5 p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full filter blur-2xl pointer-events-none" />
            
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-copper">ACTIVE PROFILES</span>
              <h3 className="font-display text-lg font-bold text-white uppercase mt-2">{activeVariant.name} Highlights</h3>
              
              <div className="mt-6 space-y-4">
                {activeVariant.keyFeatures.map((feat, index) => (
                  <div key={index} className="flex items-start space-x-3 group">
                    <CheckCircle className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-300 font-sans leading-relaxed group-hover:text-white transition-colors">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Structural Base</span>
                <span className="text-[11px] font-bold text-white font-mono">{activeVariant.specs.frame}</span>
              </div>
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-gray-500 font-mono">Charging Index</span>
                <span className="text-[11px] font-bold text-copper font-mono">{activeVariant.specs.charging}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Generic core technology highlights */}
          <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col justify-between space-y-4">
            <span className="block font-mono text-[10px] uppercase text-gray-500 tracking-widest pl-1">
              INTELLIGENT TELEMETRY
            </span>
            
            {genericTechHighlights.map((tech, index) => (
              <div
                key={index}
                className="glass-panel p-5 rounded-2xl border-white/5 flex items-start space-x-4 glass-panel-hover"
              >
                <div className="p-3 rounded-xl bg-navy-950 border border-white/5 shrink-0">
                  {tech.icon}
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                    {tech.title}
                  </h4>
                  <p className="font-sans text-[11px] sm:text-xs text-gray-400 mt-2 leading-relaxed font-light">
                    {tech.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
