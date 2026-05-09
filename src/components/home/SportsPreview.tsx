'use client';
import { useRef, useEffect } from 'react';
import ImageSequence from '@/components/ImageSequence';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SportsPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(textRef.current,
      { opacity: 0, x: -100, filter: 'blur(20px)' },
      {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "20% top",
          end: "50% top",
          scrub: true,
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 mix-blend-overlay z-10" />
        
        <ImageSequence 
          folderPath="/sequences/blue-gradient-bottle" 
          frameCount={605} 
          fileExtension="jpg"
          containerRef={containerRef}
        />
        
        <div ref={textRef} className="absolute inset-0 flex flex-col items-start justify-center pl-10 md:pl-32 text-left z-20 pointer-events-none">
          <span className="text-blue-500 font-bold tracking-[0.5em] uppercase text-[10px] mb-6">Athletic Precision</span>
          <h2 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.85] text-white uppercase italic drop-shadow-[0_0_50px_rgba(0,85,255,0.5)]">
            SPORTS <br/>ENERGY
          </h2>
          <p className="text-blue-100/60 mt-10 text-lg md:text-2xl font-bold tracking-widest uppercase italic max-w-lg">
            Built for the most intense physical limits.
          </p>
        </div>
      </div>
    </section>
  );
}