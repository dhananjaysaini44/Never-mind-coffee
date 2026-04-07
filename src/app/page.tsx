'use client';

import { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroCanvasAnimation from '@/components/HeroCanvasAnimation';
import ProductShowcase from '@/components/ProductShowcase';
import FeatureSection from '@/components/FeatureSection';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  const { scrollYProgress } = useScroll();
  
  // Hero Text Animations mapped to the start of the scroll
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.9]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  return (
    <main className="relative selection:bg-coffee-accent selection:text-white">
      {/* 
          The Engine: Global Fixed Background Canvas
          Plays 40 frames across the entire 100% height of the document.
      */}
      <HeroCanvasAnimation />

      {/* 
          Section 1: Hero Content (Scrollable)
          Fades out quickly as we scroll down.
      */}
      <section className="relative h-screen flex items-center justify-center pointer-events-none">
        <motion.div
           style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
           className="text-center px-4"
        >
          <h1 className="text-7xl md:text-9xl font-playfair font-bold text-coffee-text-primary mb-6 tracking-tighter drop-shadow-2xl">
            Never Mind Coffee
          </h1>
          <p className="text-xl md:text-2xl text-coffee-text-secondary font-inter uppercase tracking-[0.3em] opacity-80">
            Elevating the daily ritual
          </p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-coffee-text-secondary text-[10px] uppercase tracking-[0.4em]">Scroll to Pour</span>
            <div className="w-px h-12 bg-gradient-to-b from-coffee-accent to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* 
          Section 2: Product Showcase
      */}
      <div className="relative z-10 bg-[#1A0F0A]/40 backdrop-blur-[2px]">
        <ProductShowcase />
      </div>

      {/* 
          Section 3: Feature Highlights
      */}
      <div className="relative z-10 bg-transparent">
        <FeatureSection />
      </div>

      {/* 
          Section 4: Final Call-to-Action
      */}
      <div className="relative z-10 bg-transparent">
        <FinalCTA />
      </div>

      {/* Footer Branding */}
      <footer className="relative z-10 py-12 border-t border-coffee-border/10 text-center bg-[#1A0F0A]/80 backdrop-blur-md">
         <p className="text-sm font-inter uppercase tracking-widest text-[#E6D5C3] opacity-40">
           © 2026 Never Mind Coffee. All Rights Reserved.
         </p>
      </footer>
    </main>
  );
}
