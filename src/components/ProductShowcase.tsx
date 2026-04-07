'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from './ProductCard';
import { coffeeProducts } from '@/data/products';

export default function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP ScrollTrigger Animations
    const ctx = gsap.context(() => {
      // Parallax effect on the title
      gsap.fromTo(titleRef.current, 
        { y: 50, opacity: 0 },
        { 
          y: -50, 
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Staggered fade-up for product cards
      if (gridRef.current) {
        const cards = gridRef.current.children;
        gsap.fromTo(cards,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 md:px-12 relative bg-transparent overflow-hidden">
      
      {/* Decorative Coffee Bubbles & Beans (Floating Background) */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -100, 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 10 + i * 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute"
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${(i * 25) % 100}%`,
            }}
          >
            <div className={`
              ${i % 3 === 0 ? 'w-16 h-16 blur-2xl bg-coffee-accent/20' : 
                i % 3 === 1 ? 'w-8 h-8 rounded-full border border-coffee-border/20' : 
                'w-4 h-4 rounded-full bg-coffee-gold/20'}
            `} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 rounded-full bg-coffee-bg-secondary/30 border border-coffee-border/20 text-coffee-accent text-sm font-bold uppercase tracking-[0.3em] mb-8"
          >
            Exclusive Collection
          </motion.div>
          <h2 ref={titleRef} className="text-6xl md:text-8xl font-playfair font-black text-coffee-text-primary mb-8">
            Never Mind Blends
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-coffee-text-secondary font-inter leading-relaxed opacity-70 max-w-3xl mx-auto"
          >
            A curated selection of beans, roasted to perfection and brewed with mathematical precision to eliminate gravity from the equation.
          </motion.p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {coffeeProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
