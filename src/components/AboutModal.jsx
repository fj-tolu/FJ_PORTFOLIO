import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Download, ArrowUpRight, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import {
  ABOUT_IMAGE,
  ABOUT_PROFILE,
  CV_URL,
  CONTACT_EMAIL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from '@/src/constants';
import { OptimizedImage } from './OptimizedImage';
import { cn } from '@/src/lib/utils';

const TABS = [
  { id: 'services', label: 'What I Do' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills & Bio' },
];

export const AboutModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('services');

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-obsidian/94 backdrop-blur-xl flex items-start lg:items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About modal"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white bg-obsidian/85 backdrop-blur-md border border-white/15 rounded-full w-11 h-11 flex items-center justify-center transition-colors z-[110]"
          >
            <X size={20} />
          </button>

          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full pt-12 pb-6 lg:py-0"
          >
            <div className="rounded-3xl border border-white/12 bg-white/[0.025] p-5 sm:p-8 md:p-10 shadow-2xl">
              {/* Top Profile Bento Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-8 border-b border-white/10">
                <div className="lg:col-span-4 flex items-center gap-5 lg:block">
                  <div className="relative w-24 h-28 sm:w-32 sm:h-36 lg:w-full lg:h-auto lg:aspect-[4/4.3] rounded-2xl overflow-hidden border border-white/20 bg-ink shrink-0">
                    <OptimizedImage
                      src={ABOUT_IMAGE}
                      alt={ABOUT_PROFILE.fullName}
                      priority
                      wrapperClassName="w-full h-full"
                      className="grayscale contrast-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Mobile Compact Name */}
                  <div className="lg:hidden min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.25em] text-white/45 mb-1">
                      <MapPin size={11} />
                      {ABOUT_PROFILE.location}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight leading-none mb-1">
                      {ABOUT_PROFILE.displayName}
                    </h2>
                    <p className="text-xs font-mono text-white/50 truncate">
                      {ABOUT_PROFILE.fullName}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <div className="hidden lg:flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[11px] font-mono uppercase tracking-widest text-white/75">
                      <MapPin size={12} />
                      {ABOUT_PROFILE.location} · {ABOUT_PROFILE.availability}
                    </span>
                    <span className="text-xs font-mono text-white/40">
                      {ABOUT_PROFILE.fullName}
                    </span>
                  </div>

                  <h2 className="hidden lg:block text-5xl xl:text-6xl font-display font-extrabold tracking-tighter leading-none">
                    HELLO, I&apos;M <span className="bg-white text-obsidian px-3 py-0.5">FAVOUR.</span>
                  </h2>

                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {ABOUT_PROFILE.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                    {ABOUT_PROFILE.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 sm:px-4 sm:py-3"
                      >
                        <p className="text-base sm:text-xl font-display font-bold text-white leading-tight">
                          {stat.value}
                        </p>
                        <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/45 mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Direct Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={CV_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-obsidian px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
                    >
                      <Download size={14} />
                      <span>Download CV</span>
                    </a>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/15 hover:border-white/40 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider text-white/80 hover:text-white transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/15 hover:border-white/40 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider text-white/80 hover:text-white transition-colors"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-1.5 border border-white/15 hover:border-white/40 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider text-white/80 hover:text-white transition-colors"
                    >
                      <span>Email</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Interactive Dossier Tabs */}
              <div className="pt-6">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-5">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer',
                        activeTab === tab.id
                          ? 'bg-white text-obsidian font-bold'
                          : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'services' && (
                    <motion.div
                      key="services"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
                    >
                      {ABOUT_PROFILE.services.map((service) => (
                        <div
                          key={service.num}
                          className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 hover:border-white/25 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 mb-2.5">
                            <span className="px-2 py-0.5 rounded bg-white text-obsidian text-[10px] font-mono font-bold">
                              {service.num}
                            </span>
                            <h3 className="text-sm sm:text-base font-display font-bold">
                              {service.title}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                            {service.detail}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'experience' && (
                    <motion.div
                      key="experience"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      {ABOUT_PROFILE.experience.map((exp) => (
                        <div
                          key={exp.role}
                          className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2 text-white">
                              <Briefcase size={15} className="text-white/50 shrink-0" />
                              <h3 className="text-base font-display font-bold">{exp.role}</h3>
                            </div>
                            <span className="text-[11px] font-mono text-white/45 shrink-0">
                              {exp.period}
                            </span>
                          </div>
                          <ul className="space-y-2 text-xs sm:text-sm text-white/65 leading-relaxed">
                            {exp.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="w-1 h-1 rounded-full bg-white/40 mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'skills' && (
                    <motion.div
                      key="skills"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    >
                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50">
                          <Sparkles size={14} />
                          <span>Design Skills</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {ABOUT_PROFILE.designSkills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-medium text-white/85"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50">
                          <Sparkles size={14} />
                          <span>Additional Skills</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {ABOUT_PROFILE.additionalSkills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-full border border-white/12 text-xs text-white/75"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 mb-1.5">
                            <GraduationCap size={14} />
                            <span>Education</span>
                          </div>
                          <p className="text-sm font-bold text-white">
                            {ABOUT_PROFILE.education.degree}
                          </p>
                          <p className="text-xs text-white/60">
                            {ABOUT_PROFILE.education.institution}
                          </p>
                          <p className="text-[11px] font-mono text-white/40 mt-0.5">
                            {ABOUT_PROFILE.education.expected}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                          <div>
                            <span className="font-mono text-white/40 uppercase mr-2">Languages:</span>
                            <span className="text-white/80">
                              {ABOUT_PROFILE.languages.join(', ')}
                            </span>
                          </div>
                          <div>
                            <span className="font-mono text-white/40 uppercase mr-2">Interests:</span>
                            <span className="text-white/80">
                              {ABOUT_PROFILE.interests.join(' · ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
