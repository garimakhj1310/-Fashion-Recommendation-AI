import React from 'react';
import { motion } from 'motion/react';
import { Occasion } from '../types';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface OccasionCardProps {
  occasion: Occasion;
  onClick: () => void;
}

export const OccasionCard: React.FC<OccasionCardProps> = ({ occasion, onClick }) => {
  const Icon = (Icons as any)[occasion.icon] as LucideIcon;

  return (
    <motion.button
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-white border border-luxury-ink/5 shadow-sm text-left"
    >
      <img
        src={occasion.image}
        alt={occasion.name}
        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-ink/80 via-luxury-ink/20 to-transparent" />
      
      <div className="absolute bottom-0 left-0 p-6 w-full text-luxury-paper">
        <div className="flex items-center gap-2 mb-2 opacity-60">
          {Icon && <Icon size={14} />}
          <span className="uppercase tracking-widest text-[9px] font-bold">Occasion</span>
        </div>
        <h3 className="text-2xl font-serif mb-1">{occasion.name}</h3>
        <p className="text-xs opacity-70 font-light line-clamp-2">{occasion.description}</p>
      </div>
    </motion.button>
  );
};
