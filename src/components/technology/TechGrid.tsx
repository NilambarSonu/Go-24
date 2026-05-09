'use client';
import { motion } from 'framer-motion';
import { Shield, Zap, Thermometer, Wind, Droplets, Layers } from 'lucide-react';

const techFeatures = [
  {
    title: "Tri-Ply Vacuum Technology",
    description: "Advanced three-layer insulation system maintaining temperature for 24+ hours.",
    icon: <Layers className="w-6 h-6 text-blue-400" />,
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Food Grade 304 Steel",
    description: "Premium rust-proof stainless steel for maximum durability and health safety.",
    icon: <Shield className="w-6 h-6 text-green-400" />,
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    title: "Thermal Precision",
    description: "Keeps beverages ice-cold for 24 hours and piping hot for 25 hours.",
    icon: <Thermometer className="w-6 h-6 text-orange-400" />,
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "ISI Certified Innovation",
    description: "India's first factory certified ISI stainless steel bottle engineering.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    color: "from-yellow-500/20 to-amber-500/20"
  },
  {
    title: "Leak Proof Seal",
    description: "Precision engineered cap with airtight vacuum seal technology.",
    icon: <Droplets className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/20 to-indigo-500/20"
  },
  {
    title: "Aerodynamic Design",
    description: "Ergonomic form factor designed for high-performance sports and lifestyle.",
    icon: <Wind className="w-6 h-6 text-teal-400" />,
    color: "from-teal-500/20 to-blue-500/20"
  }
];

export default function TechGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
      {techFeatures.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className={`glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all cursor-default`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              {feature.description}
            </p>
          </div>
          
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
            <Layers className="w-24 h-24 text-white" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}