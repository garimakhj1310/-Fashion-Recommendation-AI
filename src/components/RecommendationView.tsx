import React from 'react';
import { motion } from 'motion/react';
import { Recommendation } from '../types';
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react';

interface RecommendationViewProps {
  recommendation: Recommendation;
  onBack: () => void;
}

export const RecommendationView: React.FC<RecommendationViewProps> = ({ recommendation, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto px-6 py-12"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-12 uppercase tracking-widest text-[10px] font-bold opacity-50 hover:opacity-100 transition-opacity"
      >
        <ArrowLeft size={14} />
        Back to Occasions
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Image and Title */}
        <div className="space-y-8">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-luxury-ink/10">
            {recommendation.imageUrl ? (
              <img
                src={recommendation.imageUrl}
                alt={recommendation.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-luxury-ink/5 flex items-center justify-center">
                <span className="text-luxury-ink/20 font-serif italic">Visualizing your style...</span>
              </div>
            )}
            <div className="absolute top-6 left-6">
              <span className="bg-luxury-paper/90 backdrop-blur px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border border-luxury-ink/10">
                Curated Selection
              </span>
            </div>
          </div>
          
          <div>
            <h2 className="text-5xl font-serif mb-4 leading-tight">{recommendation.title}</h2>
            <p className="text-lg font-light opacity-70 leading-relaxed italic mb-8">
              "{recommendation.description}"
            </p>

            <div className="pt-8 border-t border-luxury-ink/10">
              <h4 className="uppercase tracking-[0.2em] text-[10px] font-bold opacity-40 mb-4">Recommended Palette</h4>
              <div className="flex flex-wrap gap-3">
                {recommendation.colorPalette.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-luxury-ink/5 shadow-sm">
                    <div 
                      className="w-3 h-3 rounded-full border border-luxury-ink/10" 
                      style={{ backgroundColor: color.includes('#') ? color : undefined }}
                    />
                    <span className="text-[10px] uppercase tracking-widest font-medium opacity-70">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-8 bg-luxury-accent" />
              <h4 className="uppercase tracking-[0.2em] text-[11px] font-bold opacity-60">The Ensemble</h4>
            </div>
            <div className="space-y-8">
              {recommendation.items.map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-[10px] opacity-30 mt-1">0{idx + 1}</span>
                    <div>
                      <h5 className="text-xs uppercase tracking-widest font-bold mb-1 group-hover:text-luxury-accent transition-colors">
                        {item.category}
                      </h5>
                      <p className="text-xl font-serif mb-2">{item.suggestion}</p>
                      <p className="text-sm font-light opacity-60 leading-relaxed">
                        {item.reasoning}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-luxury-ink text-luxury-paper p-8 rounded-3xl">
            <div className="flex items-center gap-2 mb-6">
              <Info size={16} className="text-luxury-accent" />
              <h4 className="uppercase tracking-[0.2em] text-[11px] font-bold text-luxury-accent">Stylist Notes</h4>
            </div>
            <ul className="space-y-4">
              {recommendation.styleTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm font-light opacity-80">
                  <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-luxury-accent" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
