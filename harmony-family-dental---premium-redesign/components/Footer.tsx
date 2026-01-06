
import React, { useState } from 'react';
import { motion, useSpring, useTransform, MotionValue, useMotionValue } from 'framer-motion';
import { CLINIC_NAME, COLORS } from '../constants';

interface FooterProps {
  scrollYProgress?: MotionValue<number>;
}

const Footer: React.FC<FooterProps> = ({ scrollYProgress }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

  const currentYear = new Date().getFullYear();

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
      className="relative w-full h-full overflow-hidden bg-[#f9f9f9] flex items-center justify-center preserve-3d"
    >
      {/* 3D Environment: Exit Lobby Walls and Floor */}
      <div className="absolute inset-0 z-0 preserve-3d">
        {/* Floor Plane */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-neutral-200/50 border-t border-neutral-300/20" />
        
        {/* Back Wall (The Exit Wall) */}
        <div className="absolute inset-0 bg-[#fbfbfb] shadow-inner" style={{ transform: 'translateZ(-300px)' }} />
        
        {/* Side Wall Hint (Right side) to suggest a corridor exit */}
        <div className="absolute top-0 bottom-0 right-0 w-96 bg-neutral-100 shadow-2xl origin-right" style={{ transform: 'rotateY(-90deg)' }} />
      </div>

      <div className="max-w-[1440px] w-full px-6 md:px-24 flex flex-col justify-center preserve-3d">
        
        {/* Main 3D Info Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end preserve-3d">
          
          {/* LEFT: Large Clinic Mission Panel */}
          <motion.div 
            style={{ 
              translateZ: 100,
              x: useTransform(mouseX, [-0.5, 0.5], [40, -40]),
              y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
            }}
            className="lg:col-span-6 preserve-3d"
          >
            <div className="bg-white p-16 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border-l-[12px] border-[#fb923c] rounded-sm preserve-3d">
              {/* Physical Depth detail */}
              <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-neutral-200 origin-bottom" style={{ transform: 'rotateX(-90deg)' }} />
              <div className="absolute right-0 top-0 bottom-0 w-[6px] bg-neutral-100 origin-right" style={{ transform: 'rotateY(90deg)' }} />

              <h3 className="text-4xl font-black text-black mb-8 tracking-tighter uppercase">{CLINIC_NAME}</h3>
              <p className="text-neutral-500 font-medium leading-relaxed max-w-md mb-12 text-lg">
                Providing modern dental solutions with a touch of harmony. Your smile is our greatest achievement.
              </p>
              
              {/* Embossed Social Links */}
              <div className="flex gap-4">
                {['Facebook', 'Instagram', 'LinkedIn'].map(social => (
                  <motion.a 
                    key={social} 
                    href="#" 
                    whileHover={{ 
                      translateZ: 30,
                      backgroundColor: '#fb923c',
                      color: '#ffffff',
                      boxShadow: '0 20px 40px rgba(251,146,60,0.2)'
                    }}
                    className="w-14 h-14 rounded-sm bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-400 shadow-inner transition-all duration-300"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-current rounded-sm opacity-80" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CENTER: Direct Contact Signage */}
          <motion.div 
            style={{ 
              translateZ: 50,
              x: useTransform(mouseX, [-0.5, 0.5], [20, -20]),
            }}
            className="lg:col-span-3 pb-8 preserve-3d"
          >
            <div className="pl-10 border-l-2 border-neutral-200 preserve-3d" style={{ transform: 'translateZ(20px)' }}>
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300 mb-10">Sign-off</h4>
              <address className="not-italic space-y-10">
                <p className="text-black font-semibold leading-relaxed text-xl">
                  123 Dental Suite Way<br />
                  Harmony Heights, NY 10012
                </p>
                <div className="space-y-4">
                  <a href="tel:+15551234567" className="block text-black font-black text-lg hover:text-[#fb923c] transition-colors">+1 (555) 123-4567</a>
                  <a href="mailto:care@harmonydental.com" className="block text-black font-black text-lg hover:text-[#fb923c] transition-colors">care@harmonydental.com</a>
                </div>
              </address>
            </div>
          </motion.div>

          {/* RIGHT: Hours Notice Board */}
          <motion.div 
            style={{ 
              translateZ: 150,
              x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]),
              rotateY: -5,
            }}
            className="lg:col-span-3 preserve-3d"
          >
            <div className="bg-neutral-50 p-12 border border-neutral-200 rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.05)] relative overflow-hidden preserve-3d">
              {/* Panel Depth Sides */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-neutral-300 origin-left" style={{ transform: 'rotateY(-90deg)' }} />
              <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-neutral-300 origin-bottom" style={{ transform: 'rotateX(-90deg)' }} />

              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-10">Clinic Hours</h4>
              <ul className="space-y-6 preserve-3d" style={{ transform: 'translateZ(20px)' }}>
                <li className="flex justify-between items-center border-b border-neutral-200 pb-5">
                  <span className="text-neutral-500 font-bold uppercase tracking-widest text-[10px]">Mon - Fri</span> 
                  <span className="text-black font-black">9am - 6pm</span>
                </li>
                <li className="flex justify-between items-center border-b border-neutral-200 pb-5">
                  <span className="text-neutral-500 font-bold uppercase tracking-widest text-[10px]">Saturday</span> 
                  <span className="text-black font-black">10am - 4pm</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-neutral-500 font-bold uppercase tracking-widest text-[10px]">Sunday</span> 
                  <span className="text-[#fb923c] font-black uppercase">Closed</span>
                </li>
              </ul>
              
              {/* Engraved Watermark Logo */}
              <div className="absolute -bottom-10 -right-10 opacity-[0.05] rotate-12 pointer-events-none">
                <svg className="w-40 h-40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                </svg>
              </div>
            </div>
          </motion.div>

        </div>

        {/* BOTTOM: Legal & Copyright Typography (Floor Level) */}
        <motion.div 
          style={{ translateZ: 300, y: 100 }}
          className="mt-32 pt-16 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 preserve-3d"
        >
          <p>© {currentYear} Harmony Family Dental Clinic. All rights reserved.</p>
          <div className="flex gap-16">
            <motion.a whileHover={{ translateZ: 20, color: '#000' }} href="#" className="transition-colors">Privacy Policy</motion.a>
            <motion.a whileHover={{ translateZ: 20, color: '#000' }} href="#" className="transition-colors">Terms of Service</motion.a>
          </div>
        </motion.div>
      </div>

      {/* Atmospheric Reassuring Exit Glow */}
      <div className="absolute inset-0 pointer-events-none z-[100] opacity-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white shadow-[0_0_300px_150px_rgba(255,255,255,0.8)]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fb923c]/10 to-transparent" />
      </div>
    </div>
  );
};

export default Footer;
