import React, { useState } from 'react';
import { Mail, HelpCircle, ArrowUp, Send, Check } from 'lucide-react';
import CoreAttribution from './core-attribution';

export default function Footer() {
  const [subbed, setSubbed] = useState(false);
  const [mail, setMail] = useState('');

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (mail) {
      setSubbed(true);
      setMail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-navy-950 border-t border-white/5 py-16 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] blue-glow rounded-full opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Column A: Logo & Description */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="font-display text-2xl font-bold tracking-widest text-white">FTR</span>
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            </div>
            <p className="font-sans text-xs text-gray-500 max-w-sm leading-relaxed">
              FTR represents a leap in aerodynamic, spokeless bicycle craftsmanship. Merging solid-state battery endurance with composite mesh frames for high speed city commutes.
            </p>
          </div>

          {/* Column B: Fast Navigation Links */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2 space-y-3">
            <h5 className="font-mono text-[9px] uppercase tracking-widest text-copper">Ecosystem</h5>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">About Series</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Specifications</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Configure Preset</a></li>
            </ul>
          </div>

          {/* Column C: Corporate offices */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2 space-y-3">
            <h5 className="font-mono text-[9px] uppercase tracking-widest text-copper">HQ Terminal</h5>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              340 Aero Research Boulevard<br />
              Zone C, Kyoto Industrial<br />
              Level 18, Sandbox Dome
            </p>
          </div>

          {/* Column D: Newsletter sub */}
          <div className="col-span-12 sm:col-span-12 lg:col-span-4 space-y-3">
            <h5 className="font-mono text-[9px] uppercase tracking-widest text-copper">Telemetry dispatch newsletter</h5>
            <p className="text-xs text-gray-500 font-sans">
              Receive smart firmware updates and custom model releases first.
            </p>

            <form onSubmit={handleSub} className="flex gap-2">
              <input
                type="email"
                placeholder="e.g. pilot@ftr.com"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                required
                className="bg-navy-900 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-copper flex-1 transition-colors"
              />
              <button
                type="submit"
                className="bg-copper hover:bg-copper/90 text-navy-950 p-2.5 rounded-lg transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {subbed && (
              <span className="block font-mono text-[10px] text-copper">
                ✓ Terminal address registered successfully.
              </span>
            )}
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col xl:flex-row items-center justify-between text-[11px] text-gray-500 tracking-wide font-sans gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <span>© 2026 FTR CRUXON SERIES. Engineered and deployed under spatial design regulations.</span>
            <CoreAttribution variant="footer" />
          </div>
          <div className="flex items-center space-x-6 mt-4 xl:mt-0">
            <a href="#privacy" className="hover:text-white transition-colors">Zoning protocol</a>
            <a href="#privacy" className="hover:text-white transition-colors">Telemetry keys</a>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer text-copper shrink-0"
            >
              <span>TOP OF DOME</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
