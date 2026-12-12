import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedSocialProjects } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';

export const SocialMediaSection = () => {
  const socialProjects = getFeaturedSocialProjects();

  return (
    <section id="social-media" className="py-16 md:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-16">
          <div>
            <span className="text-xs sm:text-sm font-mono text-white/40 uppercase tracking-widest mb-3 block">
              Flyer Design
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
              SOCIAL MEDIA <br /> <span className="text-white/20">CAMPAIGNS</span>
            </h2>
          </div>

          <Link
            to="/social-media"
            className="group self-start sm:self-auto flex items-center gap-2.5 bg-white/10 sm:bg-white/5 hover:bg-white text-white hover:text-obsidian px-5 py-3 md:px-8 md:py-4 rounded-full transition-all duration-300 shrink-0 min-h-[44px]"
          >
            <span className="font-bold uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              View All
            </span>
            <ArrowRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-14">
          {socialProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: Math.min(index * 0.05, 0.25),
                duration: 0.45,
                ease: [0.215, 0.61, 0.355, 1],
              }}
            >
              <Link to={`/social-media#${project.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-500 can-hover:lg:group-hover:shadow-[0_24px_50px_rgba(255,255,255,0.08)] can-hover:lg:group-hover:-translate-y-1.5 rounded-lg sm:rounded-none">
                  <OptimizedImage
                    src={project.thumbnail.src}
                    thumbSrc={project.thumbnail.thumbSrc}
                    alt={project.title}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
                    wrapperClassName="w-full h-full"
                    className="can-hover:lg:grayscale can-hover:lg:group-hover:grayscale-0 can-hover:lg:group-hover:scale-105 transition-all duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent can-hover:lg:opacity-0 can-hover:lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 sm:p-7">
                    <div className="flex items-center gap-2.5">
                      <span className="text-white font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase">
                        View Designs
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-white group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-display font-bold mb-0.5 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/40 font-mono uppercase tracking-wider">
                      {project.company}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-white/30 shrink-0">
                    {project.flyers.length} {project.flyers.length === 1 ? 'design' : 'designs'}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
