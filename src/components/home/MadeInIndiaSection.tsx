'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '2019', label: 'Founded in India', color: '#C8A96E' },
  { value: '1M+', label: 'Bottles Crafted', color: '#00A3FF' },
  { value: '28+', label: 'States Reached', color: '#C8A96E' },
  { value: '100%', label: 'Pexpo-Certified', color: '#00F5A0' },
];

export default function MadeInIndiaSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative w-full py-40 bg-black overflow-hidden">
      {/* Gold atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-5"
          style={{ background: 'radial-gradient(ellipse, #C8A96E, transparent)' }} />
      </div>

      <div className="container-xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-10 h-[1px] bg-amber-500" />
              <span className="label-tag text-amber-400">Heritage</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-hero mb-6"
              style={{ color: '#C8A96E' }}
            >
              PROUDLY<br />MADE IN<br />INDIA
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-white/50 text-base leading-relaxed font-light max-w-md mb-10"
            >
              GO24 is born from Indian craftsmanship and global engineering standards. Every bottle is manufactured, quality-tested, and certified right here — a tribute to what Indian manufacturing can achieve at the highest level.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-3"
            >
              {/* India flag emoji + badge */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-amber-600/30 bg-amber-600/5">
                <span className="text-lg">🇮🇳</span>
                <span className="text-amber-400 text-xs font-bold tracking-[0.2em]">MANUFACTURED IN INDIA</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="glass-card-hover rounded-3xl p-8 h-40 flex flex-col justify-between">
                  <span className="text-4xl font-black" style={{ color: s.color }}>{s.value}</span>
                  <span className="text-white/40 text-xs tracking-widest uppercase font-medium">{s.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
