'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { name: 'Experience', href: '/' },
  { name: 'Technology', href: '/technology' },
  { name: 'Collection', href: '/collection' },
  { name: 'Lifestyle', href: '/lifestyle' },
  { name: 'India', href: '/made-in-india' },
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
        isScrolled
          ? 'py-4 bg-black/50 backdrop-blur-3xl border-b border-white/[0.06]'
          : 'py-8 bg-transparent'
      }`}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="relative z-50 group flex items-center gap-2">
            <div className="relative">
              <span className="text-2xl font-black tracking-[-0.04em] text-white uppercase group-hover:text-blue-400 transition-colors duration-300">GO24</span>
              <div className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-500" />
            </div>
            <span className="hidden sm:block text-[8px] font-bold tracking-[0.3em] uppercase text-white/30 mt-1">by Pexpo</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-[9px] font-bold uppercase tracking-[0.35em] text-white/50 hover:text-white transition-all duration-300 group"
              >
                {link.name}
                <div className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-400" />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <button className="text-white/50 hover:text-white transition-colors duration-300">
              <ShoppingBag className="w-[18px] h-[18px]" />
            </button>
            <Link href="/collection" className="btn-primary !px-7 !py-2.5 !text-[8px]">
              Shop Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-50 p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl flex flex-col items-start justify-center p-10 gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: i * 0.08 + 0.1, type: 'spring', damping: 20 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-black uppercase tracking-[-0.03em] text-white hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6"
            >
              <Link href="/collection" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
                Shop Collection
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}