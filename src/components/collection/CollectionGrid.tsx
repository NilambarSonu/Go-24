'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

const products = [
  {
    id: 'black-gradient',
    name: 'Black Gradient',
    price: '₹1,299',
    image: '/sequences/black-gradient-bottle/frame_0001.jpg',
    color: 'bg-matte',
    description: 'Precision engineering meets stealth design.'
  },
  {
    id: 'blue-gradient',
    name: 'Electric Blue',
    price: '₹1,299',
    image: '/sequences/blue-gradient-bottle/frame_0001.jpg',
    color: 'bg-electricBlue',
    description: 'High-performance hydration for athletes.'
  },
  {
    id: 'pink-gradient',
    name: 'Pastel Pink',
    price: '₹1,299',
    image: '/sequences/pink-gradient-bottle/frame_0001.jpg',
    color: 'bg-pastelPink',
    description: 'Iconic luxury for the modern aesthetic.'
  },
  {
    id: 'purple-mint',
    name: 'Purple Mint',
    price: '₹1,299',
    image: '/sequences/purple-mint-bottle/frame_0001.jpg',
    color: 'bg-mint',
    description: 'Dynamic gradients inspired by nature.'
  }
];

export default function CollectionGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="group"
        >
          <div className="relative aspect-[3/4] glass rounded-[32px] overflow-hidden border border-white/5 group-hover:border-white/20 transition-all duration-500">
            {/* Background Glow */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${product.color}`} />
            
            {/* Product Image */}
            <div className="absolute inset-0 p-8 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
               />
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
               <Link href={`/product/${product.id}`} className="w-full">
                 <button className="w-full py-4 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-xs hover:scale-[1.02] transition-transform">
                   View Details
                 </button>
               </Link>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold tracking-tight text-white">{product.name}</h3>
              <span className="text-blue-400 font-mono">{product.price}</span>
            </div>
            <p className="text-gray-500 text-sm font-light leading-relaxed">
              {product.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}