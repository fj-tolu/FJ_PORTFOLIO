import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CV_URL } from '@/src/constants';

export const Header = ({ onOpenAbout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > (isHome ? window.innerHeight * 0.25 : 20));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Close mobile menu when route or hash changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Social Media', href: '/social-media' },
    { name: 'Branding', href: '/branding' },
    { name: 'Carousels', href: '/carousels' },
  ];

  const handleContactClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    setIsMobileMenuOpen(false);
    onOpenAbout?.();
  };

  const showGlassBar = isScrolled || !isHome || isMobileMenuOpen;

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6',
        showGlassBar
          ? 'bg-obsidian/85 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        <Link to="/" className="flex items-center gap-3 group min-h-[44px]">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white text-obsidian flex items-center justify-center font-display font-black text-lg sm:text-xl tracking-tighter transition-transform group-hover:rotate-12">
            FJ
          </div>
          <span className="text-lg sm:text-2xl font-display font-bold tracking-tighter">
            FAVOUR JACOBS<span className="text-white/40">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={handleAboutClick}
            className="text-sm font-medium text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            About
          </button>
          <a
            href="#contact"
            onClick={handleContactClick}
            className="text-sm font-medium text-white/60 hover:text-white transition-colors"
          >
            Contact
          </a>
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-obsidian px-5 py-2.5 rounded-full text-sm font-bold hover:bg-white/90 transition-all flex items-center gap-2 group"
          >
            Download CV
            <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
        </nav>

        {/* Mobile / Tablet Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden text-white w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] bottom-0 bg-obsidian/98 backdrop-blur-2xl border-t border-white/10 p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'text-2xl font-display font-semibold py-3 border-b border-white/5 transition-colors flex items-center justify-between',
                      isActive ? 'text-white' : 'text-white/60 hover:text-white'
                    )}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                        Active
                      </span>
                    )}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleAboutClick}
                className="text-left text-2xl font-display font-semibold py-3 border-b border-white/5 text-white/60 hover:text-white transition-colors"
              >
                About Me
              </button>

              <a
                href="#contact"
                onClick={handleContactClick}
                className="text-2xl font-display font-semibold py-3 border-b border-white/5 text-white/60 hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>

            <div className="pt-6 pb-4">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-obsidian w-full py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2"
              >
                Download CV
                <Download size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
