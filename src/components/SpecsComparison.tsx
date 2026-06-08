import React, { useState } from 'react';
import { COMPARISON_METRICS, BIKE_VARIANTS } from '../data';
import { Layers, Check, Info, ShieldAlert } from 'lucide-react';
import { BikeVariant } from '../types';

interface SpecsComparisonProps {
  onSelectVariant: (variant: BikeVariant) => void;
  activeVariant: BikeVariant;
}

export default function SpecsComparison({ onSelectVariant, activeVariant }: SpecsComparisonProps) {
  const [comparingVariantId, setComparingVariantId] = useState<string>('cruxon-s');

  const comparingVariant = BIKE_VARIANTS.find(v => v.id === comparingVariantId) || BIKE_VARIANTS[1];

  return (
    <section id="specs" className="py-24 bg-navy-950 relative overflow-hidden">
      
      {/* Background radial soft cyan blue lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] blue-glow rounded-full opacity-[0.08]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
            DATA COMPARISON
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mt-4">
            SPECIFICATION METRICS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3 font-light leading-relaxed">
            Examine high-performance technical parameters across all three models. Toggle any model to compare key stats directly with your current active selection.
          </p>
        </div>

        {/* Side-by-Side Comparison Dashboard */}
        <div className="grid grid-cols-12 gap-8 items-start">
          
          {/* Comparison Matrix Table */}
          <div className="col-span-12 lg:col-span-8 bg-navy-900 border border-white/5 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-copper" />
                <h3 className="font-display font-medium text-base text-white">Chassis Parameter Grid</h3>
              </div>
              <div className="flex space-x-2">
                {BIKE_VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => onSelectVariant(v)}
                    className={`font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all ${
                      v.id === activeVariant.id
                        ? 'bg-copper text-navy-950 border-copper font-bold'
                        : 'bg-navy-950 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {v.name.split(' ').slice(1).join(' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-gray-500 uppercase tracking-widest font-mono text-[9px]">
                    <th className="py-3 px-4">Parameter</th>
                    <th className="py-3 px-4 text-copper font-bold">Active ({activeVariant.name.split(' ').pop()})</th>
                    <th className="py-3 px-4">Model A</th>
                    <th className="py-3 px-4">Model S</th>
                    <th className="py-3 px-4">Model D</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {COMPARISON_METRICS.map((metric) => (
                    <tr 
                      key={metric.key} 
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-4 px-4 font-semibold text-white">{metric.name}</td>
                      <td className="py-4 px-4 font-mono font-bold text-copper bg-copper/5 border-l border-r border-copper/10">
                        {metric[activeVariant.id === 'cruxon-a' ? 'a' : activeVariant.id === 'cruxon-s' ? 's' : 'd']}
                      </td>
                      <td className="py-4 px-4 font-mono text-gray-400">{metric.a}</td>
                      <td className="py-4 px-4 font-mono text-gray-400">{metric.s}</td>
                      <td className="py-4 px-4 font-mono text-gray-400">{metric.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Diagnostic Footnote */}
            <div className="mt-6 flex items-start space-x-2.5 bg-white/[0.02] p-3 rounded-lg border border-white/5">
              <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                All stats are evaluated under optimal track conditions using the FTR Smart Hub emulator. Real-world parameters can vary based on rider biometric profile, altitude gradient ratios, and customized software configurations.
              </p>
            </div>
          </div>

          {/* Graphical Parameter Radar / Visual Progress bar details */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            <div className="glass-panel p-6 rounded-2xl border-white/5">
              <span className="font-mono text-[9px] uppercase tracking-widest text-copper">ACTIVE PROFILE EMULSION</span>
              <h3 className="font-display font-bold text-white text-lg uppercase mt-2">{activeVariant.name}</h3>
              <p className="font-sans text-xs text-gray-400 mt-2 font-light">
                This configuration highlights specialized racing speeds and custom material ratios. Maximize track efficiency or street safety parameter dials.
              </p>

              {/* Progress Bar Metrics */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-[10px] uppercase font-mono mb-1.5">
                    <span className="text-gray-400">Velocity (Aero efficiency)</span>
                    <span className="text-white font-bold">
                      {activeVariant.id === 'cruxon-a' ? '78%' : activeVariant.id === 'cruxon-s' ? '88%' : '98%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-copper transition-all duration-500" 
                      style={{ width: activeVariant.id === 'cruxon-a' ? '78%' : activeVariant.id === 'cruxon-s' ? '88%' : '98%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] uppercase font-mono mb-1.5">
                    <span className="text-gray-400">Autonomy (Battery limits)</span>
                    <span className="text-white font-bold">
                      {activeVariant.id === 'cruxon-a' ? '65%' : activeVariant.id === 'cruxon-s' ? '80%' : '95%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-500" 
                      style={{ width: activeVariant.id === 'cruxon-a' ? '65%' : activeVariant.id === 'cruxon-s' ? '80%' : '95%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] uppercase font-mono mb-1.5">
                    <span className="text-gray-400">Torque Intensity</span>
                    <span className="text-white font-bold">
                      {activeVariant.id === 'cruxon-a' ? '72%' : activeVariant.id === 'cruxon-s' ? '85%' : '94%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-cyan-400 transition-all duration-500" 
                      style={{ width: activeVariant.id === 'cruxon-a' ? '72%' : activeVariant.id === 'cruxon-s' ? '85%' : '94%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] uppercase font-mono mb-1.5">
                    <span className="text-gray-400">Agility Ratio (Structural density)</span>
                    <span className="text-white font-bold">
                      {activeVariant.id === 'cruxon-a' ? '92%' : activeVariant.id === 'cruxon-s' ? '82%' : '75%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-orange-500 transition-all duration-500" 
                      style={{ width: activeVariant.id === 'cruxon-a' ? '92%' : activeVariant.id === 'cruxon-s' ? '82%' : '75%' }}
                    />
                  </div>
                </div>
              </div>

              {/* Secure guarantee badge */}
              <div className="mt-8 pt-5 border-t border-white/5 flex items-start space-x-3 text-gray-400">
                <Check className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                <span className="text-[10px] leading-relaxed">
                  Every chassis prototype is fully certified by the Global Aero-Cycling Committee (GACC) and is dispatched in bespoke anti-vibration shock pods.
                </span>
              </div>
            </div>

            {/* Model Comparison switcher helper card */}
            <div className="bg-navy-900 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
              <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-1">
                COMPARE SPEED COUPE
              </span>
              <div className="flex items-center justify-between">
                <select 
                  value={comparingVariantId}
                  onChange={(e) => setComparingVariantId(e.target.value)}
                  className="bg-navy-950 border border-white/10 text-xs font-mono rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-copper"
                >
                  {BIKE_VARIANTS.filter(v => v.id !== activeVariant.id).map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
                <div className="text-right">
                  <span className="block text-[8px] font-mono text-gray-500 uppercase">SPEED COMPARE GAP</span>
                  <span className="text-xs font-bold text-copper font-mono">
                    +{activeVariant.specs.speed} vs {comparingVariant.specs.speed}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
