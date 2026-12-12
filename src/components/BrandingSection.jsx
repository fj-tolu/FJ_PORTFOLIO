import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { getFeaturedBrandingProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { Lightbox } from './Lightbox';

export const BrandingSection = () => {
  const brandingProjects = getFeaturedBrandingProjects();
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
    title: '',
  });

  if (brandingProjects.length === 0) return null;

  const openLightbox = (project, startIndex) => {
    const assets = project.flyers || [project.thumbnail];
    setLightboxState({
      items: assets.map((img, i) => ({
        src: img.src,
        alt: `${project.title} slide ${i + 1}`,
      })),
      index: startIndex,
      title: `${project.title} — Brand Guidelines`,
    });
  };

  return (
    <section id="branding-preview" className="py-16 md:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-16">
          <div>
            <span className="text-xs sm:text-sm font-mono text-white/40 uppercase tracking-widest mb-3 block">
              Visual Systems
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
              BRAND <br /> <span className="text-white/20">IDENTITY</span>
            </h2>
          </div>

          <Link
            to="/branding"
            className="group self-start sm:self-auto flex items-center gap-2.5 bg-white/10 sm:bg-white/5 hover:bg-white text-white hover:text-obsidian px-5 py-3 md:px-8 md:py-4 rounded-full transition-all duration-300 shrink-0 min-h-[44px]"
          >
            <span className="font-bold uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              View More
            </span>
            <ArrowRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-12">
          {brandingProjects.map((project) => {
            const highlights = project.previewAssets || (project.flyers || []).slice(1, 4);
            // Slide indices in flyers corresponding to cover (0) + highlights (7, 12, 23)
            const highlightSlideIndices = [7, 12, 23];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6 md:p-8"
              >
                {/* Left: Widescreen Visual Preview */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="group relative aspect-video overflow-hidden rounded-xl bg-ink shadow-2xl border border-white/10">
                    <OptimizedImage
                      src={project.thumbnail.src}
                      thumbSrc={project.thumbnail.thumbSrc}
                      alt={`${project.title} cover`}
                      sizes="(max-width: 1024px) 92vw, 680px"
                      wrapperClassName="w-full h-full"
                      className="group-hover:scale-[1.02] transition-transform duration-500"
                      onClick={() => openLightbox(project, 0)}
                    />
                    <span className="pointer-events-none absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/75 text-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={14} />
                    </span>
                  </div>

                  {highlights.length > 0 && (
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      {highlights.map((asset, idx) => (
                        <div
                          key={asset.src}
                          className="group relative aspect-video overflow-hidden rounded-lg bg-ink border border-white/10"
                        >
                          <OptimizedImage
                            src={asset.src}
                            thumbSrc={asset.thumbSrc}
                            alt={`${project.title} preview ${idx + 1}`}
                            sizes="(max-width: 1024px) 30vw, 220px"
                            wrapperClassName="w-full h-full"
                            className="group-hover:scale-105 transition-transform duration-500"
                            onClick={() =>
                              openLightbox(project, highlightSlideIndices[idx] ?? idx + 1)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: About the Project & Read More */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-mono uppercase tracking-widest text-white/80">
                        {project.year}
                      </span>
                      {(project.tags || []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight mb-1.5">
                      {project.title}
                    </h3>
                    {project.tagline && (
                      <p className="text-xs sm:text-sm font-mono text-white/45 mb-4">
                        {project.tagline}
                      </p>
                    )}

                    <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-6">
                      {project.aboutProject || project.description}
                    </p>

                    {/* Palette & Typography Specs */}
                    {(project.palette || project.typography) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-white/10">
                        {project.palette && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                              Brand Palette
                            </p>
                            <div className="flex items-center gap-2">
                              {project.palette.map((swatch) => (
                                <span
                                  key={swatch.hex}
                                  title={`${swatch.name} (${swatch.hex})`}
                                  className="w-6 h-6 rounded-full border border-white/20 shrink-0"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {project.typography && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                              Typography
                            </p>
                            <p className="text-xs sm:text-sm font-mono text-white/80">
                              {project.typography.primary} &amp; {project.typography.secondary}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to={`/project/${project.id}`}
                      className="inline-flex items-center gap-2 bg-white text-obsidian px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-white/90 transition-colors min-h-[44px]"
                    >
                      <span>Read More</span>
                      <ArrowUpRight size={16} />
                    </Link>
                    <Link
                      to="/branding"
                      className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 text-white/80 hover:text-white px-5 py-3 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors min-h-[44px]"
                    >
                      <span>All Branding</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onNavigate={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
        title={lightboxState.title}
      />
    </section>
  );
};
