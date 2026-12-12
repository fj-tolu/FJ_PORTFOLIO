import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { ABOUT_IMAGE } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';

export const AboutModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-obsidian/92 backdrop-blur-xl flex items-start lg:items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About modal"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white bg-obsidian/80 backdrop-blur-md border border-white/15 rounded-full w-11 h-11 flex items-center justify-center transition-colors z-[110]"
          >
            <X size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full pt-14 pb-8 lg:py-0"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/25 bg-ink shadow-[0_0_30px_rgba(255,255,255,0.12)] ring-1 ring-white/15">
                  <OptimizedImage
                    src={ABOUT_IMAGE}
                    alt="Favour Jacobs"
                    priority
                    wrapperClassName="w-full h-full"
                    className="grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6 md:mb-10">
                  ABOUT <span className="text-white/20">ME.</span>
                </h2>

                <div className="space-y-6 md:space-y-8">
                  <div className="space-y-4 md:space-y-6 text-sm sm:text-base md:text-lg text-white/65 leading-relaxed">
                    <p>
                      I am a graphic designer dedicated to building clean, professional visual identities
                      for brands. My core focus is on taking complex concepts and translating them into
                      polished, easy-to-understand graphics that speak directly to an audience. Using
                      Photoshop as my primary tool, I specialize in sleek, corporate aesthetics. I
                      naturally lean toward modern, sophisticated styles—incorporating elements like
                      monocolor palettes, dark themes, and subtle glass morphism to give brands a
                      premium feel.
                    </p>
                    <p>
                      For me, effective design is never about overcomplicating things
                      or adding unnecessary clutter; it is about creating straightforward, high-quality
                      visuals that make a business look trustworthy and established.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 pt-2">
                    <div>
                      <h4 className="text-[11px] font-mono text-white/40 uppercase tracking-widest mb-3">
                        Core Skills
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm font-bold uppercase tracking-wider">
                        <li>Logo Design</li>
                        <li>Typography and Layout</li>
                        <li>Motion Graphics</li>
                        <li>Brand Identity</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-mono text-white/40 uppercase tracking-widest mb-3">
                        Experience
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm sm:text-base font-bold">Lead Designer</p>
                          <p className="text-xs text-white/40">2021 — Present</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
