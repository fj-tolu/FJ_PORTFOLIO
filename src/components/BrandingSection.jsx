import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { getFeaturedBrandingProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { Lightbox } from './Lightbox';
import { cn } from '@/src/lib/utils';

export const BrandingSection = () => {
  const brandingProjects = getFeaturedBrandingProjects();
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
    title: '',
  });

  if (brandingProjects.length === 0) return null;

  const [spotlightProject, ...otherProjects] = brandingProjects;

  const openLightbox = (project, startIndex) => {
    const assets = project.flyers || [project.thumbnail];
    setLightboxState({
      items: assets.map((img, i) => ({
        src: img.src,
        alt: `${project.title} visual ${i + 1}`,
      })),
      index: startIndex,
      title: project.title,
    });
  };

  const spotlightHighlights =
    spotlightProject.previewAssets || (spotlightProject.flyers || []).slice(1, 4);
  const highlightSlideIndices = [7, 12, 23];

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

        <div className="space-y-10 md:space-y-12">
          {/* Primary Spotlight Card (Nextaflow 25-page Brand Guidelines) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6 md:p-8"
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="group relative aspect-video overflow-hidden rounded-xl bg-ink shadow-2xl border border-white/10">
                <OptimizedImage
                  src={spotlightProject.thumbnail.src}
                  thumbSrc={spotlightProject.thumbnail.thumbSrc}
                  alt={`${spotlightProject.title} cover`}
                  sizes="(max-width: 1024px) 92vw, 680px"
                  wrapperClassName="w-full h-full"
                  className="group-hover:scale-[1.02] transition-transform duration-500"
                  onClick={() => openLightbox(spotlightProject, 0)}
                />
                <span className="pointer-events-none absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/75 text-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={14} />
                </span>
              </div>

              {spotlightHighlights.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {spotlightHighlights.map((asset, idx) => (
                    <div
                      key={asset.src}
                      className="group relative aspect-video overflow-hidden rounded-lg bg-ink border border-white/10"
                    >
                      <OptimizedImage
                        src={asset.src}
                        thumbSrc={asset.thumbSrc}
                        alt={`${spotlightProject.title} preview ${idx + 1}`}
                        sizes="(max-width: 1024px) 30vw, 220px"
                        wrapperClassName="w-full h-full"
                        className="group-hover:scale-105 transition-transform duration-500"
                        onClick={() =>
                          openLightbox(spotlightProject, highlightSlideIndices[idx] ?? idx + 1)
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-mono uppercase tracking-widest text-white/80">
                    {spotlightProject.year}
                  </span>
                  {(spotlightProject.tags || []).slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight mb-1.5">
                  {spotlightProject.title}
                </h3>
                {spotlightProject.tagline && (
                  <p className="text-xs sm:text-sm font-mono text-white/45 mb-4">
                    {spotlightProject.tagline}
                  </p>
                )}

                <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-6">
                  {spotlightProject.aboutProject || spotlightProject.description}
                </p>

                {(spotlightProject.palette || spotlightProject.typography) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-white/10">
                    {spotlightProject.palette && (
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                          Brand Palette
                        </p>
                        <div className="flex items-center gap-2">
                          {spotlightProject.palette.map((swatch) => (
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

                    {spotlightProject.typography && (
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                          Typography
                        </p>
                        <p className="text-xs sm:text-sm font-mono text-white/80">
                          {spotlightProject.typography.primary} &amp;{' '}
                          {spotlightProject.typography.secondary}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/project/${spotlightProject.id}`}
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

          {/* Additional Brand Kit Previews Grid */}
          {otherProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {otherProjects.map((project, index) => {
                const sheets = project.flyers || [project.thumbnail];
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: Math.min(index * 0.06, 0.2), duration: 0.4 }}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6 gap-5"
                  >
                    <div className="space-y-4">
                      {/* Sheet Preview(s) */}
                      <div
                        className={cn(
                          'grid gap-2.5',
                          sheets.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                        )}
                      >
                        {sheets.slice(0, 2).map((sheet, sheetIdx) => (
                          <div
                            key={sheet.src}
                            className="group relative aspect-[3/2] overflow-hidden rounded-lg bg-ink border border-white/10"
                          >
                            <OptimizedImage
                              src={sheet.src}
                              thumbSrc={sheet.thumbSrc}
                              alt={`${project.title} brand sheet ${sheetIdx + 1}`}
                              sizes={
                                sheets.length > 1
                                  ? '(max-width: 768px) 46vw, 290px'
                                  : '(max-width: 768px) 92vw, 580px'
                              }
                              wrapperClassName="w-full h-full"
                              className="group-hover:scale-[1.03] transition-transform duration-500"
                              onClick={() => openLightbox(project, sheetIdx)}
                            />
                            <span className="pointer-events-none absolute top-2 right-2 w-7 h-7 rounded-full bg-obsidian/70 text-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Maximize2 size={12} />
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono uppercase tracking-widest text-white/80">
                          {project.year}
                        </span>
                        {(project.tags || []).slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/55"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Title & About */}
                      <div>
                        <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight mb-1">
                          {project.title}
                        </h3>
                        {project.tagline && (
                          <p className="text-xs font-mono text-white/45 mb-2.5">
                            {project.tagline}
                          </p>
                        )}
                        <p className="text-xs sm:text-sm text-white/60 leading-relaxed line-clamp-3">
                          {project.aboutProject || project.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer: Swatches + Read More */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-1.5">
                        {(project.palette || []).map((swatch) => (
                          <span
                            key={swatch.hex}
                            title={`${swatch.name} (${swatch.hex})`}
                            className="w-5 h-5 rounded-full border border-white/20"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>

                      <Link
                        to={`/project/${project.id}`}
                        className="inline-flex items-center gap-1.5 bg-white text-obsidian px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors min-h-[38px]"
                      >
                        <span>Read More</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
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
