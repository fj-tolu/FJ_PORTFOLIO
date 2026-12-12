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
          transition={{ duration: 0.45 }}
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

        {/* Desktop: 4 links × 2 clickable designs | Mobile: 3 links × 1 single clickable design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {socialProjects.map((project, index) => {
            const previewFlyers = (project.flyers || []).slice(0, 2);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: Math.min(index * 0.07, 0.24),
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={cn(
                  'rounded-2xl border border-white/10 hover:border-white/25 bg-white/[0.02] p-4 sm:p-5 flex-col transition-colors duration-300',
                  index >= 3 ? 'hidden md:flex' : 'flex'
                )}
              >
                {/* Desktop: 2 designs side-by-side | Mobile: 1 single design */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {previewFlyers.map((flyer, flyerIdx) => (
                    <Link
                      key={flyer.src}
                      to={`/social-media#${project.id}`}
                      aria-label={`View ${project.title} design ${flyerIdx + 1}`}
                      className={cn(
                        'group relative aspect-[4/5] overflow-hidden bg-ink rounded-xl border border-white/10 block',
                        flyerIdx === 1 && 'hidden md:block'
                      )}
                    >
                      <OptimizedImage
                        src={flyer.src}
                        thumbSrc={flyer.thumbSrc}
                        alt={`${project.title} design ${flyerIdx + 1}`}
                        sizes="(max-width: 768px) 92vw, 290px"
                        wrapperClassName="w-full h-full"
                        className="can-hover:lg:grayscale can-hover:lg:group-hover:grayscale-0 can-hover:lg:group-hover:scale-105 transition-all duration-700 ease-in-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent can-hover:lg:opacity-0 can-hover:lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                        <span className="text-white font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase">
                          View Designs
                        </span>
                        <ArrowRight
                          size={13}
                          className="text-white group-hover:translate-x-0.5 transition-transform"
                        />
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to={`/social-media#${project.id}`}
                  className="group mt-4 flex items-baseline justify-between gap-4 pt-1"
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-display font-bold mb-0.5 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-white/40 font-mono uppercase tracking-wider">
                      {project.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/55 group-hover:text-white transition-colors shrink-0">
                    <span>{project.flyers.length} designs</span>
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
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
