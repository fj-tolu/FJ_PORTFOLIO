import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const ITEMS = [
  'BRAND IDENTITY',
  'SOCIAL MEDIA CAMPAIGNS',
  'SWIPEABLE CAROUSELS',
  'EVENT & PROGRAMME FLYERS',
  'VISUAL SYSTEMS',
  'PACKAGING & MERCH',
  'SALES & PROMO GRAPHICS',
];

export const DisciplineMarquee = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-3.5 select-none"
    >
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center gap-8 will-change-transform"
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.3em] uppercase text-white/55">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
