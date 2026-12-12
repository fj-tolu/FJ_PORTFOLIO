import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_DESIGN_THUMBS } from '@/src/constants';

const LINE_TRANSITION = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1],
};

const GRID_CELL_COUNT = 24;
const INITIAL_ACTIVE_SLOTS = [1, 5, 8, 13, 16, 20];

const HeroDesignGrid = () => {
  const shouldReduceMotion = useReducedMotion();
  const [slots, setSlots] = useState(() =>
    Array.from({ length: GRID_CELL_COUNT }, (_, idx) => ({
      active: INITIAL_ACTIVE_SLOTS.includes(idx),
      imgIndex: idx % HERO_DESIGN_THUMBS.length,
      cycle: 0,
    }))
  );

  useEffect(() => {
    if (shouldReduceMotion || HERO_DESIGN_THUMBS.length === 0) return;

    const timer = setInterval(() => {
      setSlots((prev) => {
        const next = [...prev];
        // Pick 2 random cells to toggle/pop in or out with a new design
        for (let step = 0; step < 2; step++) {
          const cellIdx = Math.floor(Math.random() * GRID_CELL_COUNT);
          const current = next[cellIdx];
          const nextImg =
            (current.imgIndex + 1 + Math.floor(Math.random() * 5)) %
            HERO_DESIGN_THUMBS.length;

          next[cellIdx] = {
            active: !current.active || Math.random() > 0.35,
            imgIndex: nextImg,
            cycle: current.cycle + 1,
          };
        }
        return next;
      });
    }, 850);

    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Matte Grid */}
      <div className="w-full h-full grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 p-2 sm:p-4">
        {slots.map((slot, cellIdx) => (
          <div
            key={cellIdx}
            className="relative aspect-[4/5] rounded-lg border border-white/[0.04] bg-white/[0.015] overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {slot.active && (
                <motion.img
                  key={`${cellIdx}-${slot.cycle}`}
                  src={HERO_DESIGN_THUMBS[slot.imgIndex]}
                  alt=""
                  loading="eager"
                  decoding="async"
                  initial={shouldReduceMotion ? { opacity: 0.2 } : { opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 0.2, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover grayscale contrast-125 will-change-transform"
                />
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Soft Matte Vignette so centered typography stays crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.45)_0%,rgba(10,10,10,0.82)_72%,rgba(10,10,10,0.96)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian to-transparent" />
    </div>
  );
};

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const lineVariants = {
    hidden: { y: shouldReduceMotion ? 0 : '110%', opacity: 0 },
    visible: (delay = 0) => ({
      y: '0%',
      opacity: 1,
      transition: { ...LINE_TRANSITION, delay },
    }),
  };

  return (
    <section className="relative min-h-[calc(100svh-1rem)] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-x-clip">
      {/* Matte Grid of Random Popping Design Silhouettes at 20% Opacity */}
      <HeroDesignGrid />

      {/* Centered Content */}
      <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center z-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          <span className="h-px w-6 sm:w-10 bg-white/20" />
          <span className="text-[11px] sm:text-xs md:text-sm font-mono tracking-[0.35em] sm:tracking-[0.5em] text-white/50 uppercase">
            Graphics Designer
          </span>
          <span className="h-px w-6 sm:w-10 bg-white/20" />
        </motion.div>

        {/* Kinetic Masked Headline (Exact wording preserved, centered) */}
        <h1 className="flex flex-col items-center gap-1 sm:gap-1.5 font-display font-extrabold tracking-tighter leading-[0.88] mb-8 sm:mb-10 text-[clamp(2.55rem,12.2vw,4.75rem)] sm:text-7xl md:text-8xl lg:text-[7.25rem] xl:text-[8.5rem] uppercase">
          <span className="overflow-hidden py-0.5">
            <motion.span
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="inline-flex items-center justify-center"
            >
              <span className="text-white">DESIGNIN</span>
              <span className="bg-white text-obsidian px-1.5 sm:px-3 md:px-4 py-0.5 ml-1 md:ml-2">
                G
              </span>
            </motion.span>
          </span>

          <span className="overflow-hidden py-0.5">
            <motion.span
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="relative inline-block bg-white text-obsidian px-3 sm:px-5 md:px-6 py-0.5 sm:py-1 overflow-hidden"
            >
              <span>BRANDS</span>
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-obsidian/15 to-transparent -skew-x-12"
                />
              )}
            </motion.span>
          </span>

          <span className="overflow-hidden py-0.5">
            <motion.span
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={0.23}
              className="inline-block text-white"
            >
              PEOPLE
            </motion.span>
          </span>

          <span className="overflow-hidden py-0.5">
            <motion.span
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="relative inline-block bg-white text-obsidian px-3 sm:px-5 md:px-6 py-0.5 sm:py-1 overflow-hidden"
            >
              <span>REMEMBER!</span>
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 3.2,
                    delay: 1.4,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-obsidian/15 to-transparent -skew-x-12"
                />
              )}
            </motion.span>
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="max-w-xl mx-auto text-sm sm:text-base md:text-xl text-white/60 leading-relaxed font-light mb-8 sm:mb-10 px-2 sm:px-0"
        >
          Helping businesses turn ideas into brands people remember through
          strategic branding, social media, and digital design.
        </motion.p>

        {/* Centered Primary CTA & Direct Page Links */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46 }}
          className="flex flex-col items-center gap-6"
        >
          <button
            type="button"
            onClick={() =>
              document.getElementById('social-media')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="flex items-center gap-4 sm:gap-5 group cursor-pointer justify-center min-h-[48px]"
          >
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-obsidian transition-all duration-300"
            >
              <ArrowDownRight size={20} className="md:w-6 md:h-6" />
            </motion.div>
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] sm:tracking-[0.38em] text-white/50 group-hover:text-white transition-colors whitespace-nowrap">
              Explore Portfolio
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {[
              { label: 'Social Media', to: '/social-media' },
              { label: 'Carousels', to: '/carousels' },
              { label: 'Branding', to: '/branding' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white hover:text-obsidian text-xs font-mono uppercase tracking-wider text-white/70 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight size={12} />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Centered Scroll Indicator */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:block z-10"
      >
        <div className="w-px h-9 bg-gradient-to-b from-white/25 to-transparent" />
      </motion.div>
    </section>
  );
};
