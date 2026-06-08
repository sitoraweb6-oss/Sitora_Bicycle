// Core Attribution Component
import React from 'react';

interface CoreAttributionProps {
  variant?: 'footer' | 'floating';
}

export default function CoreAttribution({ variant = 'footer' }: CoreAttributionProps) {
  if (variant === 'floating') {
    return (
      <div 
        className="fixed bottom-6 right-6 z-50 hidden md:block pointer-events-none select-none"
        id="floating-attribution"
      >
        <div className="pointer-events-auto bg-navy-950/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/5 hover:border-glow-blue/30 shadow-lg hover:shadow-glow-blue/10 transition-all duration-300 flex items-center gap-2 text-[10px] tracking-wider font-mono text-gray-500 hover:text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-glow-blue animate-pulse" />
          <span>Developed by</span>
          <a
            href="https://sitora.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-glow-blue font-bold tracking-wide transition-colors uppercase"
          >
            Sitora Web
          </a>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="flex items-center gap-2 select-none border border-white/5 px-4 py-2 rounded-full bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 text-[10px] font-mono tracking-wider text-gray-500 hover:text-white group pointer-events-auto shadow-sm hover:shadow-glow-blue/5 hover:border-glow-blue/20"
      id="footer-attribution"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-glow-blue group-hover:scale-125 transition-transform duration-300" />
      <span>Developed by</span>
      <a
        href="https://sitora.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-glow-blue font-bold tracking-widest uppercase transition-colors relative after:absolute after:-bottom-0.5 after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-glow-blue after:transition-all after:duration-300"
      >
        Sitora Web
      </a>
    </div>
  );
}
