
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import Services from './components/Services';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a deep scroll space to map camera movement
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Camera depth mapping: -18000px total travel for a spacious clinic feel
  const zTranslation = useTransform(scrollYProgress, [0, 1], [0, 18000]);
  const smoothZ = useSpring(zTranslation, { stiffness: 40, damping: 20 });

  // Navigation logic: jump to specific Z-depths (Reordered to follow the user's clinic journey)
  const jumpToDepth = (index: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    // Map navigation points to the new sequence
    const targets = [0, 0.15, 0.35, 0.55, 0.75, 0.88, 1]; 
    window.scrollTo({
      top: targets[index] * totalHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div ref={containerRef} className="relative h-[1200vh] bg-[#fcfcfc]">
      <Navbar />
      
      {/* 3D Viewport Wrapper */}
      <div className="fixed inset-0 overflow-hidden perspective-container">
        {/* The "Clinic Path" - All sections live on this stage */}
        <motion.div 
          style={{ translateZ: smoothZ }}
          className="relative w-full h-full preserve-3d"
        >
          {/* Section 0: Hero (Reception Entry) */}
          <SceneObject z={0}>
            <Hero3D />
          </SceneObject>

          {/* Section 1: About (Consultation Room) */}
          <SceneObject z={-3000}>
            <AboutSection />
          </SceneObject>

          {/* Section 2: Reviews (Waiting Area Wall - Sideways Path) */}
          <SceneObject z={-6500}>
            <ReviewsSection scrollYProgress={scrollYProgress} />
          </SceneObject>

          {/* Section 3: Services (The Treatment Corridor - Forward Walk) */}
          <SceneObject z={-10000}>
            <Services scrollYProgress={scrollYProgress} />
          </SceneObject>

          {/* Section 4: Social (Education Hub) */}
          <SceneObject z={-13500}>
            <SocialSection scrollYProgress={scrollYProgress} />
          </SceneObject>

          {/* Section 5: Contact (Final Exit Desk) */}
          <SceneObject z={-16000}>
            <ContactSection scrollYProgress={scrollYProgress} />
          </SceneObject>

          {/* Section 6: Footer (Back Wall) */}
          <SceneObject z={-18500}>
            <Footer />
          </SceneObject>

          {/* Global Environmental Details: Clinic Lighting Flares */}
          <div className="absolute top-0 left-0 w-full h-[20000px] pointer-events-none -z-50 bg-[radial-gradient(circle_at_center,rgba(255,255,255,1)_0%,rgba(240,240,240,0.2)_100%)] opacity-30" />
        </motion.div>
      </div>

      {/* Progress Indicator - Physical Scale */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-[110]">
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
          <motion.div
            key={idx}
            onClick={() => jumpToDepth(idx)}
            className="w-1 h-8 bg-neutral-200 cursor-pointer rounded-full relative overflow-hidden"
            whileHover={{ scaleX: 2 }}
          >
            <motion.div 
              style={{ scaleY: useTransform(scrollYProgress, [idx/7, (idx+1)/7], [0, 1]) }}
              className="absolute inset-0 bg-[#fb923c] origin-top"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SceneObject: React.FC<{ children: React.ReactNode, z: number }> = ({ children, z }) => {
  return (
    <div 
      className="absolute inset-0 w-full h-screen preserve-3d flex items-center justify-center pointer-events-auto"
      style={{ transform: `translate3d(0, 0, ${z}px)` }}
    >
      <div className="w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default App;
