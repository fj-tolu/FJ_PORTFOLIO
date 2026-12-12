import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Paintbrush,
  Code,
  Palette,
  Cpu,
  Layers,
  Monitor,
  Terminal,
  Box,
  Zap,
  Framer,
  Layout,
  Command,
} from 'lucide-react';

export const backgroundIcons = [
  { Icon: Paintbrush, color: 'rgba(56, 189, 248, 0.2)' },
  { Icon: Code, color: 'rgba(168, 85, 247, 0.2)' },
  { Icon: Cpu, color: 'rgba(244, 63, 94, 0.2)' },
  { Icon: Palette, color: 'rgba(234, 179, 8, 0.2)' },
  { Icon: Layers, color: 'rgba(34, 197, 94, 0.2)' },
  { Icon: Monitor, color: 'rgba(99, 102, 241, 0.2)' },
  { Icon: Terminal, color: 'rgba(249, 115, 22, 0.2)' },
  { Icon: Box, color: 'rgba(20, 184, 166, 0.2)' },
  { Icon: Zap, color: 'rgba(236, 72, 153, 0.2)' },
  { Icon: Framer, color: 'rgba(255, 255, 255, 0.1)' },
  { Icon: Layout, color: 'rgba(56, 189, 248, 0.2)' },
  { Icon: Command, color: 'rgba(168, 85, 247, 0.2)' },
];

export const GraphicElement = ({ index, size = 300, showColor = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const iconIdx = Math.floor(index) % backgroundIcons.length;
  const iconData = backgroundIcons[iconIdx];
  const CurrentIcon = iconData.Icon;
  const color = showColor ? iconData.color : 'rgba(255,255,255,0.12)';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={iconIdx}
        initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0, rotate: -18 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1, rotate: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.85, opacity: 0, rotate: 18 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex items-center justify-center will-change-transform"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  borderRadius: iconIdx % 2 === 0 ? '0%' : '50%',
                  rotate: index * 90,
                }
          }
          transition={{ duration: 0.6 }}
          className="absolute w-[320px] h-[320px] md:w-[560px] md:h-[560px] border border-white/[0.04]"
        />

        <div className="hidden md:block absolute w-[880px] h-[880px] border border-white/[0.03] rounded-full -translate-x-1/3" />
        <div className="hidden md:block absolute w-[880px] h-[880px] border border-white/[0.03] rounded-full translate-x-1/3" />
        <div className="absolute w-[200px] h-[200px] md:w-[300px] md:h-[300px] border border-white/[0.05] rotate-45" />

        <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
          <div className="absolute left-[-180px] text-white/[0.04] text-[180px] font-light">&lt;</div>
          <div className="absolute right-[-180px] text-white/[0.04] text-[180px] font-light">&gt;</div>
        </div>

        <CurrentIcon
          size={size}
          strokeWidth={0.25}
          style={{ color }}
          className="relative z-10 transition-colors duration-500"
        />

        <div
          className="absolute inset-0 rounded-full opacity-60 pointer-events-none"
          style={{
            background: showColor
              ? `radial-gradient(circle, ${iconData.color.replace('0.2', '0.12')} 0%, transparent 65%)`
              : 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%)',
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export const BackgroundGraphics = () => {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgroundIcons.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20 bg-obsidian">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center opacity-70 md:opacity-100">
        <GraphicElement index={index} size={240} />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_82%)]" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] md:bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
  );
};
