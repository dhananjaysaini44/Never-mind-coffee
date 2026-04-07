'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';

const TOTAL_FRAMES = 240; 
const FRAME_PATH = '/frames'; 

interface InnerProps {
  images: HTMLImageElement[];
}

function HeroCanvasInner({ images }: InnerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Global scroll progress tracking - spans entire website
  const { scrollYProgress } = useScroll();

  // Smooth spring animation for buttery scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80, // Slightly softer for 240 frames
    damping: 35,
    restDelta: 0.001
  });

  // Anti-gravity effect based on scroll velocity
  const scrollVelocity = useVelocity(scrollYProgress);
  const yOffset = useTransform(
    scrollVelocity,
    [-1, 0, 1],
    [20, 0, -20]
  );

  // Map scroll to frame index (bi-directional accurately for 240 frames)
  const frameIndex = useTransform(
    smoothProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  // Canvas rendering
  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false }); // Opted for performance
    if (!ctx) return;

    const renderFrame = () => {
      const currentFrame = Math.round(frameIndex.get());
      const img = images[Math.max(0, Math.min(currentFrame, TOTAL_FRAMES - 1))];
      
      if (img) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Sync with primary background directly
        ctx.fillStyle = '#281611';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const scale = Math.max(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    const unsubscribe = frameIndex.on('change', renderFrame);
    renderFrame();

    const handleResize = () => renderFrame();
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [images, frameIndex]);

  return (
    <div className="fixed inset-0 -z-10 bg-[#281611] overflow-hidden pointer-events-none">
      <motion.div style={{ y: yOffset }} className="w-full h-full opacity-50">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#281611]/30 via-transparent to-[#281611]" />
    </div>
  );
}

export default function HeroCanvasAnimation() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const loadImages = async () => {
      const imagePromises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
        return new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          // New 1-indexed, zero-padded naming pattern: ezgif-frame-001.png
          const frameNum = (i + 1).toString().padStart(3, '0');
          img.src = `${FRAME_PATH}/ezgif-frame-${frameNum}.png`;
          img.onload = () => {
            loadedCount++;
            setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
            resolve(img);
          };
          img.onerror = () => {
            console.error(`Failed to load frame ${frameNum}`);
            reject();
          };
        });
      });

      try {
        const loadedImages = await Promise.all(imagePromises);
        setImages(loadedImages);
        setImagesLoaded(true);
      } catch (error) {
        console.error("Error preloading some frames:", error);
      }
    };
    loadImages();
  }, []);

  if (!imagesLoaded) {
    return (
      <div className="fixed inset-0 bg-[#281611] flex flex-col items-center justify-center z-50">
        <div className="w-64 h-1 bg-amber-900/30 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-coffee-accent"
            initial={{ width: '0%' }}
            animate={{ width: `${loadProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="text-[#E6D5C3] text-sm font-inter tracking-widest uppercase">
          Brewing High-Res Motion... {Math.round(loadProgress)}%
        </p>
      </div>
    );
  }

  return <HeroCanvasInner images={images} />;
}
