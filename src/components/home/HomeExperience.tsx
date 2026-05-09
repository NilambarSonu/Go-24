'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SequenceConfig {
  id: string;
  folderPath: string;
  frameCount: number;
  extension: 'png' | 'jpg';
  title: string;
  sub: string;
  color: string;
}

const SEQUENCES: SequenceConfig[] = [
  { id: 'home', folderPath: '/sequences/home-page', frameCount: 605, extension: 'png', title: 'HYDRATE THE FUTURE', sub: 'Engineered for every moment.', color: '#0055FF' },
  { id: 'black', folderPath: '/sequences/black-gradient-bottle', frameCount: 605, extension: 'jpg', title: 'MATTE BLACK', sub: 'Precision stealth engineering.', color: '#ffffff' },
  { id: 'blue', folderPath: '/sequences/blue-gradient-bottle', frameCount: 605, extension: 'jpg', title: 'ELECTRIC BLUE', sub: 'High-performance hydration.', color: '#0055FF' },
  { id: 'pink', folderPath: '/sequences/pink-gradient-bottle', frameCount: 605, extension: 'jpg', title: 'LUXURY PINK', sub: 'Iconic aesthetic design.', color: '#FFB6C1' },
  { id: 'purple', folderPath: '/sequences/purple-mint-bottle', frameCount: 605, extension: 'jpg', title: 'PURPLE MINT', sub: 'Built for every climate.', color: '#00FA9A' }
];

const FRAME_STEP = 3;

export default function HomeExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<{ [key: string]: (HTMLImageElement | null)[] }>({});
  
  const [activeSeqId, setActiveSeqId] = useState<string>('home');
  const [loadProgress, setLoadProgress] = useState(0);
  const [isEngineReady, setIsEngineReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const initEngine = async () => {
      SEQUENCES.forEach(s => { imagesRef.current[s.id] = new Array(s.frameCount).fill(null); });
      const corePromises = SEQUENCES.map(seq => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = `${seq.folderPath}/frame_0001.${seq.extension}`;
          img.onload = () => { imagesRef.current[seq.id][0] = img; resolve(); };
          img.onerror = () => resolve();
        });
      });
      await Promise.all(corePromises);
      if (isMounted) {
        setIsEngineReady(true);
        setTimeout(() => renderCurrentFrame(0), 100);
      }
      let totalFramesToLoad = SEQUENCES.length * Math.ceil(605 / FRAME_STEP);
      let currentlyLoaded = 0;
      for (const seq of SEQUENCES) {
        for (let i = 1; i <= seq.frameCount; i += FRAME_STEP) {
          if (!isMounted) return;
          if (imagesRef.current[seq.id][i-1]) continue;
          const img = new Image();
          img.src = `${seq.folderPath}/frame_${i.toString().padStart(4, '0')}.${seq.extension}`;
          img.onload = () => {
            imagesRef.current[seq.id][i-1] = img;
            currentlyLoaded++;
            setLoadProgress(Math.floor((currentlyLoaded / totalFramesToLoad) * 100));
          };
          img.onerror = () => { currentlyLoaded++; };
        }
      }
    };
    initEngine();
    return () => { isMounted = false; };
  }, []);

  const renderCurrentFrame = (totalProgress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const seqIndex = Math.min(SEQUENCES.length - 1, Math.floor(totalProgress * SEQUENCES.length));
    const seq = SEQUENCES[seqIndex];
    const seqStart = seqIndex / SEQUENCES.length;
    const seqEnd = (seqIndex + 1) / SEQUENCES.length;
    const seqProgress = Math.max(0, Math.min(1, (totalProgress - seqStart) / (seqEnd - seqStart)));
    const frameIndex = Math.min(seq.frameCount - 1, Math.floor(seqProgress * seq.frameCount));
    if (activeSeqId !== seq.id) setActiveSeqId(seq.id);
    const seqImages = imagesRef.current[seq.id];
    let img = seqImages[frameIndex];
    if (!img) {
      for (let i = frameIndex; i >= 0; i--) { if (seqImages[i]) { img = seqImages[i]; break; } }
    }
    if (!img) img = seqImages[0];
    if (!img) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;
    
    // PREMIUM DESKTOP SCALING: Center the bottle and ensure it fills height without clipping
    const scale = (ch * 0.8) / ih; 
    const x = (cw - iw * scale) / 2;
    const y = (ch - ih * scale) / 2;
    
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, x, y, iw * scale, ih * scale);
  };

  useEffect(() => {
    if (!isEngineReady || !containerRef.current) return;
    const updateCanvasSize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth * (window.devicePixelRatio || 1);
        canvasRef.current.height = window.innerHeight * (window.devicePixelRatio || 1);
        const currentProgress = ScrollTrigger.getById('master')?.progress || 0;
        renderCurrentFrame(currentProgress);
      }
    };
    window.addEventListener('resize', updateCanvasSize);
    updateCanvasSize();
    const st = ScrollTrigger.create({
      id: 'master',
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.1,
      onUpdate: (self) => { requestAnimationFrame(() => renderCurrentFrame(self.progress)); }
    });
    return () => { window.removeEventListener('resize', updateCanvasSize); st.kill(); };
  }, [isEngineReady]);

  return (
    <div ref={containerRef} className="relative w-full h-[6000vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        <div className="absolute inset-0 z-0">
           <div 
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] rounded-full blur-[200px] opacity-10 transition-colors duration-1000"
             style={{ backgroundColor: SEQUENCES.find(s => s.id === activeSeqId)?.color || '#0055FF' }}
           />
        </div>
        <div className="noise z-10 opacity-[0.02]" />
        <canvas ref={canvasRef} className="relative z-20 w-full h-full" style={{ visibility: isEngineReady ? 'visible' : 'hidden' }} />

        {/* ASYMMETRIC CINEMATIC LAYOUT: Text moved to the sides to not hide the bottle */}
        <div className="absolute inset-0 z-30 pointer-events-none px-10 md:px-32 flex flex-col justify-center">
           {SEQUENCES.map((seq, idx) => (
             <div 
               key={seq.id}
               className={`absolute transition-all duration-1000 ease-in-out ${activeSeqId === seq.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
               style={{ 
                 left: idx % 2 === 0 ? '10%' : 'auto', 
                 right: idx % 2 === 0 ? 'auto' : '10%',
                 textAlign: idx % 2 === 0 ? 'left' : 'right'
               }}
             >
                <div className="flex flex-col gap-2 max-w-lg md:max-w-2xl">
                   <span className="text-blue-500 font-bold tracking-[1em] uppercase text-[9px] mb-4 opacity-60">Phase 0{idx + 1}</span>
                   <h2 className="text-5xl md:text-[7rem] font-black tracking-tighter text-white uppercase leading-[0.85] drop-shadow-2xl">
                      {seq.title}
                   </h2>
                   <div className={`w-16 h-[1px] bg-blue-500/50 my-6 ${idx % 2 === 0 ? 'mr-auto' : 'ml-auto'}`} />
                   <p className="text-white/30 text-sm md:text-lg font-light tracking-[0.3em] uppercase max-w-md">
                      {seq.sub}
                   </p>
                </div>
             </div>
           ))}
        </div>

        {/* HUD */}
        <div className="absolute top-10 left-10 z-40 pointer-events-none opacity-20 hidden md:block">
           <div className="flex items-center gap-3 font-mono text-[7px] tracking-widest text-white uppercase">
              <div className="w-20 h-[1px] bg-white/10 relative overflow-hidden">
                 <div className="absolute inset-y-0 left-0 bg-white transition-all duration-500" style={{ width: `${loadProgress}%` }} />
              </div>
              Buffer: {loadProgress}%
           </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-6 opacity-40">
           <div className="w-[1px] h-16 bg-gradient-to-b from-white/60 to-transparent" />
           <span className="text-[7px] font-bold tracking-[1em] uppercase ml-3">Engine.Sync</span>
        </div>
      </div>
    </div>
  );
}