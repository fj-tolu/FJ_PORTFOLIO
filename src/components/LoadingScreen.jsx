import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LoadingScreen = () => {
  // Only show a brief boot splash on the very first visit in a browser session
  // so direct links (/social-media, /branding, /carousels) open immediately.
  const [isVisible, setIsVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('fj_intro_seen');
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const raf = requestAnimationFrame(() => setProgress(100));
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem('fj_intro_seen', '1');
      } catch {
        // ignore storage restrictions
      }
      setIsVisible(false);
    }, 450);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] bg-obsidian flex flex-col items-center justify-center p-6 pointer-events-none"
        >
          <div className="w-full max-w-md space-y-6">
            <div className="flex justify-between items-end gap-4">
              <div className="text-xl sm:text-2xl font-display font-bold tracking-tighter">
                FAVOUR JACOBS<span className="text-white/40">.</span>
              </div>
              <div className="text-[11px] font-mono text-white/40 uppercase tracking-widest">
                Loading
              </div>
            </div>

            <div className="h-px w-full bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-white"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
