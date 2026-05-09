'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ImageSequenceProps {
  folderPath: string;
  frameCount: number;
  filePrefix?: string;
  fileExtension?: string;
  startPad?: number;
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
}

export default function ImageSequence({
  folderPath,
  frameCount,
  filePrefix = 'frame_',
  fileExtension = 'jpg',
  startPad = 4,
  containerRef,
  className = '',
}: ImageSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    // Progressive loading strategy
    const loadBatch = async (start: number, end: number) => {
      const promises = [];
      for (let i = start; i <= end; i++) {
        if (i > frameCount) break;
        const promise = new Promise<void>((resolve) => {
          const img = new Image();
          const paddedIndex = i.toString().padStart(startPad, '0');
          img.src = `${folderPath}/${filePrefix}${paddedIndex}.${fileExtension}`;
          
          img.onload = () => {
            tempImages[i - 1] = img;
            loadedCount++;
            if (isMounted) setLoadProgress(Math.floor((loadedCount / frameCount) * 100));
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load: ${img.src}`);
            loadedCount++; // Count as loaded to prevent stuck progress
            resolve();
          };
        });
        promises.push(promise);
      }
      await Promise.all(promises);
    };

    const startLoading = async () => {
      // 1. Load first frame immediately to show something
      await loadBatch(1, 1);
      if (isMounted) {
        imagesRef.current = tempImages;
        renderFrame(0);
      }

      // 2. Load in batches of 20 to keep main thread responsive
      for (let i = 2; i <= frameCount; i += 20) {
        if (!isMounted) break;
        await loadBatch(i, i + 19);
        if (i === 2) setIsReady(true); // Show sequence as soon as first batch is ready
      }
      
      if (isMounted) {
        imagesRef.current = tempImages;
        setIsReady(true);
      }
    };

    startLoading();
    return () => { isMounted = false; };
  }, [folderPath, frameCount, fileExtension]);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesRef.current[index]) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const img = imagesRef.current[index];
    
    // Cover logic
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;
    
    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const x = (canvasWidth / 2) - (imgWidth / 2) * scale;
    const y = (canvasHeight / 2) - (imgHeight / 2) * scale;

    ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth * (window.devicePixelRatio || 1);
        canvasRef.current.height = window.innerHeight * (window.devicePixelRatio || 1);
        if (imagesRef.current.length > 0) renderFrame(0);
      }
    };

    window.addEventListener('resize', updateSize);
    updateSize();

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.1, // Near-instant response for "Apple" feel
      onUpdate: (self) => {
        const frameIndex = Math.floor(self.progress * (frameCount - 1));
        if (imagesRef.current[frameIndex]) {
          requestAnimationFrame(() => renderFrame(frameIndex));
        }
      }
    });

    return () => {
      window.removeEventListener('resize', updateSize);
      st.kill();
    };
  }, [frameCount, containerRef]);

  return (
    <>
      <div className={`fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ${loadProgress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
         <div className="w-64 h-[2px] bg-white/5 relative overflow-hidden rounded-full">
            <div 
              className="absolute inset-y-0 left-0 bg-blue-500 transition-all duration-500 ease-out" 
              style={{ width: `${loadProgress}%` }}
            />
         </div>
         <span className="mt-6 font-mono text-[9px] tracking-[0.4em] uppercase text-blue-500/60 animate-pulse">
           Initialising Neural Engine {loadProgress}%
         </span>
      </div>
      
      <canvas 
        ref={canvasRef} 
        className={`fixed inset-0 w-full h-full pointer-events-none z-0 ${className} transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  );
}