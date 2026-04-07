'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star } from 'lucide-react';

export default function FinalCTA() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        // Split text into words for stagger effect
        const text = headingRef.current.innerText;
        const words = text.split(' ');
        headingRef.current.innerHTML = words
          .map(word => `<span class="inline-block overflow-hidden"><span class="inline-block transform translate-y-full">${word}</span></span>`)
          .join(' ');

        const spans = headingRef.current.querySelectorAll('span span');
        
        gsap.to(spans, {
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-48 px-4 relative overflow-hidden bg-transparent">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coffee-accent/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-12">
            <span className="w-2 h-2 bg-coffee-accent rounded-full animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-widest text-[#E6D5C3]">The Ultimate Sip</span>
          </div>

          <h2 ref={headingRef} className="text-7xl md:text-9xl font-playfair font-black text-white mb-12 drop-shadow-2xl leading-tight">
            Never Mind. Just Great Coffee.
          </h2>

          <p className="text-xl md:text-2xl font-inter text-[#E6D5C3] opacity-70 mb-20 max-w-2xl mx-auto">
            Experience the intersection of tradition and innovation. Every cup is brewed to elevate your senses.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-6 bg-glass-blue text-white rounded-full text-xl font-bold uppercase tracking-widest shadow-glass-blue hover:shadow-glass-blue-intense transition-all duration-300 flex items-center gap-4"
            >
              Order Now <ArrowRight className="w-6 h-6" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 border-2 border-white/10 text-white rounded-full text-xl font-bold uppercase tracking-widest hover:border-coffee-accent/50 hover:bg-white/5 transition-all duration-300"
            >
              Find a Cafe
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 right-10 opacity-20"
      >
        <Star className="w-24 h-24 text-coffee-accent" strokeWidth={1} />
      </motion.div>
    </section>
  );
}
