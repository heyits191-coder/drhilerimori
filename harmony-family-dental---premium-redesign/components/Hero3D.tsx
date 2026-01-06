
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { HERO_TITLE, HERO_SUBTITLE, COLORS, CLINIC_NAME } from '../constants';

const Hero3D: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

  // Cinematic entry animation state
  const [isEntered, setIsEntered] = useState(false);
  
  useEffect(() => {
    // Simulate camera moving forward as page loads
    const timer = setTimeout(() => setIsEntered(true), 100);
    return () => clearTimeout(timer);
  }, []);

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
      {/* 
        3D SPATIAL LAYOUT:
        Layer A: Clinic Background (Z: -1000px)
        Layer B: Floating Branding (Z: -500px)
        Layer C: Main Title (Z: 0px)
        Layer D: Subtitle (Z: 200px)
        Layer E: CTA Button (Z: 400px)
      */}

      {/* Layer A: Background Clinic Reception Area */}
      <motion.div 
        initial={{ translateZ: -1500, opacity: 0 }}
        animate={{ 
          translateZ: isEntered ? -1000 : -1200, 
          opacity: 1 
        }}
        transition={{ duration: 4, ease: [0.16, 1, 0.3, 1] }}
        style={{ 
          x: useTransform(mouseX, [-0.5, 0.5], [-50, 50]),
          y: useTransform(mouseY, [-0.5, 0.5], [-40, 40]),
        }}
        className="absolute inset-0 z-0 origin-center preserve-3d"
      >
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
          alt="Clinic Reception Area" 
          className="w-full h-full object-cover select-none brightness-[0.85] contrast-[1.05]"
        />
        {/* Soft atmospheric clinic lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-black/10" />
      </motion.div>

      {/* Layer B: Floating Wall Signage (Branding) */}
      <motion.div
        initial={{ translateZ: -800, opacity: 0 }}
        animate={{ 
          translateZ: isEntered ? -500 : -600,
          opacity: 1 
        }}
        transition={{ duration: 3.5, delay: 0.5 }}
        style={{ 
          x: useTransform(mouseX, [-0.5, 0.5], [30, -30]),
          y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
        }}
        className="absolute top-24 left-24 hidden lg:block preserve-3d"
      >
        <div className="bg-white/80 backdrop-blur-md px-8 py-4 border-l-4 border-[#fb923c] shadow-lg">
          <span className="text-[11px] font-black tracking-[0.5em] text-black uppercase block">
            {CLINIC_NAME}
          </span>
          <span className="text-[9px] font-bold tracking-[0.3em] text-neutral-400 uppercase mt-1 block">
            Harmony Dental
          </span>
        </div>
      </motion.div>

      {/* Main Spatial Container for Hero Text & CTA */}
      <div className="relative z-20 w-full max-w-[1440px] px-6 md:px-32 text-center lg:text-left preserve-3d">
        
        {/* Layer C: HERO_TITLE Plane */}
        <motion.div
          initial={{ translateZ: -200, opacity: 0 }}
          animate={{ 
            translateZ: isEntered ? 0 : -100,
            opacity: 1 
          }}
          transition={{ duration: 3, delay: 1 }}
          style={{ 
            x: useTransform(mouseX, [-0.5, 0.5], [100, -100]),
            y: useTransform(mouseY, [-0.5, 0.5], [50, -50]),
          }}
          className="preserve-3d mb-8"
        >
          <h1 
            className="text-7xl md:text-[10rem] font-black text-black leading-[0.85] tracking-tighter select-none text-depth"
            style={{ 
               transform: 'translateZ(100px)' // Inner 3D lift
            }}
          >
            {HERO_TITLE.split(' ').map((word, i) => (
              <span key={i} className={i === 2 ? 'text-neutral-300' : ''}>{word} </span>
            ))}
          </h1>
        </motion.div>

        {/* Layer D: HERO_SUBTITLE Plane */}
        <motion.div
          initial={{ translateZ: 100, opacity: 0 }}
          animate={{ 
            translateZ: isEntered ? 200 : 150,
            opacity: 1 
          }}
          transition={{ duration: 2.5, delay: 1.5 }}
          style={{ 
            x: useTransform(mouseX, [-0.5, 0.5], [60, -60]),
            y: useTransform(mouseY, [-0.5, 0.5], [30, -30]),
          }}
          className="preserve-3d mb-16"
        >
          <p className="text-xl md:text-3xl text-neutral-500 font-semibold max-w-xl leading-relaxed mx-auto lg:mx-0 drop-shadow-sm">
            {HERO_SUBTITLE}
          </p>
        </motion.div>

        {/* Layer E: PHYSICAL CTA Plane */}
        <motion.div
          initial={{ translateZ: 300, opacity: 0, rotateX: 15 }}
          animate={{ 
            translateZ: isEntered ? 400 : 350,
            opacity: 1,
            rotateX: 0
          }}
          transition={{ duration: 2, delay: 2 }}
          style={{ 
            x: useTransform(mouseX, [-0.5, 0.5], [40, -40]),
            y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
          }}
          className="preserve-3d inline-block"
        >
          <motion.button 
            whileHover={{ 
              translateZ: 80,
              scale: 1.05,
              backgroundColor: "#ea580c",
              boxShadow: "0 50px 100px rgba(0,0,0,0.15)"
            }}
            whileTap={{ translateZ: -20, scale: 0.95 }}
            className="group relative px-20 py-10 bg-[#fb923c] text-white font-black text-2xl uppercase tracking-[0.2em] rounded-sm shadow-[0_30px_60px_-15px_rgba(251,146,60,0.4)] transition-all duration-500"
          >
            <div className="relative z-10 flex items-center gap-6">
              <span>Book Appointment</span>
              <motion.svg 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </div>
            {/* Subtle physical texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/p6.png')] opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none" />
          </motion.button>
          
          {/* Real Depth Shadow */}
          <div className="absolute -bottom-12 left-8 right-8 h-6 bg-black/10 blur-2xl rounded-full -z-10 transform -rotateX-[60deg]" />
        </motion.div>

      </div>

      {/* Atmospheric Dust Particles (Foreground Volumetric Effect) */}
      <div className="absolute inset-0 pointer-events-none z-[100] opacity-20">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')]"
        />
      </div>

      {/* Decorative Floor Plane Hint */}
      <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-neutral-50/50 to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default Hero3D;
