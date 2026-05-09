'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function FinalEnding() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative w-full min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0">
        {/* Radial glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
            style={{ background: 'radial-gradient(ellipse, #C8A96E 0%, #0057FF 40%, transparent 70%)' }} />
        </div>
        {/* Top/bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      {/* Particle dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full opacity-30"
            style={{
              background: i % 3 === 0 ? '#C8A96E' : i % 3 === 1 ? '#0057FF' : '#ffffff',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animation: `pulse-slow ${3 + Math.random() * 4}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-amber-500" />
          <span className="label-tag text-amber-400">The Future of Hydration</span>
          <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-amber-500" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="text-hero text-gradient mb-8 leading-none"
        >
          THIS IS<br />ONLY THE<br />BEGINNING
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/40 text-lg font-light tracking-wide max-w-xl mx-auto mb-12 leading-relaxed"
        >
          GO24 is more than a hydration brand. It is a statement. An ethos. A pledge to never settle — in the bottle you carry, or the life you lead.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a href="/collection" className="btn-primary text-base">
            Shop GO24
          </a>
          <a href="/technology" className="btn-secondary text-base">
            Explore Technology
          </a>
        </motion.div>

        {/* Brand watermark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-32 text-center"
        >
          <span className="text-[6rem] md:text-[10rem] font-black tracking-tighter select-none pointer-events-none opacity-[0.03] text-white leading-none">
            GO24
          </span>
        </motion.div>
      </div>
    </section>
  );
}