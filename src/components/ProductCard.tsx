'use client';

import { motion } from 'framer-motion';
import { CoffeeProduct } from '@/data/products';
import { Star, Plus } from 'lucide-react';

interface ProductCardProps {
  product: CoffeeProduct;
  index: number;
}

export default function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-coffee-bg-card/40 backdrop-blur-md rounded-[2.5rem] p-6 border border-coffee-border/30 hover:border-coffee-accent/50 transition-all duration-500 group relative z-10"
    >
      {/* Star Rating */}
      <div className="flex items-center gap-1.5 mb-6">
        <Star className="w-4 h-4 fill-coffee-gold text-coffee-gold" />
        <span className="text-coffee-text-primary font-bold text-sm leading-none pt-0.5">
          {product.rating}
        </span>
      </div>

      {/* Coffee Image Container - Stable & Clear */}
      <div className="w-full aspect-square bg-coffee-bg-secondary/50 rounded-[2rem] mb-6 overflow-hidden relative">
        <motion.img 
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain p-4"
        />
        
        {/* Subtle essence particle overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
           {[...Array(3)].map((_, i) => (
             <motion.div
               key={i}
               animate={{ 
                 y: [0, -40, 0], 
                 x: [0, (i - 1) * 20, 0],
                 opacity: [0, 0.4, 0] 
               }}
               transition={{ 
                 duration: 2 + i, 
                 repeat: Infinity, 
                 ease: "easeInOut" 
               }}
               className="absolute w-2 h-2 bg-coffee-accent rounded-full blur-[1px]"
               style={{ 
                 left: `${30 + i * 20}%`, 
                 top: '80%' 
               }}
             />
           ))}
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 mb-6">
        <h3 className="text-2xl font-playfair font-bold text-coffee-text-primary">
          {product.name}
        </h3>
        <p className="text-sm text-coffee-text-secondary font-inter leading-relaxed line-clamp-2 h-10">
          {product.description}
        </p>
      </div>

      {/* Price & Action */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-coffee-text-secondary/60 font-inter mb-0.5">
            Price
          </span>
          <span className="text-2xl font-bold text-coffee-text-primary font-inter">
            {product.price}
          </span>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-glass-blue flex items-center justify-center shadow-glass-blue hover:shadow-glass-blue-intense transition-all duration-300"
        >
          <Plus className="w-7 h-7 text-white" strokeWidth={3} />
        </motion.button>
      </div>
    </motion.div>
  );
}
