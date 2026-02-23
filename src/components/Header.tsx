import React from 'react';
import { Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="py-12 px-6 md:px-12 flex flex-col items-center text-center border-b border-luxury-ink/10">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-luxury-accent" />
        <span className="uppercase tracking-[0.3em] text-[10px] font-bold opacity-60">AI Fashion Concierge</span>
      </div>
      <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-6">
        Vogue<span className="italic font-serif">AI</span>
      </h1>
      <p className="max-w-xl text-lg font-light opacity-70 leading-relaxed">
        Curating your perfect ensemble through the lens of artificial intelligence and high-fashion expertise.
      </p>
    </header>
  );
};
