
import React, { useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const AboutSection: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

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
      className="relative w-full h-full overflow-hidden bg-[#fdfdfd] flex items-center justify-center preserve-3d"
    >
      {/* 
        3D ROOM LAYOUT:
        Layer 1: Back Wall (Z: -800px)
        Layer 2: Wall Mounted Frames (Z: -780px)
        Layer 3: Doctor Plane (Z: -400px)
        Layer 4: Info Board (Z: 0px)
        Layer 5: Side Furniture/Wall Hints (Z: 200px)
      */}

      {/* Layer 1 & 2: Back Wall & Mounted Credentials */}
      <motion.div 
        style={{ 
          z: -800,
          x: useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
          y: useTransform(mouseY, [-0.5, 0.5], [-15, 15]),
        }}
        className="absolute inset-0 z-0 flex items-center justify-center preserve-3d"
      >
        {/* Wall Texture */}
        <div className="absolute inset-0 bg-neutral-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-neutral-200/40" />
        
        {/* Physical Wall Molding Detail */}
        <div className="absolute top-1/3 left-0 right-0 h-1 bg-neutral-200/30 shadow-[0_2px_10px_rgba(0,0,0,0.02)]" />

        {/* Mounted Certificates (The Frames) */}
        <div className="absolute top-1/4 right-1/4 flex gap-8 preserve-3d">
          {[1, 2].map((i) => (
            <motion.div 
              key={i}
              style={{ z: 20 }}
              className="w-48 h-64 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] border-[8px] border-neutral-100 p-4 preserve-3d"
            >
               <div className="w-full h-full bg-neutral-50 border border-neutral-200 flex flex-col items-center justify-center p-4">
                  <div className="w-12 h-12 border-2 border-neutral-200 rounded-full mb-4 opacity-20" />
                  <div className="w-full h-1 bg-neutral-200 mb-2 opacity-20" />
                  <div className="w-2/3 h-1 bg-neutral-200 opacity-20" />
               </div>
               {/* Frame Thickness */}
               <div className="absolute right-0 top-0 bottom-0 w-[4px] bg-neutral-200 origin-right" style={{ transform: 'rotateY(90deg)' }} />
               <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-neutral-200 origin-bottom" style={{ transform: 'rotateX(-90deg)' }} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Layer 3: Dr. Hileri Mori Plane */}
      <motion.div
        style={{ 
          z: -400,
          x: useTransform(mouseX, [-0.5, 0.5], [60, -60]),
          y: useTransform(mouseY, [-0.5, 0.5], [30, -30]),
        }}
        className="absolute left-[10%] bottom-0 w-[45%] h-[90%] flex items-end preserve-3d"
      >
        <div className="relative w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=1000" 
            alt="Dr. Hileri Mori"
            className="w-full h-full object-cover object-top grayscale-[0.1] contrast-[1.05]"
            style={{ maskImage: 'linear-gradient(to top, transparent 5%, black 25%)' }}
          />
          {/* Subtle light hit on the doctor */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />
        </div>
        
        {/* Shadow cast on the wall behind doctor */}
        <div className="absolute -bottom-10 left-10 right-10 h-20 bg-black/10 blur-3xl -z-10 rounded-full" />
      </motion.div>

      {/* Layer 4: Information Board Plane */}
      <div className="relative z-20 w-full max-w-[1440px] px-6 md:px-32 flex justify-end preserve-3d">
        <motion.div
          style={{ 
            z: 0,
            x: useTransform(mouseX, [-0.5, 0.5], [100, -100]),
            y: useTransform(mouseY, [-0.5, 0.5], [50, -50]),
          }}
          className="w-full lg:w-3/5 bg-white p-12 md:p-20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-neutral-100 rounded-sm preserve-3d"
        >
          {/* Signage Detail */}
          <div className="absolute top-0 left-0 w-2 h-full bg-[#fb923c]/20" />

          <h4 className="text-[#fb923c] font-black tracking-[0.4em] text-xs mb-8 uppercase">
            Clinic Consultation
          </h4>
          <h2 className="text-5xl md:text-7xl font-black text-black mb-10 leading-[0.9] tracking-tighter">
            Dr. Hileri Mori, <br/>
            <span className="text-neutral-300">Principal Dentist</span>
          </h2>
          
          <div className="space-y-10 text-neutral-600 leading-relaxed text-xl font-medium max-w-2xl">
            <p>
              With over a decade of experience, Dr. Hileri Mori is committed to providing dental care that goes beyond just clinical results. 
              Her philosophy is rooted in the belief that a visit to the dentist should be a calm, reassuring experience.
            </p>
            <p>
              At Harmony Family Dental, we treat every patient like part of our own family. We listen, we understand, and we tailor our treatments 
              to align with your lifestyle and comfort levels.
            </p>
          </div>

          {/* Wall-Style Plaque Stats */}
          <div className="mt-16 pt-12 border-t border-neutral-100 grid grid-cols-2 gap-16 preserve-3d">
            <div className="relative">
              <span className="block text-5xl font-black text-black tracking-tighter">10+</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#fb923c] font-black mt-2 block">Years of Experience</span>
              <div className="absolute -bottom-4 left-0 w-16 h-[2px] bg-neutral-100" />
            </div>
            <div className="relative">
              <span className="block text-5xl font-black text-black tracking-tighter">5k+</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#fb923c] font-black mt-2 block">Happy Patients</span>
              <div className="absolute -bottom-4 left-0 w-16 h-[2px] bg-neutral-100" />
            </div>
          </div>
          
          {/* 3D Depth Detail (Board thickness) */}
          <div className="absolute right-0 top-0 bottom-0 w-[4px] bg-neutral-100 origin-right shadow-sm" style={{ transform: 'rotateY(90deg)' }} />
        </motion.div>
      </div>

      {/* Layer 5: Ceiling/Floor Atmosphere (Room Boundaries) */}
      <div className="absolute top-0 left-0 right-0 h-[20vh] bg-gradient-to-b from-neutral-200/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[20vh] bg-gradient-to-t from-neutral-200/20 to-transparent pointer-events-none" />
      
      {/* Light Shaft Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white shadow-[0_0_100px_50px_rgba(255,255,255,0.8)] rotate-12" />
      </div>
    </div>
  );
};

export default AboutSection;
