import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { GraphicElement, backgroundIcons } from './BackgroundGraphics';

export const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgroundIcons.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[calc(100svh-1rem)] flex items-center px-4 sm:px-6 pt-24 pb-12 sm:pt-28 lg:pt-36 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-center">
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center lg:text-left z-10 w-full"
        >
          <span className="inline-block text-[11px] sm:text-xs md:text-sm font-mono tracking-[0.35em] sm:tracking-[0.5em] text-white/40 uppercase mb-6 sm:mb-8 md:mb-10">
            Graphics Designer
          </span>

          <h1 className="flex flex-col items-center lg:items-start gap-0 font-display font-extrabold tracking-tighter leading-[0.86] mb-8 sm:mb-10 md:mb-14 text-[clamp(2.55rem,12.5vw,4.5rem)] sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] uppercase">
            <div className="flex items-start justify-center lg:justify-start max-w-full">
              <span className="text-white">DESIGNIN</span>
              <span className="bg-white text-obsidian px-1.5 sm:px-3 md:px-4 py-0.5 sm:py-1 ml-1 md:ml-2 -translate-y-[8%]">
                G
              </span>
            </div>

            <div className="bg-white text-obsidian px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 mt-[0.06em]">
              BRANDS
            </div>

            <div className="text-white mt-[0.02em]">PEOPLE</div>

            <div className="flex items-center justify-center lg:justify-start mt-[0.06em]">
              <span className="bg-white text-obsidian px-2 sm:px-3 md:px-4 py-0.5 sm:py-1">
                REMEMBER!
              </span>
            </div>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base md:text-xl text-white/60 leading-relaxed font-light mb-8 sm:mb-10 md:mb-12 px-2 sm:px-0">
            Helping businesses turn ideas into brands people remember through
            strategic branding, social media, and digital design.
          </p>

          <div className="flex flex-col items-center lg:items-start gap-6">
            <button
              type="button"
              onClick={() =>
                document.getElementById('social-media')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="flex items-center gap-4 sm:gap-6 group cursor-pointer justify-center lg:justify-start mx-auto lg:mx-0 min-h-[48px]"
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-obsidian transition-all duration-500"
              >
                <ArrowDownRight size={22} className="md:w-7 md:h-7" />
              </motion.div>
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/40 group-hover:text-white transition-colors whitespace-nowrap">
                Explore Portfolio
              </span>
            </button>

            {/* Quick Direct Page Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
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
          </div>
        </motion.div>

        {/* Right Side: Animated Graphics (Desktop) */}
        <div className="hidden lg:flex items-center justify-center relative h-[540px] xl:h-[640px]">
          <div className="absolute inset-0 flex items-center justify-center scale-105 xl:scale-115">
            <GraphicElement index={index} size={440} showColor={true} />
          </div>

          <div className="absolute top-0 right-[-8%] text-[10px] font-mono text-white/20 tracking-[0.5em] uppercase [writing-mode:vertical-rl] opacity-50">
            System.v2.0 // Design.Engineering
          </div>
          <div className="absolute bottom-0 left-0 text-[10px] font-mono text-white/10 tracking-widest uppercase">
            001 // 010 // 100 // 111
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent" />
      </motion.div>
    </section>
  );
};
