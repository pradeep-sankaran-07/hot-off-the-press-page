import React from "react";
import { motion } from "framer-motion";
import heroAnimatedGif from "@assets/CC-3219_ Hero 1 - Animated.gif";
import { useMobile } from "@/hooks/use-mobile";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  onScrollButtonClick?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ 
  title = "GelatoConnect Q4 2025 & Q1 2026 Roadmap | Gelato", 
  subtitle,
  onScrollButtonClick
}) => {
  const isMobile = useMobile();
  
  return (
    <section className="py-8 md:py-10 px-4 flex flex-col items-center" style={{ backgroundColor: '#FAF6EF' }}>
      {/* Subtle pattern background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#E5DECF 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      {/* Centered Hero Image from assets */}
      <div className="w-full max-w-4xl mx-auto mb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <img 
            src={heroAnimatedGif} 
            alt="GelatoConnect Hot Off The Press" 
            className="w-full h-auto mx-auto object-contain"
            style={{ maxHeight: isMobile ? '35vh' : 'auto' }}
          />
        </motion.div>
      </div>
      
      {/* Text Content Below Image */}
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-xl md:text-2xl text-center mb-2"
          style={{ color: '#000000' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Q4 2025 & Q1 2026 Roadmap
        </motion.h2>
        
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-lg" style={{ color: '#333333' }}>
            Designed to help print businesses grow faster, run leaner, and stay in control.
          </p>
        </motion.div>
        
        <motion.div 
          className={`flex justify-center gap-4 ${isMobile ? 'mt-2 mb-4' : 'mt-4'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.button 
            onClick={() => {
              if (onScrollButtonClick) {
                onScrollButtonClick();
              } else {
                const event = new CustomEvent('scrollToFirstSection');
                window.dispatchEvent(event);
              }
            }}
            className="inline-flex items-center px-6 py-2 md:px-8 md:py-3 rounded-full font-medium transition-all text-sm md:text-lg"
            style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Scroll to see what's next from GelatoConnect <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="ml-2"
            >
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
