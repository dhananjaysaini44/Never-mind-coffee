'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// CONFIGURATION: Unified Kinetic Personality
const THEME = {
  accent: 'rgba(250, 243, 224, 0.45)', // Cream/Crema Trail
  cursor: '#FAF3E0',                  // Physical Cursor Point
};

const KINETICS = {
  lerpFactor: 0.18,      // Buttery-smooth follow delay
  trailPoints: 24,       // Elastic trail length
  maxVelocity: 85,       // Streak weight cap
};

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // High-performance mutable state (Unified Physics)
  const state = useRef({
    mouse: { x: 0, y: 0 },
    pos: { x: 0, y: 0 },
    lastPos: { x: 0, y: 0 },
    points: [] as { x: number, y: number }[],
    dpr: 1
  });

  useEffect(() => {
    // 1. Environment Guard
    const checkMobile = () => {
      return window.matchMedia('(pointer: coarse)').matches;
    };
    if (checkMobile()) return;

    // 2. High-DPI Setup
    const setupCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      state.current.dpr = dpr;
      
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
    };

    // 3. Movement Handler
    const handleMouseMove = (e: MouseEvent) => {
      state.current.mouse.x = e.clientX;
      state.current.mouse.y = e.clientY;
    };

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId: number;

    // 4. Kinetic Rendering Loop
    const render = () => {
      const s = state.current;
      
      // Frictionless Physics Engine
      s.pos.x += (s.mouse.x - s.pos.x) * KINETICS.lerpFactor;
      s.pos.y += (s.mouse.y - s.pos.y) * KINETICS.lerpFactor;

      const velocity = Math.hypot(s.pos.x - s.lastPos.x, s.pos.y - s.lastPos.y);
      s.lastPos = { ...s.pos };

      // Point History management
      s.points.push({ ...s.pos });
      if (s.points.length > KINETICS.trailPoints) s.points.shift();

      // Sharp Clear
      ctx.clearRect(0, 0, canvas.width / s.dpr, canvas.height / s.dpr);
      
      if (s.points.length > 3) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Organic Curve Generation
        for (let i = 1; i < s.points.length - 1; i++) {
          const pt = s.points[i];
          const prev = s.points[i - 1];
          const next = s.points[i + 1];

          // Crema Weight & Opacity Falloff
          const pct = i / s.points.length;
          const weight = (1.2 + pct * 4.5) * (1 + velocity * 0.04);
          const opacity = pct * 0.45;

          ctx.beginPath();
          ctx.strokeStyle = `rgba(250, 243, 224, ${opacity})`; 
          ctx.lineWidth = Math.min(weight, KINETICS.maxVelocity);

          const midX = (pt.x + next.x) / 2;
          const midY = (pt.y + next.y) / 2;
          
          ctx.moveTo(prev.x, prev.y);
          ctx.quadraticCurveTo(pt.x, pt.y, midX, midY);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', setupCanvas);
    
    setupCanvas();
    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', setupCanvas);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-[9998]"
      />
      {/* Physical Crema Cursor Point - Constant Scaling */}
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full pointer-events-none z-[9999] mix-blend-difference transform-gpu"
        animate={{
          x: state.current.pos.x - 3,
          y: state.current.pos.y - 3,
        }}
        style={{ backgroundColor: THEME.cursor }}
        transition={{ 
          x: { duration: 0 }, 
          y: { duration: 0 }
        }}
      >
        {/* Layered visibility for tracking on all containers */}
        <div className="absolute inset-0 bg-white/40 rounded-full blur-[2px] scale-125 opacity-60" />
        <div className="absolute inset-0 border border-black/10 rounded-full scale-110" />
      </motion.div>
    </>
  );
}
