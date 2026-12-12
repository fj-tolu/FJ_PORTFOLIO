import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Layers } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { getProjectById } from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { Lightbox } from './Lightbox';
import { SeoHead } from './SeoHead';

export const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = getProjectById(id);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIndex(null);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 pt-28">
        <div className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-display font-bold">Project Not Found</h1>
          <p className="text-white/50 text-sm">
            The project link you opened does not exist or may have moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-full bg-white text-obsidian text-xs font-bold uppercase tracking-widest"
            >
              Back to Home
            </Link>
            <Link
              to="/social-media"
              className="px-5 py-2.5 rounded-full border border-white/15 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10"
            >
              View Social Media
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const gallery = [
    ...(project.flyers || []),
    ...(project.carousel || []),
  ];

  const lightboxItems = gallery.map((item, i) => ({
    src: item.src,
    alt: `${project.title} design ${i + 1}`,
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-transparent pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6"
    >
      <SeoHead
        title={`${project.title} — ${project.category === 'branding' ? 'Brand Identity' : 'Campaign'}`}
        description={project.aboutProject || project.description}
        path={`/project/${project.id}`}
        image={project.thumbnail.src}
      />
      <div className="max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/social-media'))}
          className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8 sm:mb-12 group min-h-[44px]"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-mono uppercase tracking-wider">Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 sm:mb-20">
          <div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tighter mb-6">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2.5">
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] font-mono uppercase tracking-widest">
                Graphic Design
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] font-mono uppercase tracking-widest">
                {project.category === 'branding' ? 'Brand Identity' : 'Social Media'}
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] font-mono uppercase tracking-widest">
                {project.year || '2025'}
              </span>
              {(project.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] font-mono uppercase tracking-widest text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base sm:text-xl text-white/60 leading-relaxed mb-6">
              {project.aboutProject || project.description}
            </p>
            {(project.palette || project.typography) && (
              <div className="flex flex-wrap items-center gap-6 mb-6">
                {project.palette && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
                      Palette:
                    </span>
                    {project.palette.map((swatch) => (
                      <span
                        key={swatch.hex}
                        title={`${swatch.name} (${swatch.hex})`}
                        className="w-5 h-5 rounded-full border border-white/25"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                )}
                {project.typography && (
                  <span className="text-xs font-mono text-white/50">
                    Type: {project.typography.primary} &amp; {project.typography.secondary}
                  </span>
                )}
              </div>
            )}
            <div className="h-px w-full bg-white/10 mb-5" />
            <div className="flex flex-wrap justify-between items-center gap-4">
              <span className="text-xs sm:text-sm font-mono text-white/40">
                Client: {project.company}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/50">
                <Layers size={14} />
                {gallery.length} {gallery.length === 1 ? 'Asset' : 'Assets'}
              </span>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {gallery.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: Math.min(i * 0.04, 0.2), duration: 0.35 }}
              className={cn(
                'overflow-hidden bg-ink rounded-lg sm:rounded-none shadow-xl',
                project.aspect === 'video'
                  ? i === 0
                    ? 'sm:col-span-2 aspect-video border border-white/10'
                    : 'aspect-video border border-white/10'
                  : project.aspect === 'sheet'
                  ? 'sm:col-span-2 aspect-[3/2] border border-white/10'
                  : i % 3 === 0
                  ? 'sm:col-span-2 aspect-[4/3] sm:aspect-video'
                  : 'aspect-square'
              )}
            >
              <OptimizedImage
                src={img.src}
                thumbSrc={img.thumbSrc}
                alt={`${project.title} gallery ${i + 1}`}
                priority={i < 2}
                sizes={i % 3 === 0 ? '(max-width: 640px) 95vw, 1200px' : '(max-width: 640px) 95vw, 600px'}
                wrapperClassName="w-full h-full"
                className="hover:scale-[1.03] transition-transform duration-500"
                onClick={() => setLightboxIndex(i)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        title={project.title}
      />
    </motion.div>
  );
};
