import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getFeaturedBrandingProjects, getBrandingProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { cn } from '@/src/lib/utils';

export const BrandingSection = () => {
  const featured = getFeaturedBrandingProjects();
  const totalBrandingCount = getBrandingProjects().length;

  if (featured.length === 0) return null;

  return (
    <section id="branding-preview" className="py-14 md:py-20 px-4 sm:px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 md:mb-12"
        >
          <div>
            <span className="text-xs sm:text-sm font-mono text-white/40 uppercase tracking-widest mb-2.5 block">
              Visual Systems
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
              BRAND <span className="text-white/25">IDENTITY</span>
            </h2>
          </div>

          <Link
            to="/branding"
            className="group self-start sm:self-auto flex items-center gap-2.5 bg-white/10 sm:bg-white/5 hover:bg-white text-white hover:text-obsidian px-5 py-2.5 md:px-7 md:py-3.5 rounded-full transition-all duration-300 shrink-0 min-h-[44px]"
          >
            <span className="font-bold uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              View All ({totalBrandingCount})
            </span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Mobile: 2 columns per row (Nextaflow wide on top + 2 side-by-side below, 1 design each) | Desktop: 3 cols × 2 designs each */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-7">
          {featured.map((project, index) => {
            const pair =
              project.id === 'nextaflow-branding'
                ? [project.flyers[0], project.flyers[7]]
                : (project.flyers || [project.thumbnail]).slice(0, 2);
            const aspectClass =
              project.aspect === 'video' ? 'aspect-video' : 'aspect-[3/2]';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.04, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className={cn(
                  'group flex flex-col justify-between gap-3',
                  index === 0 && 'col-span-2 md:col-span-1'
                )}
              >
                {/* Borderless Images: 1 design on mobile, 2 designs on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {pair.map((asset, assetIdx) => (
                    <Link
                      key={asset.src}
                      to={`/project/${project.id}`}
                      aria-label={`Open ${project.title} preview ${assetIdx + 1}`}
                      className={cn(
                        'relative overflow-hidden rounded-lg bg-ink block',
                        aspectClass,
                        assetIdx === 1 && 'hidden md:block'
                      )}
                    >
                      <OptimizedImage
                        src={asset.src}
                        thumbSrc={asset.thumbSrc}
                        alt={`${project.title} design ${assetIdx + 1}`}
                        sizes="(max-width: 768px) 46vw, 210px"
                        wrapperClassName="w-full h-full"
                        className="group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    </Link>
                  ))}
                </div>

                {/* Border only around the text + Read More button */}
                <div className="rounded-xl border border-white/10 group-hover:border-white/25 bg-white/[0.02] p-3 sm:p-4 flex flex-col justify-between gap-3 flex-1 transition-colors duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-sm sm:text-lg font-display font-bold tracking-tight truncate">
                        {project.title}
                      </h3>
                      <span className="text-[10px] font-mono text-white/40 uppercase shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-white/55 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
                    <div className="flex items-center gap-1">
                      {(project.palette || []).slice(0, 4).map((swatch) => (
                        <span
                          key={swatch.hex}
                          title={`${swatch.name} (${swatch.hex})`}
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>

                    <Link
                      to={`/project/${project.id}`}
                      className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/80 hover:text-white transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
