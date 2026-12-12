import React from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Github, ArrowUpRight, Youtube, MessageCircle, Linkedin } from 'lucide-react';
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from '@/src/constants';

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const SOCIAL_LINKS = [
  { icon: Mail, label: 'Email', href: `mailto:${CONTACT_EMAIL}` },
  { icon: Linkedin, label: 'LinkedIn', href: LINKEDIN_URL },
  { icon: Instagram, label: 'Instagram', href: INSTAGRAM_URL },
  { icon: XIcon, label: 'X (Twitter)', href: 'https://x.com/favour30312' },
  { icon: MessageCircle, label: 'WhatsApp', href: WHATSAPP_URL },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UChNMvtp9uyGMIWPRIODC_MA/',
  },
  { icon: Github, label: 'GitHub', href: 'https://github.com/fj-tolu' },
];

export const Contact = () => {
  return (
    <footer id="contact" className="py-16 md:py-24 px-4 sm:px-6 bg-transparent border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6 md:mb-8">
              LET&apos;S WORK <br /> <span className="text-white/20">TOGETHER.</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/45 max-w-md mb-8 md:mb-12 leading-relaxed">
              Need a brand identity system, steady social media content, or a flyer that gets noticed?
              Currently open to remote projects and commissions.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 sm:gap-4 text-lg sm:text-2xl md:text-3xl font-display font-bold hover:text-white/70 transition-colors group break-all sm:break-normal"
            >
              <span>{CONTACT_EMAIL}</span>
              <ArrowUpRight
                size={24}
                className="shrink-0 sm:w-7 sm:h-7 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="flex flex-col lg:items-end gap-8 md:gap-12"
          >
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.08, rotate: 4 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-obsidian transition-all duration-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>

            <div className="text-xs sm:text-sm font-mono text-white/25 uppercase tracking-[0.18em] text-left lg:text-right">
              © 2026 Favour Jacobs Design Studio · Ilorin, Nigeria <br />
              All Rights Reserved
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
