import React, { useState } from 'react';
import { Mail, User, ShieldAlert, Sparkles, Send, Check } from 'lucide-react';
import { BikeVariant } from '../types';

interface ContactFormProps {
  variants: BikeVariant[];
  onAddToCart: (variant: BikeVariant) => void;
  activeVariant: BikeVariant;
}

export default function ContactForm({ variants, onAddToCart, activeVariant }: ContactFormProps) {
  // Booking Customizer States
  const [selectedModel, setSelectedModel] = useState<string>(activeVariant.id);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [extraTelemetry, setExtraTelemetry] = useState<boolean>(true);
  const [extraGrip, setExtraGrip] = useState<boolean>(false);
  const [extraLidar, setExtraLidar] = useState<boolean>(false);
  const [customMsg, setCustomMsg] = useState<string>('');
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Form Validation
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill in both Name and Email channels.');
      return;
    }

    setIsSubmitting(true);

    // Simulate instant secure dispatch to FTR headquarters
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset
      setName('');
      setEmail('');
      setCustomMsg('');
    }, 1500);
  };

  return (
    <section id="pricing" className="py-24 bg-navy-900 border-t border-b border-white/5 relative overflow-hidden">
      
      {/* Background glow highlights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[300px] blue-glow rounded-full opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Tier Pricing Cards */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
              PLANETARY PRICING SYSTEMS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mt-4">
              PROTOTYPE PRICING TIER
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mt-2 font-light">
              Choose your performance baseline architecture. Secure instant access with bespoke carbon credit financing.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-8 items-stretch">
            {variants.map((v) => {
              const isActiveChoice = v.id === activeVariant.id;
              
              return (
                <div 
                  key={v.id} 
                  className={`col-span-12 md:col-span-4 rounded-3xl p-6 border flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                    isActiveChoice 
                      ? 'bg-navy-950 border-copper shadow-[0_0_30px_rgba(59,130,246,0.15)]' 
                      : 'bg-navy-950/50 border-white/5 hover:border-white/20'
                  }`}
                >
                  {/* Subtle active border marker */}
                  {isActiveChoice && (
                    <span className="absolute top-4 right-4 bg-copper text-navy-950 font-mono text-[8px] font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                      ACTIVE PICK
                    </span>
                  )}

                  <div>
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block mb-1">
                      {v.tagline}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white uppercase">{v.name}</h4>
                    
                    <div className="my-6">
                      <span className="font-display text-3xl lg:text-4xl font-extrabold text-white font-mono">
                        ${v.price.toLocaleString()}
                      </span>
                      <span className="text-gray-500 text-[10px] uppercase font-mono ml-2">Standard Dispatch</span>
                    </div>

                    <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6 font-light">
                      {v.description}
                    </p>

                    <div className="space-y-3.5 border-t border-white/5 pt-6 mb-8">
                      <div className="flex items-center space-x-3 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-copper shrink-0" />
                        <span>Bespoke Composite Monocoque ({v.specs.frame})</span>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-copper shrink-0" />
                        <span>High Velocity Engine ({v.specs.power})</span>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-copper shrink-0" />
                        <span>Lifetime OTA Diagnostic Code Keys</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => onAddToCart(v)}
                      className="w-full bg-white hover:bg-copper text-navy-950 font-display font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-black/20 hover:shadow-copper/10"
                    >
                      <span>Acquire baseline</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedModel(v.id);
                        const el = document.getElementById('customize-builder');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-transparent hover:bg-white/5 text-gray-400 hover:text-white border border-white/10 py-3 rounded-xl transition-colors font-mono text-[10px] uppercase tracking-widest"
                    >
                      Configure Specs
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Builder & Test Ride Booking Form */}
        <div id="customize-builder" className="grid grid-cols-12 gap-8 items-start pt-16 border-t border-white/5">
          
          {/* Builder Left info */}
          <div className="col-span-12 lg:col-span-5">
            <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
              INTERACTIVE BUILDER
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase mt-4">
              TELEMETRY & PROTO <br />CUSTOMIZER
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3 font-light leading-relaxed">
              Design and book a bespoke cybernetic telemetry session or order a certified high-performance virtual test ride. Submit your custom metrics to the FTR engineering department.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start space-x-3">
                <span className="p-1 rounded bg-navy-950 border border-white/5 font-mono text-xs font-bold text-copper shrink-0">01</span>
                <div>
                  <h5 className="font-display text-xs font-bold text-white uppercase">Instant AI Appraisal</h5>
                  <p className="font-sans text-[11px] text-gray-500 mt-0.5 leading-relaxed">
                    Based on optional custom add-ons selected, we curate special motor power limits tailored for your municipal zoning laws.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="p-1 rounded bg-navy-950 border border-white/5 font-mono text-xs font-bold text-copper shrink-0">02</span>
                <div>
                  <h5 className="font-display text-xs font-bold text-white uppercase">Certified Test Cycle</h5>
                  <p className="font-sans text-[11px] text-gray-500 mt-0.5 leading-relaxed">
                    A virtual spatial test ride allows testing high-velocity stability before your physical chassis shipping triggers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Builder Form */}
          <div className="col-span-12 lg:col-span-7 bg-navy-950 border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full filter blur-2xl pointer-events-none" />
            
            <h3 className="font-display text-sm font-semibold uppercase text-white tracking-wider pb-4 border-b border-white/5 mb-6">
              Custom Chassis Configurator
            </h3>

            <form onSubmit={handleBookingSubmit} className="space-y-6">
              
              {/* Select active model */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] uppercase text-gray-500 tracking-widest pl-1">
                  1. Baseline Model
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {variants.map((v) => (
                    <button
                      type="button"
                      key={v.id}
                      onClick={() => setSelectedModel(v.id)}
                      className={`text-center p-3 rounded-xl border font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                        selectedModel === v.id
                          ? 'border-copper bg-copper/10 text-copper font-bold'
                          : 'border-white/5 bg-navy-900 text-gray-400 hover:text-white'
                      }`}
                    >
                      {v.name.split(' ').slice(1).join(' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extras multi selector checklist */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] uppercase text-gray-400 tracking-widest pl-1">
                  2. Select Smart Extras
                </label>
                <div className="space-y-2.5">
                  <div 
                    onClick={() => setExtraTelemetry(!extraTelemetry)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                      extraTelemetry ? 'border-copper/40 bg-copper/5' : 'border-white/5 bg-navy-900/40 hover:bg-navy-900'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase">Extended Solid-State Cell</span>
                      <span className="block text-[10px] text-gray-500">Adds details mapping +40km additional battery autonomy</span>
                    </div>
                    <div className="w-5 h-5 rounded-md border border-white/20 flex items-center justify-center bg-navy-950">
                      {extraTelemetry && <Check className="w-3.5 h-3.5 text-copper" />}
                    </div>
                  </div>

                  <div 
                    onClick={() => setExtraGrip(!extraGrip)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                      extraGrip ? 'border-copper/40 bg-copper/5' : 'border-white/5 bg-navy-900/40 hover:bg-navy-900'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase">Biometric Grip Indicators</span>
                      <span className="block text-[10px] text-gray-500">Active temperature & heartrate sensors</span>
                    </div>
                    <div className="w-5 h-5 rounded-md border border-white/20 flex items-center justify-center bg-navy-950">
                      {extraGrip && <Check className="w-3.5 h-3.5 text-copper" />}
                    </div>
                  </div>

                  <div 
                    onClick={() => setExtraLidar(!extraLidar)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                      extraLidar ? 'border-copper/40 bg-copper/5' : 'border-white/5 bg-navy-900/40 hover:bg-navy-900'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase">Integrated 360° micro-Lidar</span>
                      <span className="block text-[10px] text-gray-500">Proximity collision alerts via active brake haptics</span>
                    </div>
                    <div className="w-5 h-5 rounded-md border border-white/20 flex items-center justify-center bg-navy-950">
                      {extraLidar && <Check className="w-3.5 h-3.5 text-copper" />}
                    </div>
                  </div>
                </div>
              </div>

              {/* Informational inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="block font-mono text-[9px] uppercase text-gray-500 tracking-wider">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="e.g. Sterling Archer"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-navy-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-copper transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="block font-mono text-[9px] uppercase text-gray-500 tracking-wider">
                    Email Receiver
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      placeholder="e.g. sterling@ftr.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-navy-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-copper transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Message inputs */}
              <div className="space-y-1.5 text-left">
                <label className="block font-mono text-[9px] uppercase text-gray-500 tracking-wider">
                  Weight Capacity / Custom notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Note special height requirements, typical street elevation percentage, or accessory mounts..."
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  className="w-full bg-navy-900 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-copper transition-colors resize-none"
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg ${
                  isSubmitting 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-copper hover:bg-copper/90 text-navy-950 shadow-copper/10 hover:shadow-copper/20'
                }`}
              >
                {isSubmitting ? (
                  <span>TRANSMITTING SIGNAL...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit Custom Build Info</span>
                  </>
                )}
              </button>

              {/* Success Notification feedback block */}
              {submitSuccess && (
                <div className="mt-4 p-4 rounded-xl bg-copper/10 border border-copper/30 text-copper flex items-start space-x-2">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="font-display font-semibold text-xs uppercase">Bespoke Telemetry Signal Secured</h5>
                    <p className="font-sans text-[10px] text-gray-300 mt-1 leading-relaxed">
                      Our spatial design system has successfully registered your parameters. An FTR certified technician will dispatch telecommunication instructions to your inbox shortly.
                    </p>
                  </div>
                </div>
              )}

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
