
import React, { useState } from 'react';
import { motion, useSpring, useTransform, MotionValue, useMotionValue } from 'framer-motion';

const youtubeVideos = [
  {
    id: "yt1",
    title: "Understanding Root Canal Therapy",
    description: "Dr. Hileri explains the process of saving a damaged tooth through painless root canal treatment.",
    thumbnail: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    url: "#"
  },
  {
    id: "yt2",
    title: "Post-Treatment Dental Care",
    description: "Essential tips for maintaining your smile after surgery or cosmetic enhancements.",
    thumbnail: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000",
    url: "#"
  }
];

const instagramPosts = [
  {
    id: "ig1",
    image: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=600",
    caption: "A bright morning at the clinic! Ready to bring smiles to life today. #HarmonyDental"
  },
  {
    id: "ig2",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    caption: "Teaching our youngest patients the art of brushing. #PediatricCare"
  }
];

interface SocialSectionProps {
  scrollYProgress?: MotionValue<number>;
}

const SocialSection: React.FC<SocialSectionProps> = ({ scrollYProgress }) => {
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
      className="relative w-full h-full overflow-hidden bg-neutral-50 flex items-center justify-center preserve-3d"
    >
      {/* 3D Room Environment (Walls, Floor, Ceiling) */}
      <div className="absolute inset-0 z-0 preserve-3d">
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-neutral-200/40 border-t border-neutral-300/30" />
        {/* Back Wall */}
        <div className="absolute inset-0 bg-[#fbfbfb] shadow-inner" style={{ transform: 'translateZ(-200px)' }} />
        {/* Side Wall Hint (Left) */}
        <div className="absolute top-0 bottom-0 left-0 w-64 bg-neutral-100 shadow-xl origin-left" style={{ transform: 'rotateY(90deg)' }} />
      </div>

      <div className="max-w-[1440px] w-full px-6 md:px-24 preserve-3d">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start preserve-3d">
          
          {/* Section Header - Recessed Plate */}
          <motion.div 
            style={{ 
              translateZ: 50,
              x: useTransform(mouseX, [-0.5, 0.5], [40, -40]),
              y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
            }}
            className="lg:col-span-12 mb-12 preserve-3d"
          >
            <h4 className="text-[#fb923c] font-black tracking-[0.4em] text-[10px] mb-4 uppercase">Patient Education</h4>
            <h2 className="text-6xl md:text-8xl font-black text-black leading-none tracking-tighter">
              The Hub for <br/> 
              <span className="text-neutral-300">Smile Wisdom.</span>
            </h2>
          </motion.div>

          {/* YouTube Screen Wall */}
          <div className="lg:col-span-7 space-y-16 preserve-3d">
            {youtubeVideos.map((video, idx) => (
              <motion.div
                key={video.id}
                style={{ 
                  translateZ: 100,
                  x: useTransform(mouseX, [-0.5, 0.5], [20, -20]),
                }}
                className="group relative preserve-3d"
              >
                {/* Physical Monitor Housing */}
                <motion.div
                  whileHover={{ translateZ: 130, scale: 1.01 }}
                  whileTap={{ translateZ: 80 }}
                  className="relative aspect-video rounded-sm overflow-hidden bg-black shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border-[12px] border-neutral-100 transition-all duration-500 preserve-3d"
                >
                  {/* Screen Content */}
                  <div className="w-full h-full relative overflow-hidden">
                    <img src={video.thumbnail} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    {/* Play Button Interface */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 bg-white/95 text-black rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#fb923c] group-hover:text-white transition-all duration-300">
                        <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                    </div>
                  </div>

                  {/* Physical Bezel Depth */}
                  <div className="absolute right-0 top-0 bottom-0 w-[6px] bg-neutral-200" style={{ transform: 'rotateY(90deg)', transformOrigin: 'right' }} />
                  <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-neutral-300" style={{ transform: 'rotateX(-90deg)', transformOrigin: 'bottom' }} />

                  {/* Screen Glow onto Wall */}
                  <div className="absolute -inset-10 bg-[#fb923c]/5 blur-[60px] -z-10 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                
                {/* Information Plate beside the monitor */}
                <div className="mt-8 pl-4 border-l-2 border-neutral-200 preserve-3d" style={{ transform: 'translateZ(20px)' }}>
                  <h4 className="text-2xl font-black text-black mb-3">{video.title}</h4>
                  <p className="text-neutral-500 font-medium leading-relaxed max-w-lg">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Instagram Frame Gallery */}
          <div className="lg:col-span-5 space-y-12 preserve-3d">
            <div className="mb-10 pl-6 border-l-2 border-[#fb923c]/30">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Community Gallery</span>
            </div>
            
            {instagramPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                style={{ 
                  translateZ: 150,
                  x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]),
                  y: useTransform(mouseY, [-0.5, 0.5], [-15, 15]),
                }}
                className="bg-white p-8 shadow-[0_30px_60px_rgba(0,0,0,0.05)] border-[8px] border-neutral-100 rounded-sm preserve-3d"
              >
                {/* Physical Frame Depth */}
                <div className="absolute left-full top-0 bottom-0 w-[4px] bg-neutral-200" style={{ transform: 'rotateY(90deg)', transformOrigin: 'left' }} />
                <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-neutral-200" style={{ transform: 'rotateX(-90deg)', transformOrigin: 'bottom' }} />

                <div className="preserve-3d" style={{ transform: 'translateZ(20px)' }}>
                  <img src={post.image} className="w-full aspect-square object-cover mb-6 rounded-sm grayscale-[0.3] hover:grayscale-0 transition-all duration-700 shadow-inner" />
                  <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-widest leading-relaxed">
                    <span className="text-[#fb923c] mr-2">@harmonydental</span>
                    {post.caption}
                  </p>
                </div>

                {/* Frame Shadow on Wall */}
                <div className="absolute -bottom-8 left-8 right-8 h-8 bg-black/[0.03] blur-2xl rounded-full -z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Atmospheric Ambient Light Shafts from ceiling */}
      <div className="absolute inset-0 pointer-events-none z-[100] opacity-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white shadow-[0_0_200px_100px_rgba(255,255,255,1)]" />
      </div>
    </div>
  );
};

export default SocialSection;
