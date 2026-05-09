'use client';
import { motion } from 'framer-motion';
import TechGrid from '@/components/technology/TechGrid';

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-black text-white py-20 overflow-hidden">
      {/* Hero Header */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-6 text-gradient bg-radial-gradient">
              Engineering <br/>the Future
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-widest uppercase max-w-2xl mx-auto">
              Precision performance. <br/>Advanced molecular insulation. <br/>Infinite durability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Tech Grid */}
      <section className="py-20 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
        <TechGrid />
      </section>

      {/* Blueprint Visual Placeholder */}
      <section className="py-40 px-4">
        <div className="max-w-6xl mx-auto glass rounded-[40px] border border-white/5 p-12 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 tracking-tight italic">EXPLODED VIEW <br/>ANATOMY</h2>
              <div className="space-y-6">
                {[
                  { label: "01", text: "Airtight Precision Cap" },
                  { label: "02", text: "Vacuum Insulated Seal" },
                  { label: "03", text: "Double Wall Stainless Steel" },
                  { label: "04", text: "Tri-Ply Base Protection" }
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-6 group/item">
                    <span className="text-blue-500 font-mono text-xl">{item.label}</span>
                    <div className="h-[1px] flex-1 bg-white/10 group-hover/item:bg-blue-500/50 transition-colors" />
                    <span className="text-silver font-medium tracking-wider uppercase text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative aspect-square flex items-center justify-center">
               <div className="absolute inset-0 bg-blue-500/5 rounded-full animate-pulse" />
               <motion.div 
                 animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                 className="relative z-10 text-blue-400/20"
               >
                 <svg width="300" height="500" viewBox="0 0 300 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                   <rect x="50" y="100" width="200" height="350" rx="20" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
                   <path d="M100 50 H200 V90 H100 Z" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
                   <circle cx="150" cy="275" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                 </svg>
               </motion.div>
               
               {/* Glowing UI tags */}
               <div className="absolute top-1/4 right-0 glass px-4 py-2 rounded-full text-[10px] text-blue-400 border border-blue-500/30 animate-bounce">CORE VACUUM</div>
               <div className="absolute bottom-1/4 left-0 glass px-4 py-2 rounded-full text-[10px] text-blue-400 border border-blue-500/30">TRI-PLY BASE</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-light tracking-[0.3em] uppercase mb-12">Experience the Evolution</h2>
        <button className="glass px-12 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white text-black transition-all hover:scale-105">
           View Collection
        </button>
      </section>
    </main>
  );
}