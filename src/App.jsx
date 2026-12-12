import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DisciplineMarquee } from './components/DisciplineMarquee';
import { SocialMediaSection } from './components/SocialMediaSection';
import { BrandingSection } from './components/BrandingSection';
import { CarouselsSection } from './components/CarouselsSection';
import { Contact } from './components/Contact';
import { AboutModal } from './components/AboutModal';
import { BackgroundGraphics } from './components/BackgroundGraphics';
import { LoadingScreen } from './components/LoadingScreen';
import { SectionSeparator } from './components/SectionSeparator';
import { SeoHead } from './components/SeoHead';
import { User } from 'lucide-react';

const SocialMedia = lazy(() =>
  import('./pages/Categories').then((m) => ({ default: m.SocialMedia }))
);
const Branding = lazy(() =>
  import('./pages/Categories').then((m) => ({ default: m.Branding }))
);
const CarouselsPage = lazy(() =>
  import('./pages/Categories').then((m) => ({ default: m.CarouselsPage }))
);
const ProjectDetail = lazy(() =>
  import('./components/ProjectDetail').then((m) => ({ default: m.ProjectDetail }))
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-white/80 origin-left z-[60] pointer-events-none"
    />
  );
};

const Home = ({ isAboutRoute }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <SeoHead
      title={isAboutRoute ? 'About Me' : undefined}
      description={
        isAboutRoute
          ? 'About Favour Jacobs (Jacobs Favour Olamilekan) — Graphic Designer in Ilorin, Nigeria specializing in brand identity, social media campaigns, and carousels.'
          : 'Favour Jacobs — Graphic & Brand Identity Designer in Ilorin, Nigeria. Strategic branding, social media campaigns, and swipeable carousels.'
      }
      path={isAboutRoute ? '/about' : '/'}
    />
    <Hero />
    <DisciplineMarquee />
    <SocialMediaSection />
    <SectionSeparator />
    <BrandingSection />
    <SectionSeparator />
    <CarouselsSection />
  </motion.div>
);

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center pt-28">
    <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
  </div>
);

const NotFound = () => (
  <div className="min-h-[70vh] flex items-center justify-center px-6 pt-28">
    <SeoHead
      title="Page Not Found"
      description="Explore Favour Jacobs' branding, social media campaigns, and carousel design portfolio."
      path="/404"
    />
    <div className="text-center max-w-md space-y-5">
      <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/40">404</p>
      <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tighter">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-white/50">
        That link does not match a page in the portfolio. Jump straight to one of the sections below:
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-white text-obsidian text-xs font-bold uppercase tracking-widest"
        >
          Home
        </Link>
        <Link
          to="/branding"
          className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-bold uppercase tracking-widest hover:bg-white/10"
        >
          Branding
        </Link>
        <Link
          to="/social-media"
          className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-bold uppercase tracking-widest hover:bg-white/10"
        >
          Social Media
        </Link>
        <Link
          to="/carousels"
          className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-bold uppercase tracking-widest hover:bg-white/10"
        >
          Carousels
        </Link>
      </div>
    </div>
  </div>
);

const AppContent = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/about') {
      setIsAboutOpen(true);
    }
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <ScrollProgress />
      <LoadingScreen />
      <BackgroundGraphics />
      <Header onOpenAbout={() => setIsAboutOpen(true)} />

      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<Home isAboutRoute />} />
              <Route path="/social-media" element={<SocialMedia />} />
              <Route path="/branding" element={<Branding />} />
              <Route path="/carousels" element={<CarouselsPage />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <SectionSeparator className="mt-10 md:mt-16" />
      <Contact />

      <button
        type="button"
        onClick={() => setIsAboutOpen(true)}
        aria-label="Open About Me"
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-white text-obsidian py-5 px-3 rounded-l-2xl flex-col items-center gap-3 hover:pr-5 transition-all duration-300 shadow-lg cursor-pointer"
      >
        <User size={18} />
        <span className="[writing-mode:vertical-rl] font-bold uppercase tracking-widest text-xs">
          About Me
        </span>
      </button>

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
