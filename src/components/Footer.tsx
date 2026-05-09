'use client';
import Link from 'next/link';


export default function Footer() {
  const year = new Date().getFullYear();

  const links = {
    Product: [
      { name: 'Collection', href: '/collection' },
      { name: 'Technology', href: '/technology' },
      { name: 'Lifestyle', href: '/lifestyle' },
      { name: 'Blog', href: '/blog' },
    ],
    Company: [
      { name: 'About', href: '/about' },
      { name: 'Made in India', href: '/made-in-india' },
      { name: 'Innovations', href: '/innovations' },
      { name: 'Contact', href: '/contact' },
    ],
  };

  return (
    <footer className="relative w-full bg-black border-t border-white/[0.05] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <h2 className="text-5xl font-black tracking-[-0.04em] uppercase text-white">GO24</h2>
              <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/30 mt-1">by Pexpo</p>
            </Link>
            <p className="mt-8 text-white/40 text-sm font-light leading-relaxed max-w-xs">
              Engineered for every moment. India&apos;s first ISI-certified stainless steel bottle. Futuristic hydration for the next generation.
            </p>
            <div className="flex items-center gap-5 mt-8">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>


          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/30 mb-6">{section}</h3>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-white/50 hover:text-white transition-colors duration-300">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="divider mt-16 mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-white/25 text-[10px] tracking-widest uppercase">
            <span>© {year} GO24 by Pexpo</span>
            <span className="hidden md:block">·</span>
            <span className="hidden md:block">ISI Certified</span>
            <span className="hidden md:block">·</span>
            <span className="hidden md:block">Made in India 🇮🇳</span>
          </div>
          <div className="flex items-center gap-4 text-white/25 text-[10px] tracking-widest uppercase">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <span>·</span>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
