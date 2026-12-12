import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';

export const Works = () => {
  return (
    <section id="works" className="py-16 md:py-24 px-4 sm:px-6 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tighter">
            SELECTED <br /> <span className="text-white/20">WORKS</span>
          </h2>
          <span className="text-xs sm:text-sm font-mono text-white/40 mb-2">
            001 — {String(PROJECTS.length).padStart(3, '0')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
          {PROJECTS.map((project, index) => (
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
              <Link to={`/project/${project.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink shadow-2xl rounded-lg sm:rounded-none">
                  <OptimizedImage
                    src={project.thumbnail.src}
                    thumbSrc={project.thumbnail.thumbSrc}
                    alt={project.title}
                    wrapperClassName="w-full h-full"
                    className="group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 sm:p-8">
                    <span className="text-white font-mono text-xs tracking-[0.2em] uppercase">
                      View Project
                    </span>
                  </div>
                </div>
                <div className="mt-4 sm:mt-6">
                  <h3 className="text-lg sm:text-xl font-display font-bold mb-1 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/40 font-mono uppercase tracking-wider">
                    {project.company} — {project.category === 'branding' ? 'Brand Identity' : 'Social Media'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
