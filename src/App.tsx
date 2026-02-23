import React, { useState } from 'react';
import { Header } from './components/Header';
import { OccasionCard } from './components/OccasionCard';
import { RecommendationView } from './components/RecommendationView';
import { OCCASIONS } from './constants';
import { Occasion, Recommendation } from './types';
import { getFashionRecommendation } from './services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [gender, setGender] = useState<string>('unisex');

  const handleOccasionSelect = async (occasion: Occasion) => {
    setSelectedOccasion(occasion);
    setLoading(true);
    try {
      const rec = await getFashionRecommendation(occasion.name, gender);
      setRecommendation(rec);
    } catch (error) {
      console.error("Error getting recommendation:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedOccasion(null);
    setRecommendation(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence mode="wait">
        {!selectedOccasion ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1"
          >
            <Header />
            
            <main className="max-w-7xl mx-auto px-6 py-16">
              <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-[1px] w-12 bg-luxury-ink/20" />
                  <h2 className="uppercase tracking-[0.4em] text-[12px] font-bold opacity-40">Select Your Occasion</h2>
                </div>
                
                <div className="flex bg-white rounded-full p-1 border border-luxury-ink/5 shadow-sm">
                  {['unisex', 'masculine', 'feminine'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
                        gender === g 
                          ? 'bg-luxury-ink text-luxury-paper shadow-lg' 
                          : 'text-luxury-ink/40 hover:text-luxury-ink'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {OCCASIONS.map((occasion) => (
                  <OccasionCard
                    key={occasion.id}
                    occasion={occasion}
                    onClick={() => handleOccasionSelect(occasion)}
                  />
                ))}
              </div>
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="recommendation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1"
          >
            {loading ? (
              <div className="fixed inset-0 flex flex-col items-center justify-center bg-luxury-paper z-50">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mb-8"
                >
                  <Loader2 size={48} className="text-luxury-accent" />
                </motion.div>
                <h2 className="text-3xl font-serif italic mb-2">Curating your style...</h2>
                <p className="text-sm font-light opacity-50 uppercase tracking-widest">Consulting our AI fashion archive</p>
              </div>
            ) : (
              recommendation && (
                <RecommendationView
                  recommendation={recommendation}
                  onBack={handleBack}
                />
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-12 px-6 text-center border-t border-luxury-ink/5 mt-auto">
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">
          &copy; 2026 VogueAI &bull; Powered by Gemini
        </p>
      </footer>
    </div>
  );
}
