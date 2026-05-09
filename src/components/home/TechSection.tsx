'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: '❄️',
    number: '24H',
    label: 'Cold Retention',
    desc: 'Tri-Ply Vacuum technology locks cold for a full day.',
    color: '#00A3FF',
  },
  {
    icon: '🔥',
    number: '25H',
    label: 'Heat Retention',
    desc: 'Advanced insulation keeps beverages hot beyond a day.',
    color: '#FF6B35',
  },
  {
    icon: '🏆',
    number: 'ISI',
    label: 'Certified',
    desc: "India's first factory-certified stainless steel bottle.",
    color: '#C8A96E',
  },
  {
    icon: '🛡️',
    number: '304',
    label: 'Food Grade Steel',
    desc: 'Medical-grade stainless steel. BPA Free. Rust Proof.',
    color: '#C8C8C8',
  },
  {
    icon: '💧',
    number: '0',
    label: 'Leaks',
    desc: 'Leak-proof triple-seal cap — gym bag ready.',
    color: '#00F5A0',
  },
  {
    icon: '🦠',
    number: 'Anti',
    label: 'Bacterial',
    desc: 'Antibacterial surface treatment on every bottle.',
    color: '#C084FC',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
};

export default function TechSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative w-full py-40 bg-black overflow-hidden">
      {/* Ambient glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,87,255,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="container-xl relative z-10">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-10 h-[1px] bg-blue-500" />
          <span className="label-tag text-blue-500">Engineering</span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-hero text-gradient mb-4"
        >
          ENGINEERED<br />TO PERFECTION
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-base font-light tracking-wide max-w-xl mb-20"
        >
          Every detail precision-crafted. Every material scientifically chosen. The result: a bottle that outperforms everything.
        </motion.p>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((f) => (
            <motion.div key={f.label} variants={cardVariants}>
              <div className="tech-card glass-card-hover h-full min-h-[220px] flex flex-col justify-between p-8 rounded-3xl">
                {/* Top */}
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-3xl">{f.icon}</span>
                    <div className="text-right">
                      <span className="text-4xl font-black tracking-tight" style={{ color: f.color }}>{f.number}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white/80 mb-3">{f.label}</h3>
                  <p className="text-white/40 text-sm leading-relaxed font-light">{f.desc}</p>
                </div>

                {/* Bottom glow line */}
                <div className="mt-6 h-[1px] w-0 group-hover:w-full transition-all duration-700"
                  style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a href="/technology" className="btn-secondary">
            Explore Full Technology
          </a>
        </motion.div>
      </div>
    </section>
  );
}
