'use client';
import { useRef, useEffect } from 'react';
import ImageSequence from '@/components/ImageSequence';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function LuxuryPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(textRef.current,
      { opacity: 0, y: 50, scale: 0.95, filter: 'blur(20px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "25% top",
          end: "55% top",
          scrub: true,
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div className="absolute inset-0 bg-pink-500/5 mix-blend-screen z-10" />
        
        <ImageSequence 
          folderPath="/sequences/pink-gradient-bottle" 
          frameCount={605} 
          fileExtension="jpg"
          containerRef={containerRef}
        />
        
        <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-end pb-32 text-center px-4 z-20 pointer-events-none">
          <span className="text-pink-400 font-medium tracking-[0.6em] uppercase text-[10px] mb-8">Elegance Redefined</span>
          <h2 className="text-5xl md:text-[9rem] font-light tracking-[0.1em] leading-none text-white uppercase drop-shadow-2xl">
            LUXURY <br/><span className="font-black italic">PINK</span>
          </h2>
          <p className="text-pink-200/50 mt-10 text-xl font-light tracking-[0.3em] italic uppercase">
            Hydration. Aesthetic. Iconic.
          </p>
        </div>
      </div>
    </section>
  );
}