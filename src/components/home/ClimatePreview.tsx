'use client';
import { useRef, useEffect } from 'react';
import ImageSequence from '@/components/ImageSequence';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ClimatePreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(textRef.current,
      { opacity: 0, y: 100, filter: 'blur(20px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "20% top",
          end: "40% top",
          scrub: true,
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10 pointer-events-none" />
        
        <ImageSequence 
          folderPath="/sequences/purple-mint-bottle" 
          frameCount={605} 
          fileExtension="jpg"
          containerRef={containerRef}
        />
        
        <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none">
          <span className="text-purple-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-8">Unstoppable Performance</span>
          <h2 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-none text-white uppercase italic text-gradient">
            CLIMATE <br/>IMMERSION
          </h2>
          <p className="text-silver/50 mt-10 text-xl font-light tracking-[0.1em] max-w-xl mx-auto uppercase">
            From Himalayan blizzards to Thar desert heat. <br/>Temperature locked for 25 hours.
          </p>
        </div>
      </div>
    </section>
  );
}