import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { getCarouselProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { cn } from '@/src/lib/utils';

export const CarouselsSection = () => {
  const carouselProjects = getCarouselProjects();
  const seriesList = carouselProjects.flatMap((project) =>
    (project.carouselSets || []).map((set) => ({
      id: `${project.id}-${set.title}`,
      projectId: project.id,
      projectTitle: project.title,
      title: set.title,
      slides: set.slides,
    }))
  );

  if (seriesList.length === 0) return null;

  return (
    <section id="carousels-preview" className="py-14 md:py-20 px-4 sm:px-6 bg-transparent">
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
              Multi-Slide Storytelling
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
              CAROUSELS <span className="text-white/25">COLLECTION</span>
            </h2>
          </div>

          <Link
            to="/carousels"
            className="group self-start sm:self-auto flex items-center gap-2.5 bg-white/10 sm:bg-white/5 hover:bg-white text-white hover:text-obsidian px-5 py-2.5 md:px-7 md:py-3.5 rounded-full transition-all duration-300 shrink-0 min-h-[44px]"
          >
            <span className="font-bold uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              View All ({seriesList.length})
            </span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Mobile: 2 columns (first spans 2 cols, next 2 side-by-side; 1 slide each) | Desktop: 3 cols × 2 consecutive slides each */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-7">
          {seriesList.slice(0, 3).map((series, index) => {
            const pair = series.slides.slice(0, 2);

            return (
              <motion.article
                key={series.id}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {pair.map((slide, slideIdx) => (
                    <Link
                      key={slide.src}
                      to={`/carousels#${series.projectId}`}
                      aria-label={`View ${series.title} slide ${slideIdx + 1}`}
                      className={cn(
                        'relative aspect-square overflow-hidden rounded-lg bg-ink block',
                        slideIdx === 1 && 'hidden md:block'
                      )}
                    >
                      <OptimizedImage
                        src={slide.src}
                        thumbSrc={slide.thumbSrc}
                        alt={`${series.title} slide ${slideIdx + 1}`}
                        sizes="(max-width: 768px) 46vw, 210px"
                        wrapperClassName="w-full h-full"
                        className="group-hover:scale-[1.04] transition-transform duration-300"
                      />
                      <span className="pointer-events-none absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-obsidian/70 text-[10px] font-mono text-white/85">
                        {String(slideIdx + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  ))}
                </div>

                <Link
                  to={`/carousels#${series.projectId}`}
                  className="flex items-baseline justify-between gap-3 pt-1"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-display font-bold truncate group-hover:text-white transition-colors">
                      {series.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-white/40 font-mono uppercase tracking-wider truncate">
                      {series.projectTitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono text-white/50 group-hover:text-white transition-colors shrink-0">
                    <Layers size={11} />
                    <span>{series.slides.length}</span>
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
