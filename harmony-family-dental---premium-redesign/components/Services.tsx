
import React, { useState } from 'react';
import { motion, useSpring, useTransform, MotionValue, useMotionValue } from 'framer-motion';

const services = [
  {
    title: "General Dentistry",
    desc: "Routine care including cleanings, fillings, and preventive treatments for the whole family.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Cosmetic Enhancements",
    desc: "Transform your smile with whitening, veneers, and aesthetic restorations tailored to you.",
    image: "https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Pediatric Care",
    desc: "Gentle dental experiences designed to make children feel safe and excited about oral health.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000"
  }
];

interface ServicesProps {
  scrollYProgress?: MotionValue<number>;
}

const Services: React.FC<ServicesProps> = ({ scrollYProgress }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

  // Fallback if scrollYProgress isn't provided (e.g., initial render)
  const fallbackScrollProgress = useMotionValue(0);
  const activeProgress = scrollYProgress || fallbackScrollProgress;

  // The "Corridor Walk" depth mapping. 
  // We map the section's active scroll range (approx 0.45 to 0.65) to a deep Z-translation of the hallway content.
  const hallwayForwardZ = useTransform(activeProgress, [0.45, 0.65], [-1000, 4000]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: (clientX / innerWidth - 0.5),
      y: (clientY / innerHeight - 0.5)
    });
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="relative w-full h-full overflow-hidden bg-white flex items-center justify-center preserve-3d"
    >
      {/* 3D Corridor Environment Container */}
      <motion.div 
        style={{ 
          translateZ: hallwayForwardZ,
          rotateX: useTransform(mouseY, [-0.5, 0.5], [1, -1]),
          rotateY: useTransform(mouseX, [-0.5, 0.5], [2, -2]),
        }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Physical Walls and Floor of the corridor */}
        {/* Far end wall to cap the hallway */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#fdfdfd] border border-neutral-100" style={{ transform: 'translate3d(0, 0, -4000px)' }} />

        {/* Ceiling Lights (Repeating rhythm) */}
        {[0, 1000, 2000, 3000].map((z) => (
          <div 
            key={z} 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-2 bg-white shadow-[0_0_50px_rgba(255,255,255,1)]"
            style={{ transform: `translate3d(0, 0, ${-z}px)` }}
          />
        ))}

        {/* Floor Lines for Depth */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-200/50" style={{ transform: 'translate3d(0, 0, -500px)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-200/30" style={{ transform: 'translate3d(0, 0, -1500px)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-200/10" style={{ transform: 'translate3d(0, 0, -2500px)' }} />

        {/* Treatment Rooms / Panels along the walk */}
        <div className="max-w-[1440px] mx-auto w-full h-full relative preserve-3d">
          
          {/* Corridor Intro Text */}
          <motion.div 
            style={{ translateZ: 200 }}
            className="absolute top-1/4 left-32 preserve-3d"
          >
            <h4 className="text-[#fb923c] font-black tracking-[0.4em] text-xs mb-6 uppercase">Path to Health</h4>
            <h2 className="text-6xl md:text-8xl font-black text-black leading-[0.9] tracking-tighter">
              Treatment <br/>Corridor.
            </h2>
          </motion.div>

          {/* Treatment Panels: Placed at specific Z-depths and alternating X-offsets */}
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              style={{ 
                // idx * -1200 creates the depth spacing between rooms
                transform: `translate3d(${idx % 2 === 0 ? '-20%' : '20%'}, 0, ${idx * -1200 - 800}px)`,
              }}
              className={`absolute top-1/2 -translate-y-1/2 w-[450px] preserve-3d`}
            >
              {/* Room Signage / Plaque */}
              <motion.div
                whileHover={{ translateZ: 100, scale: 1.05 }}
                className="bg-white p-12 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] border border-neutral-100 rounded-sm preserve-3d transition-shadow duration-500"
              >
                {/* Physical Panel Depth Effect */}
                <div className="absolute right-0 top-0 bottom-0 w-[8px] bg-neutral-100 origin-right" style={{ transform: 'rotateY(90deg)' }} />
                <div className="absolute bottom-0 left-0 right-0 h-[8px] bg-neutral-200 origin-bottom" style={{ transform: 'rotateX(-90deg)' }} />

                <div className="aspect-video overflow-hidden mb-10 rounded-sm preserve-3d">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/5 pointer-events-none" />
                </div>
                
                <h3 className="text-3xl font-black text-black mb-6 tracking-tight preserve-3d" style={{ transform: 'translateZ(30px)' }}>
                  {service.title}
                </h3>
                <p className="text-neutral-500 font-medium leading-relaxed mb-8 preserve-3d" style={{ transform: 'translateZ(15px)' }}>
                  {service.desc}
                </p>
                
                <div className="absolute top-8 right-8 text-neutral-100 font-black text-6xl -z-10 select-none opacity-50">
                  0{idx + 1}
                </div>

                {/* Soft ground shadow for the room entrance */}
                <div className="absolute -bottom-16 left-8 right-8 h-8 bg-black/[0.04] blur-3xl rounded-full -z-20" />
              </motion.div>
            </motion.div>
          ))}

        </div>
      </motion.div>

      {/* Atmospheric lighting depth overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
    </div>
  );
};

export default Services;
