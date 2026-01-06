
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { CLINIC_NAME, Icons, COLORS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5),
        y: (e.clientY / window.innerHeight - 0.5)
      });
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      // Fixed: Property 'removeMouseMove' does not exist on type 'Window'. Correct method is removeEventListener.
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const treatments = [
    "General Dentistry",
    "Cosmetic Enhancements",
    "Pediatric Care",
    "Orthodontics",
    "Dental Implants",
    "Emergency Care"
  ];

  const menuItems = ['Home', 'Treatments', 'About', 'Contact', 'Blog'];

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] perspective-container pointer-events-none">
      {/* 3D HUD Wrapper - Locked to Camera but with Depth */}
      <motion.nav 
        style={{
          rotateY: useTransform(mouseX, [-0.5, 0.5], [-2, 2]),
          rotateX: useTransform(mouseY, [-0.5, 0.5], [2, -2]),
        }}
        className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 flex items-center justify-between preserve-3d pointer-events-auto"
      >
        {/* Brand Signage Plane (Z: 20px) */}
        <motion.div 
          // Updated z to translateZ for TypeScript compatibility
          style={{ translateZ: 20 }}
          className="preserve-3d cursor-pointer"
        >
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-black uppercase select-none text-depth">
              {CLINIC_NAME}
            </span>
            <div className="h-[2px] w-8 bg-[#fb923c] mt-1 shadow-sm" />
          </div>
        </motion.div>

        {/* Spatial Navigation Group (Z: 50px) */}
        <div className="hidden lg:flex items-center gap-12 preserve-3d" style={{ transform: 'translateZ(50px)' }}>
          {menuItems.map((item) => (
            <div
              key={item}
              className="relative group preserve-3d"
              onMouseEnter={() => item === 'Treatments' && setIsTreatmentsOpen(true)}
              onMouseLeave={() => item === 'Treatments' && setIsTreatmentsOpen(false)}
            >
              {/* Individual Nav Plane */}
              <motion.button
                onClick={() => setActiveItem(item)}
                // Updated z to translateZ for TypeScript compatibility
                whileHover={{ translateZ: 30 }}
                className={`relative text-[12px] font-black uppercase tracking-[0.3em] px-4 py-2 transition-colors duration-500 preserve-3d ${
                  activeItem === item ? 'text-[#fb923c]' : 'text-black/60 hover:text-black'
                }`}
              >
                {item}
                
                {/* 3D Underline Strip */}
                {activeItem === item && (
                  <motion.div
                    layoutId="spatialUnderline"
                    className="absolute -bottom-1 left-4 right-4 h-[3px] bg-[#fb923c] rounded-full shadow-[0_5px_15px_rgba(251,146,60,0.3)]"
                    // Updated z to translateZ for TypeScript compatibility
                    style={{ translateZ: 10 }}
                  />
                )}

                {/* Depth shadow for the text */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 blur-sm pointer-events-none translate-y-2 translate-x-1" style={{ transform: 'translateZ(-10px)' }}>
                  <span className="text-black">{item}</span>
                </div>
              </motion.button>

              {/* 3D Directory Board Dropdown (Treatments) */}
              <AnimatePresence>
                {item === 'Treatments' && isTreatmentsOpen && (
                  <motion.div
                    // Updated z to translateZ for TypeScript compatibility in initial, animate, exit
                    initial={{ opacity: 0, translateZ: 20, rotateX: -10 }}
                    animate={{ opacity: 1, translateZ: 80, rotateX: 0 }}
                    exit={{ opacity: 0, translateZ: 20, rotateX: -10 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-72 bg-white shadow-[0_50px_100px_rgba(0,0,0,0.1)] border border-neutral-100 p-2 preserve-3d"
                  >
                    {/* Signage board visual details */}
                    <div className="absolute inset-0 bg-white shadow-inner pointer-events-none" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#fb923c]/20" />
                    
                    <div className="relative flex flex-col gap-1 preserve-3d">
                      {treatments.map((treatment, idx) => (
                        <motion.a
                          key={treatment}
                          href="#"
                          // Updated z to translateZ for TypeScript compatibility
                          whileHover={{ translateZ: 15, x: 5, backgroundColor: '#fcfcfc', color: '#fb923c' }}
                          className="px-6 py-4 text-[11px] font-bold text-neutral-500 uppercase tracking-widest transition-all rounded-sm preserve-3d"
                        >
                          {treatment}
                          <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-neutral-50" />
                        </motion.a>
                      ))}
                    </div>

                    {/* Physical Detail: Board Side Profile */}
                    <div className="absolute left-full top-[10%] bottom-[10%] w-[4px] bg-neutral-100 shadow-sm" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Action Controls Plane (Z: 30px) */}
        <div className="flex items-center gap-8 preserve-3d" style={{ transform: 'translateZ(30px)' }}>
          {/* Embossed Social Links */}
          <div className="hidden xl:flex items-center gap-5">
            {Object.entries(Icons).filter(([key]) => key !== 'Calendar').map(([key, IconComponent]) => (
              <motion.a
                key={key}
                href="#"
                // Updated z to translateZ for TypeScript compatibility
                whileHover={{ translateZ: 20, color: COLORS.accent }}
                className="text-neutral-300 transition-colors"
              >
                <IconComponent />
              </motion.a>
            ))}
          </div>

          <motion.button
            whileHover={{ 
              // Updated z to translateZ for TypeScript compatibility
              translateZ: 40,
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              backgroundColor: "#000",
              color: "#fff"
            }}
            // Updated z to translateZ for TypeScript compatibility
            whileTap={{ translateZ: -5 }}
            className="px-8 py-3 bg-white border-2 border-black text-black font-black text-[10px] uppercase tracking-[0.3em] rounded-sm transition-all duration-500"
          >
            Portal
          </motion.button>
        </div>
      </motion.nav>

      {/* Global Spatial Lighting Hint for HUD */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/20 to-transparent pointer-events-none -z-10" />
    </div>
  );
};

export default Navbar;
