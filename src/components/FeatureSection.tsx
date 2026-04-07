'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { features } from '@/data/products';

export default function FeatureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for the central cup
      if (cupRef.current) {
        gsap.to(cupRef.current, {
          y: -100,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 md:px-12 relative overflow-hidden bg-transparent">
      {/* Background Decorative Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#2d1810_0%,_transparent_70%)] opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          
          {/* Left Features */}
          <div className="space-y-12">
            {features.filter(f => f.position === 'left').map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group"
              >
                <div className="mb-4 inline-block px-4 py-1 rounded-full bg-coffee-bg-secondary/30 border border-coffee-border/20 text-coffee-accent text-xs font-bold uppercase tracking-widest">
                  Precision
                </div>
                <h3 className="text-3xl md:text-4xl font-playfair font-bold text-coffee-text-primary mb-4 group-hover:text-coffee-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-base text-coffee-text-secondary font-inter leading-loose opacity-70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center Component (The Animated Cup) */}
          <div
            ref={cupRef}
            className="flex items-center justify-center relative h-[400px] md:h-[600px]"
          >
            {/* Glowing Rings */}
            <motion.div 
               animate={{ rotate: 360, scale: [1, 1.1, 1] }}
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               className="absolute w-[120%] h-[120%] border border-coffee-accent/10 rounded-full"
            />
            <motion.div 
               animate={{ rotate: -360, scale: [1.1, 1, 1.1] }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
               className="absolute w-[90%] h-[90%] border border-coffee-accent/5 rounded-full"
            />
            
            <div className="relative z-10 w-full h-full flex items-center justify-center">
               <motion.div
                 animate={{ y: [0, -15, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="w-72 h-72 md:w-96 md:h-96 relative flex items-center justify-center"
               >
                  {/* Central Featured Cup */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative z-10 w-80 h-80 md:w-[450px] md:h-[450px]"
                  >
                    <img 
                      src="/coffee/cup-centered.png" 
                      alt="Featured Never Mind Cup"
                      className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(79,156,143,0.3)]"
                    />
                    
                    <div className="absolute inset-0 bg-coffee-accent/10 blur-[100px] -z-10 rounded-full animate-pulse" />
                  </motion.div>
                  
                  {/* Floating particles around cup */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        y: [0, -60, 0], 
                        x: [0, (i - 2) * 30, 0],
                        scale: [1, 1.5, 1],
                        opacity: [0.2, 0.6, 0.2] 
                      }}
                      transition={{ 
                        duration: 3 + i, 
                        repeat: Infinity, 
                        ease: "easeOut" 
                      }}
                      className="absolute w-1 h-1 bg-coffee-accent rounded-full"
                      style={{ 
                        left: `${20 + i * 15}%`, 
                        top: '60%' 
                      }}
                    />
                  ))}
               </motion.div>
            </div>
          </div>

          {/* Right Features */}
          <div className="space-y-12">
            {features.filter(f => f.position === 'right').map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group lg:text-right"
              >
                <div className="mb-4 inline-block px-4 py-1 rounded-full bg-coffee-bg-secondary/30 border border-coffee-border/20 text-coffee-accent text-xs font-bold uppercase tracking-widest">
                  Mastery
                </div>
                <h3 className="text-3xl md:text-4xl font-playfair font-bold text-coffee-text-primary mb-4 group-hover:text-coffee-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-base text-coffee-text-secondary font-inter leading-loose opacity-70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
