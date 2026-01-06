
import React, { useState } from 'react';
import { motion, useSpring, useTransform, MotionValue, useMotionValue } from 'framer-motion';
import { COLORS } from '../constants';

interface ContactSectionProps {
  scrollYProgress?: MotionValue<number>;
}

const ContactSection: React.FC<ContactSectionProps> = ({ scrollYProgress }) => {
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
      {/* 3D Reception Room Environment */}
      <div className="absolute inset-0 z-0 preserve-3d">
        {/* Back Wall */}
        <div className="absolute inset-0 bg-[#f9f9f9] shadow-inner" style={{ transform: 'translateZ(-500px)' }}>
          {/* Clinic Brand Accent on Back Wall */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-neutral-100/50 skew-x-[-10deg] translate-x-20" />
        </div>
        
        {/* Ceiling structure */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-neutral-200/20" />
      </div>

      {/* THE RECEPTION DESK SURFACE */}
      <motion.div 
        style={{ 
          rotateX: 75,
          y: "35vh",
          translateZ: 0,
        }}
        className="absolute bottom-0 w-[150vw] h-[100vh] bg-white border-t border-neutral-200 shadow-[0_-50px_100px_rgba(0,0,0,0.05)] preserve-3d flex items-start justify-center pt-20"
      >
        {/* Desk Material / Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8),rgba(240,240,240,0.5))] opacity-40 pointer-events-none" />
        
        {/* Desk Depth Edge (Thickness) */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-neutral-100 origin-top shadow-md" style={{ transform: 'rotateX(-90deg)' }} />
      </motion.div>

      <div className="max-w-[1440px] w-full px-6 md:px-24 flex items-center justify-between preserve-3d z-10">
        
        {/* LEFT SIDE: Wall-Mounted Interaction Area */}
        <div className="w-full lg:w-5/12 space-y-20 preserve-3d">
          
          {/* CONTACT INFORMATION BOARD */}
          <motion.div 
            style={{ 
              translateZ: -100,
              x: useTransform(mouseX, [-0.5, 0.5], [30, -30]),
            }}
            className="preserve-3d"
          >
            <div className="mb-12">
              <h4 className="text-[#fb923c] font-black tracking-[0.4em] text-[10px] mb-6 uppercase">Reception Desk</h4>
              <h2 className="text-6xl md:text-8xl font-black text-black leading-none tracking-tighter mb-8">
                Ready to <br/>
                <span className="text-neutral-300">Assist.</span>
              </h2>
              <p className="text-neutral-500 font-medium leading-relaxed max-w-sm">
                Our front office team is ready to welcome you. Fill out the request form or use our direct contact lines below.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 border-l border-neutral-200 pl-8 preserve-3d">
              <div className="space-y-4 preserve-3d" style={{ transform: 'translateZ(20px)' }}>
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Our Location</span>
                <address className="not-italic text-black font-semibold leading-relaxed">
                  123 Dental Suite Way<br />
                  Harmony Heights, NY 10012
                </address>
              </div>
              <div className="space-y-4 preserve-3d" style={{ transform: 'translateZ(20px)' }}>
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Direct Lines</span>
                <div className="flex flex-col gap-1">
                  <a href="tel:+15551234567" className="text-black font-bold hover:text-[#fb923c] transition-colors">+1 (555) 123-4567</a>
                  <a href="mailto:care@harmonydental.com" className="text-black font-bold hover:text-[#fb923c] transition-colors">care@harmonydental.com</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MOUNTED DIGITAL SCREEN (MAP) */}
          <motion.div 
            style={{ 
              translateZ: -200,
              x: useTransform(mouseX, [-0.5, 0.5], [20, -20]),
              rotateY: 10
            }}
            className="aspect-video w-full bg-neutral-900 rounded-sm overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.2)] border-8 border-neutral-100 relative grayscale-[0.5] hover:grayscale-0 transition-all duration-700 preserve-3d"
          >
             {/* Digital Bezel Effect */}
             <div className="absolute inset-0 border border-white/5 pointer-events-none z-10" />
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1692812345678!5m2!1sen!2sus" 
                className="absolute inset-0 w-full h-full border-0 opacity-80"
                allowFullScreen={true}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* RIGHT SIDE: PHYSICAL CLIPBOARD FORM ON DESK */}
        <div className="w-full lg:w-6/12 flex justify-center lg:justify-end preserve-3d pt-32">
          <motion.div
            style={{ 
              translateZ: 250,
              rotateX: useTransform(mouseY, [-0.5, 0.5], [10, -5]),
              rotateY: useTransform(mouseX, [-0.5, 0.5], [-15, 10]),
              y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
            }}
            className="w-full max-w-xl bg-white p-12 md:p-16 shadow-[0_50px_120px_-20px_rgba(0,0,0,0.15)] border-t-[12px] border-neutral-100 rounded-sm relative preserve-3d"
          >
            {/* Physical Clipboard Depth Detail (Sides) */}
            <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-neutral-200" style={{ transform: 'rotateY(-90deg)', transformOrigin: 'left' }} />
            <div className="absolute right-0 top-0 bottom-0 w-[6px] bg-neutral-200" style={{ transform: 'rotateY(90deg)', transformOrigin: 'right' }} />
            <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-neutral-300 shadow-inner" style={{ transform: 'rotateX(-90deg)', transformOrigin: 'bottom' }} />

            {/* Clipboard Header / Clip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-16 bg-neutral-200 rounded-t-xl border border-neutral-300 shadow-md flex items-center justify-center" style={{ transform: 'translateZ(20px)' }}>
              <div className="w-20 h-1.5 bg-neutral-400 rounded-full" />
              <div className="absolute -bottom-1 left-4 right-4 h-1 bg-neutral-300/50" />
            </div>

            <div className="relative z-10 preserve-3d">
              <h3 className="text-4xl font-black text-black mb-12 tracking-tight">
                Appointment <br/>Request.
              </h3>
              
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">Full Name</label>
                    <div className="relative group">
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-neutral-50 border border-neutral-200/50 p-5 text-black font-bold focus:outline-none focus:border-[#fb923c] transition-all rounded-sm shadow-inner" 
                      />
                      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#fb923c] group-focus-within:w-full transition-all duration-500" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">Email Address</label>
                    <div className="relative group">
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full bg-neutral-50 border border-neutral-200/50 p-5 text-black font-bold focus:outline-none focus:border-[#fb923c] transition-all rounded-sm shadow-inner" 
                      />
                      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#fb923c] group-focus-within:w-full transition-all duration-500" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">Consultation Concern</label>
                  <div className="relative group">
                    <textarea 
                      rows={4} 
                      placeholder="Tell us about your dental concern..." 
                      className="w-full bg-neutral-50 border border-neutral-200/50 p-5 text-black font-bold focus:outline-none focus:border-[#fb923c] transition-all rounded-sm shadow-inner resize-none" 
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#fb923c] group-focus-within:w-full transition-all duration-500" />
                  </div>
                </div>

                <motion.button
                  whileHover={{ translateZ: 50, scale: 1.02, backgroundColor: '#ea580c' }}
                  whileTap={{ translateZ: -10, scale: 0.98 }}
                  className="w-full py-6 text-white font-black text-xl tracking-widest uppercase rounded-sm shadow-[0_25px_50px_-12px_rgba(251,146,60,0.3)] transition-all duration-300 preserve-3d"
                  style={{ backgroundColor: COLORS.accent }}
                >
                  <span className="relative z-10">Confirm Request</span>
                </motion.button>
              </form>
            </div>

            {/* Reflection / Desk Shadow */}
            <div className="absolute -bottom-24 left-10 right-10 h-16 bg-black/[0.06] blur-3xl rounded-full -z-10" />
          </motion.div>
        </div>

      </div>

      {/* Atmospheric Reception Lighting Flares */}
      <div className="absolute inset-0 pointer-events-none z-[100]">
        <div className="absolute top-0 right-1/3 w-px h-full bg-white shadow-[0_0_250px_100px_rgba(255,255,255,0.6)] opacity-40" />
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-white/10 via-transparent to-transparent opacity-20" />
      </div>
    </div>
  );
};

export default ContactSection;
