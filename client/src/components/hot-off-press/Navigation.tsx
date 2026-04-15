import React, { useState } from "react";
import { useMobile } from "@/hooks/use-mobile";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";

interface Feature {
  id?: string;
  title: string;
  description: string;
  imageUrl?: string;
  howToUse?: string;
  helpLink?: string;
  associatedLogos?: string[];
}

interface Section {
  id: string;
  title: string;
  features: Feature[];
  bgColor: string;
  moreWaysToWin?: boolean;
}

interface NavigationProps {
  sections: Section[];
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
  isMenuOpen?: boolean;
  setIsMenuOpen?: (open: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  sections, 
  activeSection, 
  scrollToSection,
  isMenuOpen: externalIsMenuOpen,
  setIsMenuOpen: externalSetIsMenuOpen
}) => {
  const isMobile = useMobile();
  const [internalIsMenuOpen, setInternalIsMenuOpen] = useState(false);
  const [isMoreWaysExpanded, setIsMoreWaysExpanded] = useState(false);
  const [expandedSections, setExpandedSections] = useState<{[key: string]: boolean}>({});

  // Find the section that contains the active item
  const activeSectionId = React.useMemo(() => {
    // First check if activeSection is one of the main section IDs
    if (sections.some(section => section.id === activeSection)) {
      return activeSection;
    }
    
    // Otherwise, find which section contains the active feature
    for (const section of sections) {
      // Skip the "More Ways to Win" section
      if (section.moreWaysToWin) continue;

      // Check if any feature in this section is active
      const hasActiveFeature = section.features.some(feature => 
        feature.id === activeSection
      );
      
      if (hasActiveFeature) {
        return section.id;
      }
    }
    
    // Default to first section if no match
    return sections[0]?.id;
  }, [sections, activeSection]);
  
  // Auto-expand the current active section and collapse others when activeSection changes
  React.useEffect(() => {
    // Only expand/collapse if we have a valid activeSectionId
    if (activeSectionId) {
      const newExpandedState: {[key: string]: boolean} = {};
      
      // Set all sections to collapsed
      sections.forEach(section => {
        if (!section.moreWaysToWin) {
          newExpandedState[section.id] = false;
        }
      });
      
      // Expand the active section
      newExpandedState[activeSectionId] = true;
      
      setExpandedSections(newExpandedState);
      
      // Check if we need to expand the "More Ways to Win" section or collapse it
      const moreWaysSection = sections.find(section => section.moreWaysToWin);
      if (moreWaysSection) {
        if (moreWaysSection.id === activeSection) {
          // Expand "More Ways to Win" if it's the active section
          setIsMoreWaysExpanded(true);
        } else {
          // Collapse "More Ways to Win" when navigating away from it
          setIsMoreWaysExpanded(false);
        }
      }
    }
  }, [activeSection, activeSectionId, sections]);
  
  // Use external state if provided, otherwise use internal state
  const isMenuOpen = externalIsMenuOpen !== undefined ? externalIsMenuOpen : internalIsMenuOpen;
  const setIsMenuOpen = externalSetIsMenuOpen || setInternalIsMenuOpen;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSectionExpand = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const isSectionExpanded = (sectionId: string) => {
    return !!expandedSections[sectionId];
  };

  // Find the More Ways to Win section if it exists
  const moreWaysSection = sections.find(section => section.moreWaysToWin);
  // Filter out the More Ways section from the main navigation
  const mainSections = sections.filter(section => !section.moreWaysToWin);

  // Function to navigate to a specific feature directly
  const scrollToFeature = (sectionId: string, featureId: string) => {
    // Just directly navigate to the feature ID
    // The main page's scrollToSection handles the highlighting
    scrollToSection(featureId);
    
    if (isMobile) setIsMenuOpen(false);
  };

  return (
    <nav className={`${isMobile ? 'w-full' : 'md:fixed md:w-64 md:h-screen'} bg-black text-white z-40 overflow-auto md:overflow-y-auto border-gray-800 border-b md:border-r md:border-b-0`}>
      <div className="p-4 border-b border-gray-800 sticky top-0 bg-black">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <div className="flex items-center mb-1">
              <img 
                src="/images/gelatoconnect-small-logo-white.png" 
                alt="GelatoConnect Logo" 
                className="h-auto w-auto max-h-7 max-w-[140px] mr-2"
              />
            </div>
            <p className="text-sm md:text-base font-medium text-white">Q4 2025 & Q1 2026 roadmap</p>
          </div>
          {isMobile && (
            <button 
              onClick={toggleMenu}
              className="text-white p-2 rounded-md focus:outline-none"
            >
              {isMenuOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          )}
        </div>
      </div>
      
      <div className={`${isMobile ? 'max-h-[70vh]' : 'md:h-[calc(100vh-4rem)]'} overflow-y-auto`}>
        <div className="py-4 px-4 md:py-6 md:px-6">
          <div className={`${isMobile && !isMenuOpen ? 'hidden' : 'block'} space-y-0.5`}>
            {/* Roadmap Overview link */}
            <div className="group mb-2">
              <button
                onClick={() => {
                  scrollToSection('roadmap-overview');
                  if (isMobile) setIsMenuOpen(false);
                }}
                className="text-sm md:text-base font-medium flex items-center justify-between w-full py-3 px-3.5 transition-colors rounded-md hover:bg-gray-800 text-left text-gray-300"
              >
                <div className="flex items-center">
                  <span>Feature Overview</span>
                </div>
              </button>
            </div>
            
            {/* Main sections - now expandable */}
            {mainSections.map((section) => (
              <div key={section.id} className="group mb-2">
                {/* Section header - now a button that both navigates and toggles expansion */}
                <button
                  onClick={() => toggleSectionExpand(section.id)}
                  className={`text-sm md:text-base font-medium flex items-center justify-between w-full py-3 px-3.5 transition-colors rounded-md hover:bg-gray-800 text-left
                    ${activeSection === section.id 
                      ? 'bg-gray-800 text-white' 
                      : 'text-gray-300'
                    }`}
                >
                  <div 
                    className="flex items-center"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent toggle
                      scrollToSection(section.id);
                      if (isMobile) setIsMenuOpen(false);
                    }}
                  >
                    <span>{section.title}</span>
                  </div>
                  {isSectionExpanded(section.id) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                {/* Feature list for section - only shown when expanded */}
                {isSectionExpanded(section.id) && (
                  <div className="pl-5 mt-1 space-y-0.5">
                    {section.features.map((feature, idx) => (
                      <a 
                        key={idx}
                        href={`#${feature.id || section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (feature.id) {
                            scrollToFeature(section.id, feature.id);
                          } else {
                            scrollToSection(section.id);
                          }
                          if (isMobile) setIsMenuOpen(false);
                        }}
                        className={`text-xs md:text-sm flex items-center text-gray-400 hover:text-white py-2 pl-2 rounded-md hover:bg-gray-800 text-left
                          ${activeSection === feature.id 
                            ? 'bg-gray-700 text-white' 
                            : ''
                          }`}
                      >
                        <ChevronRight size={12} className="mr-2 opacity-70" />
                        <span>{feature.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* More Ways to Win section (if it exists) */}
            {moreWaysSection && (
              <div className="mt-2">
                <button
                  onClick={() => setIsMoreWaysExpanded(!isMoreWaysExpanded)}
                  className={`text-sm md:text-base font-medium flex items-center justify-between w-full py-3 px-3.5 transition-colors rounded-md hover:bg-gray-800 text-left
                    ${activeSection === moreWaysSection.id 
                      ? 'bg-gray-800 text-white' 
                      : 'text-gray-300'
                    }`}
                >
                  <div 
                    className="flex items-center"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent toggle
                      scrollToSection(moreWaysSection.id);
                      if (isMobile) setIsMenuOpen(false);
                    }}
                  >
                    <span>{moreWaysSection.title}</span>
                  </div>
                  {isMoreWaysExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                {/* More Ways to Win feature list (only shows when expanded) */}
                {isMoreWaysExpanded && (
                  <div className="pl-5 mt-1 space-y-0.5 max-h-[60vh] overflow-y-auto">
                    {moreWaysSection.features.map((feature, idx) => (
                      <a 
                        key={idx}
                        href={`#${feature.id || moreWaysSection.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (feature.id) {
                            scrollToFeature(moreWaysSection.id, feature.id);
                          } else {
                            scrollToSection(moreWaysSection.id);
                          }
                          if (isMobile) setIsMenuOpen(false);
                        }}
                        className="text-xs md:text-sm flex items-center text-gray-400 hover:text-white py-2 pl-2 rounded-md hover:bg-gray-800 text-left"
                      >
                        <ChevronRight size={12} className="mr-2 opacity-70" />
                        <span>{feature.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {/* Feedback Board Link - New addition */}
            <div className="mt-4 pt-4 border-t border-gray-800">
              <a
                href="/feedback"
                onClick={(e) => {
                  // Save current scroll position before navigating
                  localStorage.setItem('lastScrollPosition', window.scrollY.toString());
                }}
                className="text-sm md:text-base font-medium flex items-center w-full py-3 px-3.5 transition-colors rounded-md hover:bg-gray-800 text-left text-gray-300 hover:text-white"
              >
                <span>Feedback Board</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
