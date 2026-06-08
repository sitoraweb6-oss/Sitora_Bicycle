import React, { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../data';
import { MessageSquare, HelpCircle, ChevronDown, ChevronUp, Star, Award } from 'lucide-react';

export default function FAQAndTestimonials() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>('f1');
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>('Technology');

  const categories = Array.from(new Set(FAQS.map(f => f.category)));
  const filteredFaqs = FAQS.filter(f => f.category === activeFaqCategory);

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  return (
    <section id="reviews" className="py-24 bg-navy-950 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[300px] copper-glow rounded-full opacity-[0.05]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] blue-glow rounded-full opacity-[0.05]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* UPPER: Testimonials Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
              VERIFIABLE METRIC REVIEWS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mt-4">
              PILOT TESTIMONIALS
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mt-2 font-light">
              See what world-class engineers, pioneers, and urban micro-riders declare after taking virtual telemetry test cycles.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-8">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id} 
                className="col-span-12 md:col-span-4 glass-panel p-6 rounded-2xl border-white/5 flex flex-col justify-between glass-panel-hover"
              >
                <div>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-copper text-copper" />
                    ))}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed italic font-light">
                    "{t.comment}"
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0 bg-navy-900">
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold text-white uppercase">{t.name}</h4>
                    <span className="block font-mono text-[9px] text-gray-500">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LOWER: FAQ Section */}
        <div id="faq" className="grid grid-cols-12 gap-8 items-start pt-16 border-t border-white/5">
          
          {/* FAQ Left intro */}
          <div className="col-span-12 lg:col-span-4">
            <span className="font-mono text-[9px] tracking-widest text-copper uppercase bg-copper/5 border border-copper/10 px-3 py-1 rounded-full">
              INFORMATION BAY
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase mt-4">
              FREQUENTLY <br />ASKED SECURES
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3 font-light leading-relaxed">
              Explore deep modular information regarding our superconducting mag-lev systems, Solid-state batteries, and safety guarantees.
            </p>

            {/* Custom security claim */}
            <div className="mt-6 p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-start space-x-3">
              <Award className="w-5 h-5 text-copper shrink-0" />
              <div>
                <h4 className="font-display text-xs font-medium text-white uppercase">FTR Guarantee program</h4>
                <p className="text-[10px] text-gray-500 mt-1 leading-relaxed font-sans">
                  A lifetime warranty applies to all composite monocoques. Any performance cell micro-degradations are replaced immediately from our regional satellite hubs.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion Lists widget */}
          <div className="col-span-12 lg:col-span-8 space-y-4">
            
            {/* Categories filter banner */}
            <div className="flex space-x-2 pb-2 overflow-x-auto border-b border-white/5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveFaqCategory(cat); setActiveFaqId(null); }}
                  className={`font-mono text-[9px] uppercase tracking-widest py-1.5 px-3 rounded-lg border transition-all shrink-0 cursor-pointer ${
                    activeFaqCategory === cat 
                      ? 'bg-copper text-navy-950 font-bold border-copper' 
                      : 'bg-navy-950 border-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Accordion panel */}
            <div className="space-y-3 pt-2">
              {filteredFaqs.map((faq) => {
                const isExpanded = activeFaqId === faq.id;
                return (
                  <div 
                    key={faq.id}
                    className="bg-navy-900 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left p-5 flex items-center justify-between space-x-4 cursor-pointer"
                    >
                      <span className="font-display text-xs sm:text-sm font-semibold text-white uppercase tracking-tight">
                        {faq.question}
                      </span>
                      <span className="p-1 rounded bg-navy-950 border border-white/5 shrink-0 text-gray-400">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t border-white/5">
                        <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
