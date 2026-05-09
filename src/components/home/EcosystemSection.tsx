'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const products = [
  { name: 'GO24 CLASSIC', volume: '500ml', finish: 'Matte Black', color: '#1A1A1A', accent: '#C8A96E', tag: 'Bestseller' },
  { name: 'GO24 SPORT', volume: '750ml', finish: 'Matte Black', color: '#111', accent: '#00A3FF', tag: 'Athlete\'s Pick' },
  { name: 'GO24 LUXE', volume: '500ml', finish: 'Matte Pink', color: '#1A0E11', accent: '#FF6B9D', tag: 'Limited' },
  { name: 'GO24 ELECTRIC', volume: '600ml', finish: 'Electric Blue', color: '#060E1A', accent: '#00C8FF', tag: 'New' },
];

export default function EcosystemSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative w-full py-40 bg-black overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-10 h-[1px] bg-amber-500" />
          <span className="label-tag text-amber-400">Collection</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-hero text-gradient mb-4"
        >
          THE GO24<br />ECOSYSTEM
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-base font-light tracking-wide max-w-lg mb-20"
        >
          Four collections. Twelve colorways. One obsession — being the finest hydration vessel ever made in India.
        </motion.p>

        {/* Product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="glass-card-hover group relative rounded-3xl overflow-hidden cursor-pointer"
                style={{ background: `linear-gradient(145deg, ${p.color}, #0a0a0a)` }}>
                {/* Tag */}
                <div className="absolute top-5 right-5 z-10">
                  <span className="text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full border"
                    style={{ borderColor: p.accent, color: p.accent, background: `${p.accent}15` }}>
                    {p.tag}
                  </span>
                </div>

                {/* Bottle placeholder — glowing circle */}
                <div className="relative h-52 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full blur-3xl opacity-20 transition-all duration-700 group-hover:opacity-40 group-hover:scale-150"
                      style={{ background: p.accent }} />
                  </div>
                  {/* Bottle silhouette SVG */}
                  <svg viewBox="0 0 80 160" className="h-40 w-auto relative z-10 opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                    fill="none">
                    <rect x="28" y="10" width="24" height="12" rx="4" fill={p.accent} fillOpacity="0.5" />
                    <path d="M20 30 Q14 50 14 80 L14 130 Q14 145 20 148 L60 148 Q66 145 66 130 L66 80 Q66 50 60 30 Z"
                      fill={p.accent} fillOpacity="0.15" stroke={p.accent} strokeOpacity="0.4" strokeWidth="1" />
                    <rect x="22" y="55" width="36" height="1" fill={p.accent} fillOpacity="0.3" />
                  </svg>
                </div>

                <div className="p-6 pt-0">
                  <h3 className="text-xs font-black tracking-[0.2em] uppercase mb-1" style={{ color: p.accent }}>{p.name}</h3>
                  <p className="text-white/60 text-sm mb-1">{p.volume}</p>
                  <p className="text-white/30 text-xs tracking-wider">{p.finish}</p>

                  <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="h-[1px] flex-1" style={{ background: p.accent }} />
                    <span className="text-xs font-bold tracking-wider" style={{ color: p.accent }}>Explore →</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <a href="/collection" className="btn-primary">
            View Full Collection
          </a>
        </motion.div>
      </div>
    </section>
  );
}
