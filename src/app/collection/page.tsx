'use client';
import { motion } from 'framer-motion';
import CollectionGrid from '@/components/collection/CollectionGrid';

export default function CollectionPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6">
              The <br/><span className="text-gradient bg-radial-gradient">Collection</span>
            </h1>
            <div className="h-[1px] w-32 bg-blue-500 mb-8" />
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-widest uppercase max-w-xl leading-relaxed">
              Curated hydration series. <br/>Designed for the elite. <br/>Engineered for life.
            </p>
          </motion.div>
        </div>

        {/* Filters Placeholder */}
        <div className="flex gap-4 mb-16 overflow-x-auto pb-4 scrollbar-hide">
          {['All Series', 'Electro', 'Echo Pro', 'Bistro', 'Luxury'].map((filter, i) => (
            <button 
              key={filter} 
              className={`glass px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:bg-white hover:text-black ${i === 0 ? 'bg-white text-black' : 'text-silver'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Products */}
        <CollectionGrid />

        {/* Ecosystem Preview */}
        <div className="mt-40 p-12 glass rounded-[40px] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">EXPLORE THE <br/>ECOSYSTEM</h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Discover our full range of premium accessories and specialized hydration gear designed to complement your high-performance lifestyle.
              </p>
              <button className="px-10 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
                Browse Ecosystem
              </button>
            </div>
            <div className="flex -space-x-12 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="w-32 h-48 glass rounded-2xl border border-white/10 rotate-12" />
               ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}