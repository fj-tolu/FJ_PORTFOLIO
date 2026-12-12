import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SectionSeparator } from '../components/SectionSeparator';
import { OptimizedImage } from '../components/OptimizedImage';
import { Lightbox } from '../components/Lightbox';
import { SeoHead } from '../components/SeoHead';
import {
  getSocialProjects,
  getBrandingProjects,
  getCarouselProjects,
} from '@/src/constants';
import { cn } from '@/src/lib/utils';

const ProjectGrid = ({ projects, title, subtitle, description, mode = 'all' }) => {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
    title: '',
  });

  // Reset filter when switching category pages
  useEffect(() => {
    setActiveFilter('all');
  }, [location.pathname]);

  // Smoothly scroll to a targeted project hash on initial direct load OR in-page hash navigation
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      // Ensure the project isn't filtered out when navigating via hash
      if (projects.some((p) => p.id === targetId)) {
        setActiveFilter('all');
      }
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, projects]);

  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.id === activeFilter);

  const openLightbox = (assets, index, projectTitle) => {
    setLightboxState({
      items: assets.map((img, idx) => ({
        src: img.src,
        alt: `${projectTitle} — ${idx + 1}`,
      })),
      index,
      title: projectTitle,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-transparent pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6 md:gap-8">
          <div>
            <span className="text-xs sm:text-sm font-mono text-white/40 uppercase tracking-widest mb-3 block">
              {subtitle}
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.88]">
              {title.split(' ')[0]} <br />
              <span className="text-white/15">{title.split(' ').slice(1).join(' ')}</span>
            </h1>
          </div>
          <p className="max-w-md text-white/50 text-sm sm:text-base md:text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Project Filter Chips (when > 1 project) */}
        {projects.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 md:mb-12 border-b border-white/10">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={cn(
                'px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors shrink-0 min-h-[38px]',
                activeFilter === 'all'
                  ? 'bg-white text-obsidian font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
              )}
            >
              All ({projects.length})
            </button>
            {projects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveFilter(p.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors shrink-0 min-h-[38px]',
                  activeFilter === p.id
                    ? 'bg-white text-obsidian font-bold'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                )}
              >
                {p.title}
              </button>
            ))}
          </div>
        )}

        {/* Projects List */}
        <div className="space-y-16 md:space-y-24">
          {visibleProjects.map((project, index) => (
            <React.Fragment key={project.id}>
              {index > 0 && <SectionSeparator className="opacity-30" />}
              <motion.section
                id={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="pt-4 md:pt-8 scroll-mt-24"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1.5">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/40 font-mono uppercase tracking-widest mb-3">
                      {project.company}
                    </p>
                    <p className="max-w-2xl text-sm sm:text-base text-white/60 leading-relaxed">
                      {project.aboutProject || project.description}
                    </p>

                    {(project.tags || project.palette || project.typography) && (
                      <div className="flex flex-wrap items-center gap-3 mt-4">
                        {(project.tags || []).map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/55"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.palette && (
                          <div className="flex items-center gap-1.5 pl-1">
                            {project.palette.map((swatch) => (
                              <span
                                key={swatch.hex}
                                title={`${swatch.name} (${swatch.hex})`}
                                className="w-4 h-4 rounded-full border border-white/25"
                                style={{ backgroundColor: swatch.hex }}
                              />
                            ))}
                          </div>
                        )}
                        {project.typography && (
                          <span className="text-[11px] font-mono text-white/45">
                            {project.typography.primary} + {project.typography.secondary}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <Link
                    to={`/project/${project.id}`}
                    className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/50 hover:text-white border border-white/10 hover:border-white/30 px-4 py-2 rounded-full transition-colors shrink-0"
                  >
                    <span>Project Link</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                {/* Flyers / Brand Slides Grid (shown on Social Media & Branding pages) */}
                {mode !== 'carousels' && project.flyers && project.flyers.length > 0 && (
                  <div className="mb-12">
                    <h3 className="text-xs sm:text-sm font-mono text-white/35 uppercase tracking-[0.25em] mb-4 sm:mb-6">
                      {mode === 'branding' ? 'Brand Guidelines & Identity Slides' : 'Social Media Flyers'}
                    </h3>
                    <div
                      className={cn(
                        'grid gap-3 sm:gap-6 md:gap-8',
                        project.aspect === 'video'
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : project.aspect === 'sheet'
                          ? project.flyers.length === 1
                            ? 'grid-cols-1'
                            : 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3'
                      )}
                    >
                      {project.flyers.map((img, i) => (
                        <div
                          key={img.src}
                          className={cn(
                            'group relative overflow-hidden bg-ink shadow-xl rounded-md sm:rounded-none',
                            project.aspect === 'video'
                              ? 'aspect-video border border-white/10'
                              : project.aspect === 'sheet'
                              ? 'aspect-[3/2] border border-white/10'
                              : 'aspect-[4/5]'
                          )}
                        >
                          <OptimizedImage
                            src={img.src}
                            thumbSrc={img.thumbSrc}
                            alt={`${project.title} visual ${i + 1}`}
                            priority={index === 0 && i < 2}
                            sizes={
                              project.aspect === 'video'
                                ? '(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 400px'
                                : project.aspect === 'sheet'
                                ? '(max-width: 768px) 94vw, 640px'
                                : '(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 400px'
                            }
                            wrapperClassName="w-full h-full"
                            className="group-hover:scale-[1.03] transition-transform duration-500"
                            onClick={() => openLightbox(project.flyers, i, project.title)}
                          />
                          <span className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-obsidian/65 text-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 size={13} />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Carousel Sets (shown on Carousels page & when project has carousels on Social Media) */}
                {project.carouselSets && project.carouselSets.length > 0 && (
                  <div className="space-y-10">
                    {project.carouselSets.map((set) => (
                      <div key={set.title}>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <h3 className="text-xs sm:text-sm font-mono text-white/35 uppercase tracking-[0.25em]">
                            {set.title} ({set.slides.length} slides)
                          </h3>
                          <span className="text-[11px] font-mono text-white/30 sm:hidden">
                            Swipe &rarr;
                          </span>
                        </div>

                        {/* Horizontal swipeable strip on mobile, responsive grid on tablet/desktop */}
                        <div className="flex sm:grid sm:grid-cols-3 md:grid-cols-5 gap-2.5 md:gap-3 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 sm:pb-0">
                          {set.slides.map((img, i) => (
                            <div
                              key={img.src}
                              className="group relative w-[62vw] max-w-[240px] sm:w-auto sm:max-w-none flex-none snap-start overflow-hidden bg-ink shadow-xl rounded-md sm:rounded-none aspect-square"
                            >
                              <OptimizedImage
                                src={img.src}
                                thumbSrc={img.thumbSrc}
                                alt={`${project.title} ${set.title} slide ${i + 1}`}
                                priority={index === 0 && mode === 'carousels' && i < 3}
                                sizes="(max-width: 640px) 62vw, (max-width: 1024px) 30vw, 240px"
                                wrapperClassName="w-full h-full"
                                className="group-hover:scale-[1.04] transition-transform duration-500"
                                onClick={() =>
                                  openLightbox(set.slides, i, `${project.title} — ${set.title}`)
                                }
                              />
                              <span className="pointer-events-none absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-obsidian/70 text-[10px] font-mono text-white/80">
                                {String(i + 1).padStart(2, '0')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.section>
            </React.Fragment>
          ))}
        </div>
      </div>

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onNavigate={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
        title={lightboxState.title}
      />
    </motion.div>
  );
};

export const SocialMedia = () => (
  <>
    <SeoHead
      title="Social Media Campaigns"
      description="Explore Favour Jacobs' social media campaign flyers and digital designs for Agrogrid, NESSA Unilorin, Church Outreach, Brand Sales, School, and ITSA."
      path="/social-media"
    />
    <ProjectGrid
      projects={getSocialProjects()}
      title="SOCIAL MEDIA"
      subtitle="Content Strategy"
      description="A curated selection of social media campaigns and promotional flyers built for visual clarity and brand engagement."
      mode="all"
    />
  </>
);

export const Branding = () => (
  <>
    <SeoHead
      title="Brand Identity"
      description="Brand guidelines, logo systems, color palettes, typography, and packaging by Favour Jacobs — including Nextaflow, Mediqueue, Zyn Direction, Northbridge Capitals, and Build e."
      path="/branding"
    />
    <ProjectGrid
      projects={getBrandingProjects()}
      title="BRAND IDENTITY"
      subtitle="Visual Systems"
      description="Clean visual identity systems, dark-mode aesthetics, and brand explorations designed for lasting recognition."
      mode="branding"
    />
  </>
);

export const CarouselsPage = () => (
  <>
    <SeoHead
      title="Carousels Collection"
      description="Swipeable multi-slide Instagram and social media carousel campaigns designed by Favour Jacobs."
      path="/carousels"
    />
    <ProjectGrid
      projects={getCarouselProjects()}
      title="CAROUSELS COLLECTION"
      subtitle="Multi-slide Content"
      description="Sequential multi-slide storytelling designed for seamless swiping and educational social media engagement."
      mode="carousels"
    />
  </>
);
