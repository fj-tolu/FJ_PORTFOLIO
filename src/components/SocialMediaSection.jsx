import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedSocialProjects, getSocialProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { cn } from '@/src/lib/utils';

export const SocialMediaSection = () => {
  const socialProjects = getFeaturedSocialProjects();
  const totalSocialCount = getSocialProjects().length;

  return (
    <section id="social-media" className="py-14 md:py-20 px-4 sm:px-6 bg-transparent">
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
              Flyer &amp; Campaign Design
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
              SOCIAL MEDIA <span className="text-white/25">CAMPAIGNS</span>
            </h2>
          </div>

          <Link
            to="/social-media"
            className="group self-start sm:self-auto flex items-center gap-2.5 bg-white/10 sm:bg-white/5 hover:bg-white text-white hover:text-obsidian px-5 py-2.5 md:px-7 md:py-3.5 rounded-full transition-all duration-300 shrink-0 min-h-[44px]"
          >
            <span className="font-bold uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              View All ({totalSocialCount})
            </span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Mobile: 2 columns per row (4 links, 1 design per link) | Desktop: 2 blocks per row × 2 clickable designs each, zero borders */}
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:gap-x-10 md:gap-y-14">
          {socialProjects.map((project, index) => {
            const previewFlyers = (project.flyers || []).slice(0, 2);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: Math.min(index * 0.04, 0.12),
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="flex flex-col"
              >
                {/* Mobile: 1 design per link | Desktop: 2 designs side-by-side (borderless) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {previewFlyers.map((flyer, flyerIdx) => (
                    <Link
                      key={flyer.src}
                      to={`/social-media#${project.id}`}
                      aria-label={`View ${project.title} design ${flyerIdx + 1}`}
                      className={cn(
                        'group relative aspect-[4/5] overflow-hidden bg-ink rounded-lg md:rounded-md block',
                        flyerIdx === 1 && 'hidden md:block'
                      )}
                    >
                      <OptimizedImage
                        src={flyer.src}
                        thumbSrc={flyer.thumbSrc}
                        alt={`${project.title} design ${flyerIdx + 1}`}
                        sizes="(max-width: 768px) 46vw, 290px"
                        wrapperClassName="w-full h-full"
                        className="can-hover:lg:grayscale can-hover:lg:group-hover:grayscale-0 can-hover:lg:group-hover:scale-105 transition-all duration-300 ease-in-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent can-hover:lg:opacity-0 can-hover:lg:group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-2.5 sm:p-3.5">
                        <span className="text-white font-mono text-[9px] sm:text-xs tracking-[0.2em] uppercase">
                          View
                        </span>
                        <ArrowRight
                          size={12}
                          className="text-white group-hover:translate-x-0.5 transition-transform"
                        />
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to={`/social-media#${project.id}`}
                  className="group mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg md:text-xl font-display font-bold truncate group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-white/40 font-mono uppercase tracking-wider truncate">
                      {project.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono text-white/50 group-hover:text-white transition-colors shrink-0">
                    <span>{project.flyers.length} designs</span>
                    <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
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
