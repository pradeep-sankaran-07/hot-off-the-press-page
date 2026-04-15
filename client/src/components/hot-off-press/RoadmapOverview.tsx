import React from "react";
import { motion } from "framer-motion";

interface Feature {
  id: string;
  title: string;
  description: string;
  howToUse: string;
  category: "Growth" | "Efficiency" | "Control" | "MIS expansion" | "Beyond Q1";
}

interface RoadmapOverviewProps {
  allFeatures: Feature[];
  scrollToSection: (sectionId: string) => void;
  activeSection?: string;
}

const RoadmapOverview: React.FC<RoadmapOverviewProps> = ({ allFeatures, scrollToSection, activeSection }) => {
  // Group features by category
  const currentQuarterFeatures = allFeatures.filter(feature => !feature.category.startsWith("Beyond") && feature.category !== "MIS expansion");
  const misExpansionFeatures = allFeatures.filter(feature => feature.category === "MIS expansion");
  const beyondFeatures = allFeatures.filter(feature => feature.category.startsWith("Beyond"));
  
  // Separate current quarter features by category
  const growthFeatures = currentQuarterFeatures.filter(feature => feature.category === "Growth");
  const efficiencyFeatures = currentQuarterFeatures.filter(feature => feature.category === "Efficiency");
  const controlFeatures = currentQuarterFeatures.filter(feature => feature.category === "Control");

  return (
    <section className="py-8 relative overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      {/* Subtle pattern background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#E5DECF 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#000000' }}>
            GelatoConnect Roadmap
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#333333' }}>
            Our comprehensive feature release plan for Q4 2025 & Q1 2026
          </p>
        </motion.div>

        <div className="relative">
          {/* Q4 2025 & Q1 2026 Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-6 relative"
          >
            <div className="flex justify-center items-center mb-4">
              <div className="font-medium py-1.5 px-5 rounded-full text-sm shadow-sm" style={{ backgroundColor: '#000000', color: '#FFFFFF' }}>
                Q4 2025 & Q1 2026
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              {/* Growth Category - Sky blue */}
              <div className="rounded-lg p-3 border shadow-sm relative overflow-hidden group" style={{ backgroundColor: '#FFFFFF', borderColor: '#82BAD6' }}>
                <div className="inline-block text-xs font-medium mb-2 px-2 py-1 rounded-full" style={{ backgroundColor: '#82BAD6', color: '#000000' }}>
                  Growth
                </div>
                
                <ul className="space-y-1 text-sm relative z-10">
                  {growthFeatures.map(feature => (
                    <li 
                      key={feature.id} 
                      className={`flex items-start cursor-pointer rounded p-1.5 transition-all duration-300 transform hover:translate-x-1 ${
                        activeSection === feature.id 
                          ? 'border-l-2' 
                          : ''
                      }`}
                      style={{ 
                        backgroundColor: activeSection === feature.id ? 'rgba(130, 186, 214, 0.2)' : 'transparent',
                        borderColor: activeSection === feature.id ? '#82BAD6' : 'transparent'
                      }}
                      onClick={() => scrollToSection(feature.id)}
                    >
                      <div className="flex-shrink-0 h-2 w-2 rounded-full mt-1.5 mr-2" style={{ backgroundColor: '#82BAD6' }}></div>
                      <p className={`text-sm ${activeSection === feature.id ? 'font-medium' : ''}`} style={{ color: '#000000' }}>{feature.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Efficiency Category - Sunbeam yellow */}
              <div className="rounded-lg p-3 border shadow-sm relative overflow-hidden group" style={{ backgroundColor: '#FFFFFF', borderColor: '#FFD869' }}>
                <div className="inline-block text-xs font-medium mb-2 px-2 py-1 rounded-full" style={{ backgroundColor: '#FFD869', color: '#000000' }}>
                  Efficiency
                </div>
                
                <ul className="space-y-1 text-sm relative z-10">
                  {efficiencyFeatures.map(feature => (
                    <li 
                      key={feature.id} 
                      className={`flex items-start cursor-pointer rounded p-1.5 transition-all duration-300 transform hover:translate-x-1 ${
                        activeSection === feature.id 
                          ? 'border-l-2' 
                          : ''
                      }`}
                      style={{ 
                        backgroundColor: activeSection === feature.id ? 'rgba(255, 216, 105, 0.2)' : 'transparent',
                        borderColor: activeSection === feature.id ? '#FFD869' : 'transparent'
                      }}
                      onClick={() => scrollToSection(feature.id)}
                    >
                      <div className="flex-shrink-0 h-2 w-2 rounded-full mt-1.5 mr-2" style={{ backgroundColor: '#FFD869' }}></div>
                      <p className={`text-sm ${activeSection === feature.id ? 'font-medium' : ''}`} style={{ color: '#000000' }}>{feature.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Control Category - Rise orange */}
              <div className="rounded-lg p-3 border shadow-sm relative overflow-hidden group" style={{ backgroundColor: '#FFFFFF', borderColor: '#FFA05E' }}>
                <div className="inline-block text-xs font-medium mb-2 px-2 py-1 rounded-full" style={{ backgroundColor: '#FFA05E', color: '#000000' }}>
                  Control
                </div>
                
                <ul className="space-y-1 text-sm relative z-10">
                  {controlFeatures.map(feature => (
                    <li 
                      key={feature.id} 
                      className={`flex items-start cursor-pointer rounded p-1.5 transition-all duration-300 transform hover:translate-x-1 ${
                        activeSection === feature.id 
                          ? 'border-l-2' 
                          : ''
                      }`}
                      style={{ 
                        backgroundColor: activeSection === feature.id ? 'rgba(255, 160, 94, 0.2)' : 'transparent',
                        borderColor: activeSection === feature.id ? '#FFA05E' : 'transparent'
                      }}
                      onClick={() => scrollToSection(feature.id)}
                    >
                      <div className="flex-shrink-0 h-2 w-2 rounded-full mt-1.5 mr-2" style={{ backgroundColor: '#FFA05E' }}></div>
                      <p className={`text-sm ${activeSection === feature.id ? 'font-medium' : ''}`} style={{ color: '#000000' }}>{feature.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
          
          {/* MIS Expansion Section - Raspberry pink boxes */}
          {misExpansionFeatures.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
              className="mb-6 relative"
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 relative z-10">
                {misExpansionFeatures.map((feature, index) => (
                  <div key={feature.id} className="flex items-center">
                    {/* Clickable box */}
                    <motion.div 
                      className="rounded-lg p-3 border cursor-pointer transition-all duration-300"
                      style={{ 
                        backgroundColor: activeSection === feature.id ? 'rgba(255, 120, 143, 0.15)' : '#FFFFFF',
                        borderColor: activeSection === feature.id ? '#FF788F' : '#E5DECF'
                      }}
                      onClick={() => scrollToSection(feature.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 h-2 w-2 rounded-full mt-1.5 mr-2" style={{ backgroundColor: '#FF788F' }}></div>
                        <p className={`text-sm ${activeSection === feature.id ? 'font-medium' : ''}`} style={{ color: '#000000' }}>{feature.title}</p>
                      </div>
                    </motion.div>
                    
                    {/* Arrow connector between features */}
                    {index < misExpansionFeatures.length - 1 && (
                      <div className="hidden md:flex items-center mx-4">
                        <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                          <line x1="0" y1="12" x2="48" y2="12" stroke="#FF788F" strokeWidth="2"/>
                          <path d="M46 6L56 12L46 18" stroke="#FF788F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        </svg>
                      </div>
                    )}
                    
                    {/* Mobile arrow (vertical) */}
                    {index < misExpansionFeatures.length - 1 && (
                      <div className="flex md:hidden items-center justify-center my-2">
                        <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                          <line x1="12" y1="0" x2="12" y2="28" stroke="#FF788F" strokeWidth="2"/>
                          <path d="M6 26L12 36L18 26" stroke="#FF788F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          
          {/* Beyond Q1 2026 Section - Moonlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="flex justify-center items-center mb-4">
              <div className="font-medium py-1.5 px-5 rounded-full text-sm shadow-sm" style={{ backgroundColor: '#E5DECF', color: '#000000' }}>
                Beyond Q1 2026
              </div>
            </div>
            
            <div className="rounded-lg p-4 border shadow-sm relative overflow-hidden" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}>
              <div className="grid md:grid-cols-2 gap-3 relative z-10">
                {beyondFeatures.map(feature => (
                  <motion.div 
                    key={feature.id} 
                    className={`flex items-center p-2.5 rounded transition-all duration-300 cursor-pointer border group`}
                    style={{ 
                      backgroundColor: activeSection === feature.id ? 'rgba(229, 222, 207, 0.3)' : 'transparent',
                      borderColor: activeSection === feature.id ? '#E5DECF' : 'transparent'
                    }}
                    onClick={() => scrollToSection(feature.id)}
                    whileHover={{ 
                      x: 5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className="flex-shrink-0 h-2 w-2 rounded-full mr-2.5" style={{ backgroundColor: '#E5DECF' }}></div>
                    <p className={`text-sm ${activeSection === feature.id ? 'font-medium' : ''}`} style={{ color: '#000000' }}>{feature.title}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapOverview;
