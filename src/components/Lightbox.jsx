import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Full-screen responsive Lightbox with keyboard navigation and mobile touch swipe.
 */
export const Lightbox = ({ items, currentIndex, onClose, onNavigate, title }) => {
  const touchStartX = useRef(null);
  const isOpen = currentIndex !== null && items && items.length > 0;
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items?.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !items || items.length < 2) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff < 0) {
      onNavigate((currentIndex + 1) % items.length);
    } else {
      onNavigate((currentIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[150] bg-obsidian/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl flex items-center justify-between mb-4 text-white z-10"
          >
            <div className="min-w-0 pr-4">
              {title && (
                <p className="text-sm md:text-base font-display font-semibold truncate">{title}</p>
              )}
              <p className="text-xs font-mono text-white/50">
                {currentIndex + 1} / {items.length}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-obsidian flex items-center justify-center transition-colors shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex-1 flex items-center justify-center min-h-0"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-2 md:-left-14 w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-obsidian items-center justify-center transition-colors z-10"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <img
              src={current.src}
              alt={current.alt || title || 'Design preview'}
              className="max-w-full max-h-[75vh] md:max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="hidden sm:flex absolute right-2 md:-right-14 w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-obsidian items-center justify-center transition-colors z-10"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Mobile Navigation Controls */}
          {items.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex sm:hidden items-center justify-center gap-6 mt-4"
            >
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="w-12 h-12 rounded-full bg-white/10 active:bg-white active:text-obsidian flex items-center justify-center"
              >
                <ChevronLeft size={22} />
              </button>
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
                Swipe or tap
              </span>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="w-12 h-12 rounded-full bg-white/10 active:bg-white active:text-obsidian flex items-center justify-center"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
