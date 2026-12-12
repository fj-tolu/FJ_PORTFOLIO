import React from 'react';
import { motion } from 'motion/react';

export const SectionSeparator = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-[2px] overflow-hidden bg-white/[0.06] ${className}`}>
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent will-change-transform"
      />
      <motion.div
        animate={{ x: ['200%', '-100%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent will-change-transform"
      />
    </div>
  );
};
