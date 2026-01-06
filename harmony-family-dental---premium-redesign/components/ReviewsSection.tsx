
import React, { useState } from 'react';
import { motion, useSpring, useTransform, MotionValue, useMotionValue } from 'framer-motion';
import { REVIEWS } from '../constants';

interface ReviewsSectionProps {
  scrollYProgress?: MotionValue<number>;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ scrollYProgress }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 40, stiffness: 120 };
  const mouseX = useSpring(mousePos.x, springConfig);
  const mouseY = useSpring(mousePos.y, springConfig);

  // Initialize a fallback motion value to ensure useTransform receives a valid MotionValue
  const fallbackScrollProgress = useMotionValue(0);

  // Define the scroll range where the "Sideways Walk" occurs (aligned with App.tsx sequence)
  const wallScrollX = useTransform(
    scrollYProgress || fallbackScrollProgress,
    [0.3, 0.45],
    ["100vw", "-150vw"]
  );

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
      className="relative w-full h-full overflow-hidden bg-[#fdfdfd] flex items-center preserve-3d"
    >
      {/* 3D Waiting Room Environment */}
      <div className="absolute inset-0 z-0 bg-neutral-50 preserve-3d">
         {/* Perspective Floor */}
         <div className="absolute bottom-0 left-0 right-0 h-[35vh] bg-gradient-to-t from-neutral-200/40 to-transparent border-t border-neutral-200/50" />
         {/* Ceiling detail */}
         <div className="absolute top-0 left-0 right-0 h-1 bg-neutral-200/20" />
      </div>

      {/* The Extended Waiting Area Wall - Sideways Movement */}
      <motion.div 
        style={{ 
          x: wallScrollX,
          translateZ: -50,
          rotateY: useTransform(mouseX, [-0.5, 0.5], [-2, 2])
        }}
        className="absolute h-[65vh] w-[300vw] flex items-center px-[50vw] gap-32 preserve-3d"
      >
        {/* Physical Wall Material Texture/Lines */}
        <div className="absolute inset-y-0 left-0 w-full bg-white border-y border-neutral-100 shadow-inner -z-10" />
        
        {/* Intro Signage Plane */}
        <div className="min-w-[400px] preserve-3d">
          <motion.div
            style={{ translateZ: 100 }}
            className="preserve-3d"
          >
            <h4 className="text-[#fb923c] font-black tracking-[0.4em] text-[10px] mb-4 uppercase">Waiting Area</h4>
            <h2 className="text-6xl font-black text-black leading-[0.9] tracking-tighter">
              Patient <br/> 
              <span className="text-neutral-300">Words.</span>
            </h2>
            <div className="w-12 h-1 bg-neutral-100 mt-8" />
          </motion.div>
        </div>

        {/* The Frame Gallery */}
        {REVIEWS.map((review, idx) => (
          <ReviewFrame 
            key={review.id} 
            review={review} 
            index={idx} 
            mouseX={mouseX} 
            mouseY={mouseY} 
          />
        ))}
        
        {/* End of Wall Visual Detail */}
        <div className="min-w-[200px] h-full border-l border-neutral-200/50" />
      </motion.div>

      {/* Atmospheric Indoor Lighting Shafts */}
      <div className="absolute inset-0 pointer-events-none z-50">
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]" />
        <div className="absolute top-0 right-1/4 w-20 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-15deg]" />
      </div>
    </div>
  );
};

const ReviewFrame: React.FC<{ 
  review: any, 
  index: number, 
  mouseX: MotionValue<number>, 
  mouseY: MotionValue<number> 
}> = ({ review, index, mouseX, mouseY }) => {
  return (
    <motion.div
      style={{ 
        translateZ: useTransform(mouseY, [-0.5, 0.5], [40 + index * 5, 60 + index * 5]),
        rotateX: useTransform(mouseY, [-0.5, 0.5], [2, -2]),
        // Offset Y slightly for each to feel hand-mounted/organic
        y: index % 2 === 0 ? -20 : 20
      }}
      whileHover={{ translateZ: 120, scale: 1.02 }}
      className="relative min-w-[380px] bg-white p-12 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] border-8 border-neutral-100 rounded-sm preserve-3d transition-all duration-700"
    >
      {/* Physical Depth - Frame Sides */}
      <div className="absolute right-0 top-0 bottom-0 w-[12px] bg-neutral-200 origin-right shadow-sm" style={{ transform: 'rotateY(90deg)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-[12px] bg-neutral-300 origin-bottom shadow-sm" style={{ transform: 'rotateX(-90deg)' }} />
      
      {/* Content Plane */}
      <div className="preserve-3d" style={{ transform: 'translateZ(20px)' }}>
        {/* Static Google Stars */}
        <div className="flex gap-1 mb-8">
          {[...Array(review.rating)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-[#fb923c]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <p className="text-neutral-600 font-medium italic text-xl leading-relaxed mb-10 tracking-tight">
          "{review.text}"
        </p>

        <div className="flex items-center gap-4">
          <div className="w-6 h-[2px] bg-neutral-200" />
          <span className="font-black text-xs uppercase tracking-[0.2em] text-black">
            {review.author}
          </span>
        </div>
      </div>

      {/* Frame Mounting Shadow on Wall */}
      <div className="absolute -inset-4 bg-black/[0.03] blur-2xl -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export default ReviewsSection;
