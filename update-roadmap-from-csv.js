/**
 * GelatoConnect Roadmap Content Updater
 * 
 * This script reads the roadmap-content-template.csv file and updates the roadmap page
 * with the new content. Use this after editing the CSV file in Excel.
 * 
 * Usage: node update-roadmap-from-csv.js [csv-file-path]
 * 
 * The CSV file should have these columns:
 * Section, Category, Feature_ID, Feature_Title, Feature_Description, How_To_Use_1, How_To_Use_2, How_To_Use_3, Quarter, Background_Color
 */

import fs from 'fs';
import path from 'path';
import csv from 'papaparse';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Default CSV file path
const DEFAULT_CSV_PATH = './roadmap-content-template.csv';

function loadCsvData(csvPath) {
  try {
    const csvContent = fs.readFileSync(csvPath, 'utf8');
    const parsed = csv.parse(csvContent, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim()
    });
    
    if (parsed.errors.length > 0) {
      console.error('CSV parsing errors:', parsed.errors);
      return null;
    }
    
    return parsed.data;
  } catch (error) {
    console.error('Error reading CSV file:', error.message);
    return null;
  }
}

function generateRoadmapContent(csvData) {
  const heroData = csvData.find(row => row.Section === 'Hero');
  const growthFeatures = csvData.filter(row => row.Category === 'Growth');
  const efficiencyFeatures = csvData.filter(row => row.Category === 'Efficiency');
  const controlFeatures = csvData.filter(row => row.Category === 'Control');
  const beyondFeatures = csvData.filter(row => row.Category === 'Beyond Q2');
  
  // Generate feature object for each feature
  function createFeatureObject(feature) {
    const howToUse = [
      feature.How_To_Use_1,
      feature.How_To_Use_2,
      feature.How_To_Use_3
    ].filter(item => item && item.trim()).map(item => `• ${item.trim()}`).join('\n');
    
    return {
      id: feature.Feature_ID,
      title: feature.Feature_Title,
      description: feature.Feature_Description,
      howToUse: howToUse
    };
  }
  
  // Generate section content
  const quarterLabel = heroData ? heroData.Quarter : 'Q3';
  const quarterYear = '2025';
  
  return `import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/hot-off-press/Navigation";
import HeroSection from "@/components/hot-off-press/HeroSection";
import FeatureSection from "@/components/hot-off-press/FeatureSection";
import RoadmapOverview from "@/components/hot-off-press/RoadmapOverview";
import FeedbackButton from "@/components/hot-off-press/FeedbackButton";
import FeedbackModal from "@/components/hot-off-press/FeedbackModal";
import { useMobile } from "@/hooks/use-mobile";
import { ExternalLink, ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { UpvoteService } from "../services/upvoteService";

// Import logo images
import exaktaLogo from "@assets/Exakta.png";
import bennettGraphicsLogo from "@assets/Bennett .png";
import printpostLogo from "@assets/Printpost.png";
import tidyMerchLogo from "@assets/TidyMerch.png";
import oschatzLogo from "@assets/Oschatz.jpeg";
import xpressLogo from "@assets/xpress.png";
import uyrLogo from "@assets/UYR.png";

// ${quarterLabel} ${quarterYear} feature sections data organized into 3 categories based on the roadmap
// Growth, Efficiency, Control

// Growth section
const growthSection = {
  id: "growth",
  title: "Growth",
  features: [
${growthFeatures.map(feature => `    // ${feature.Feature_Title}
    ${JSON.stringify(createFeatureObject(feature), null, 4).replace(/^/gm, '    ')}`).join(',\n')}
  ],
  bgColor: "${growthFeatures[0]?.Background_Color || 'bg-gray-100'}"
};

// Efficiency section
const efficiencySection = {
  id: "efficiency",
  title: "Efficiency",
  features: [
${efficiencyFeatures.map(feature => `    // ${feature.Feature_Title}
    ${JSON.stringify(createFeatureObject(feature), null, 4).replace(/^/gm, '    ')}`).join(',\n')}
  ],
  bgColor: "${efficiencyFeatures[0]?.Background_Color || 'bg-white'}"
};

// Control section
const controlSection = {
  id: "control",
  title: "Control",
  features: [
${controlFeatures.map(feature => `    // ${feature.Feature_Title}
    ${JSON.stringify(createFeatureObject(feature), null, 4).replace(/^/gm, '    ')}`).join(',\n')}
  ],
  bgColor: "${controlFeatures[0]?.Background_Color || 'bg-gray-100'}"
};

// Combining all main sections
const mainSections = [
  growthSection,
  efficiencySection,
  controlSection
];

// Beyond ${quarterLabel} features section
const moreWaysToWinSection = {
  id: "beyond-${quarterLabel.toLowerCase()}",
  title: "Beyond ${quarterLabel}",
  moreWaysToWin: true,
  features: [
${beyondFeatures.map(feature => `    // ${feature.Feature_Title}
    ${JSON.stringify(createFeatureObject(feature), null, 4).replace(/^/gm, '    ')}`).join(',\n')}
  ],
  bgColor: "${beyondFeatures[0]?.Background_Color || 'bg-gray-100'}"
};

export default function ${quarterLabel}Release() {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  
  // Set document title
  useEffect(() => {
    document.title = "${quarterLabel} ${quarterYear} Roadmap | GelatoConnect";
    
    // Check if we should scroll to a specific feature (coming from Feedback Board)
    const featureToScrollTo = localStorage.getItem('scrollToFeature');
    if (featureToScrollTo) {
      // Need a small delay to ensure the page is fully loaded
      setTimeout(() => {
        scrollToSection(featureToScrollTo);
        // Remove from storage after use
        localStorage.removeItem('scrollToFeature');
      }, 500);
    } else {
      // Always start at the top of the page when coming from other pages
      window.scrollTo(0, 0);
    }
  }, []);
  
  // Use the UpvoteService to synchronize upvote counts
  useEffect(() => {
    // Force refresh when the page loads
    UpvoteService.refreshUpvoteCounts();
    
    // The upvoteService auto-refresh is already running in the background,
    // so no need to set up another interval here
    
    // Clean up is handled by the service itself
    return () => {
      // Nothing to clean up here as the service handles its own cleanup
    };
  }, []);
  
  // Create refs for scroll tracking and animations
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const roadmapOverviewRef = useRef<HTMLElement | null>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement>>({});
  
  // Scroll based animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start", "end"]
  });
  
  // Hero section animation - fade out and move up as user scrolls
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroTranslateY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);
  
  // Navigation fade in
  const navOpacity = useTransform(scrollYProgress, [0.05, 0.15], [0, 1]);
  
  // First section slide up animation
  const firstSectionOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0.3, 1]);
  const firstSectionTranslateY = useTransform(scrollYProgress, [0.05, 0.25], [100, 0]);
  
  // Section scroll function
  const scrollToSection = (sectionId: string) => {
    // Handle feature IDs (those that are not main section IDs)
    const isFeatureId = !(sectionId === "hero" ||
                         sectionId === "growth" ||
                         sectionId === "efficiency" ||
                         sectionId === "control" ||
                         sectionId === "beyond-${quarterLabel.toLowerCase()}" ||
                         sectionId === "roadmap-overview");
    
    // First, try to find the feature element directly
    if (isFeatureId) {
      // Log debug info for troubleshooting
      console.log("Identified as feature ID:", sectionId);
      
      // Try to find the feature element by ID
      const featureElement = document.getElementById(sectionId);
      
      if (featureElement) {
        console.log("Feature element found directly by ID");
        const yOffset = -120; // Slightly larger offset for feature elements
        const y = featureElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
        return;
      } else {
        console.log("Feature element NOT found directly by ID, trying alternative methods");
      }
      
      // If feature element not found directly, try to determine its parent section
      let parentSectionId = ""; 
      let matchedFeature = null;
      
      // Check which section contains this feature and find the feature object
      for (const section of [...mainSections, moreWaysToWinSection]) {
        const foundFeature = section.features.find(f => f.id === sectionId);
        if (foundFeature) {
          parentSectionId = section.id;
          matchedFeature = foundFeature;
          console.log("Feature found in section:", parentSectionId, "with title:", foundFeature.title);
          break;
        }
      }
      
      if (parentSectionId) {
        // Scroll to the section first
        const sectionElement = sectionRefs.current[parentSectionId];
        if (sectionElement) {
          console.log("Scrolling to parent section first:", parentSectionId);
          const yOffset = -80;
          const y = sectionElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
          
          window.scrollTo({
            top: y,
            behavior: "smooth"
          });
          
          // Then try multiple strategies to find the feature element
          setTimeout(() => {
            // Strategy 1: Try by ID again
            let featureEl = document.getElementById(sectionId);
            
            // Strategy 2: Try to find by searching for the feature title in the section
            if (!featureEl && matchedFeature) {
              console.log("Trying to find feature by title:", matchedFeature.title);
              const sectionContainer = document.getElementById(parentSectionId);
              if (sectionContainer) {
                const headings = sectionContainer.querySelectorAll('h3');
                for (let i = 0; i < headings.length; i++) {
                  if (headings[i].textContent === matchedFeature.title) {
                    // Found the feature card by its title
                    featureEl = headings[i].closest('.p-5') || headings[i].closest('.p-6');
                    console.log("Found feature by title search:", featureEl);
                    break;
                  }
                }
              }
            }
            
            if (featureEl) {
              console.log("Feature element found after section scroll:", featureEl.id || "unnamed element");
              const featureYOffset = -120;
              const featureY = featureEl.getBoundingClientRect().top + window.pageYOffset + featureYOffset;
              
              window.scrollTo({
                top: featureY,
                behavior: "smooth"
              });
            } else {
              console.log("Feature element still not found after trying multiple strategies");
            }
          }, 300);
          
          return;
        }
      }
    }
    
    // Default case: scroll to section
    const sectionElement = sectionRefs.current[sectionId];
    if (sectionElement) {
      const yOffset = -80; // Adjust based on fixed header height
      const y = sectionElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    }
  };
  
  // Initialize all sections as expanded by default
  useEffect(() => {
    // By default, we'll set the active section to the first one
    if (mainSections.length > 0) {
      setActiveSection(mainSections[0].id);
    }
    
    // Add event listener for the hero button click
    const handleScrollToFirstSection = () => {
      if (mainSections.length > 0) {
        scrollToSection(mainSections[0].id);
      }
    };
    
    window.addEventListener('scrollToFirstSection', handleScrollToFirstSection);
    
    return () => {
      window.removeEventListener('scrollToFirstSection', handleScrollToFirstSection);
    };
  }, []);

  // Track which section is currently visible with improved intersection tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Filter to only get intersecting entries
        const intersectingEntries = entries.filter(entry => entry.isIntersecting);
        
        // If we have intersecting entries, use the one with highest intersection ratio or first one
        if (intersectingEntries.length > 0) {
          // Sort by intersection ratio (highest first)
          intersectingEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const id = intersectingEntries[0].target.id;
          setActiveSection(id);
        }
      },
      { threshold: [0.1, 0.2, 0.3, 0.4, 0.5], rootMargin: "-80px 0px -40% 0px" }
    );
    
    // Observe hero section
    if (heroRef.current) {
      const heroElement = document.querySelector('#hero');
      if (heroElement) {
        observer.observe(heroElement);
      }
    }
    
    // Observe each section
    Object.entries(sectionRefs.current).forEach(([id, ref]) => {
      observer.observe(ref);
    });
    
    return () => {
      observer.disconnect();
    };
  }, [sectionRefs.current]);
  
  // Additional hero section visibility tracking for navigation
  // Track when the hero section is visible
  useEffect(() => {
    if (!heroRef.current) return;
    
    const heroObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActiveSection("hero");
        }
      },
      { threshold: [0.2], rootMargin: "-10% 0px 0px 0px" }
    );
    
    heroObserver.observe(heroRef.current);
    
    return () => {
      if (heroRef.current) {
        heroObserver.unobserve(heroRef.current);
      }
    };
  }, [heroRef.current]);
  
  // Track when main feature sections are visible to show/hide the navigation
  const [shouldShowNavigation, setShouldShowNavigation] = useState(false);
  
  // Function to determine if we should show navigation based on scroll position
  useEffect(() => {
    // Function to handle scroll events
    const handleScroll = () => {
      // If first section ref is not available, don't do anything
      if (!firstSectionRef.current) return;
      
      // Get first section position
      const firstSectionTop = firstSectionRef.current.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight;
      
      // Show navigation much earlier - when first section is still in the bottom portion of the viewport
      // This way navigation appears when the top part of the first feature starts to show
      if (firstSectionTop <= viewportHeight * 0.7) { // Show when 70% down the viewport
        setShouldShowNavigation(true);
      } else {
        setShouldShowNavigation(false);
      }
    };
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [firstSectionRef.current]);

  return (
    <div className="min-h-screen bg-black text-white" ref={containerRef}>
      {/* Feedback components */}
      {/* Floating feedback button removed to prevent duplicates - now handled at the App level */}
      <FeedbackModal isOpen={isFeedbackModalOpen} onClose={() => setIsFeedbackModalOpen(false)} />
      
      {/* Navigation with animated opacity
          Only show when feature sections are visible */}
      <motion.div 
        style={{ opacity: shouldShowNavigation ? 1 : 0 }}
        className={\`fixed top-0 left-0 z-50 \${isMobile ? 'w-full' : 'w-64 h-full'} transition-opacity duration-300\`}
      >
        <Navigation 
          sections={[...mainSections, moreWaysToWinSection]} 
          activeSection={activeSection}
          scrollToSection={scrollToSection}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative">
        {/* Hero Section with scroll-based animation */}
        <motion.div
          ref={(el) => { heroRef.current = el as HTMLElement; }}
          style={{ 
            opacity: heroOpacity,
            y: heroTranslateY
          }}
          className="relative z-10 w-full"
        >
          <HeroSection 
            title="${heroData ? heroData.Feature_Title : quarterLabel + ' ' + quarterYear + ' Roadmap'}"
            subtitle="${heroData ? heroData.Feature_Description : 'Designed to help print businesses grow faster, run leaner, and stay in control.'}"
            onScrollButtonClick={() => {
              if (mainSections.length > 0) {
                scrollToSection(mainSections[0].id);
              }
            }} 
          />
        </motion.div>
        
        {/* Roadmap Overview */}
        <div 
          id="roadmap-overview" 
          className="relative z-20 mt-12 md:mt-20"
          ref={(el) => {
            if (el) {
              roadmapOverviewRef.current = el;
              sectionRefs.current['roadmap-overview'] = el;
            }
          }}
        >
          <RoadmapOverview 
            allFeatures={[
              ...growthSection.features.map(feature => ({ ...feature, category: "Growth" as const })),
              ...efficiencySection.features.map(feature => ({ ...feature, category: "Efficiency" as const })),
              ...controlSection.features.map(feature => ({ ...feature, category: "Control" as const })),
              ...moreWaysToWinSection.features.map(feature => ({ ...feature, category: "Beyond ${quarterLabel}" as const }))
            ]}
            scrollToSection={scrollToSection}
          />
        </div>
        
        {/* Feature Sections with first section having the slide-up animation */}
        <div className={\`relative z-20 mt-16 \${isMobile ? 'ml-0' : 'md:ml-64'}\`}>
          {mainSections.map((section, index) => (
            index === 0 ? (
              // First section with slide-up animation
              <motion.div 
                key={section.id} 
                ref={(el) => {
                  if (el) {
                    firstSectionRef.current = el;
                    sectionRefs.current[section.id] = el;
                  }
                }}
                style={{ 
                  y: isMobile ? 0 : firstSectionTranslateY
                }}
                className="relative"
              >
                <FeatureSection
                  id={section.id}
                  title={section.title}
                  features={section.features}
                  bgColor={section.bgColor}
                />
              </motion.div>
            ) : (
              // Regular sections
              <FeatureSection
                key={section.id}
                id={section.id}
                title={section.title}
                features={section.features}
                bgColor={section.bgColor}
                ref={(el) => {
                  if (el) {
                    sectionRefs.current[section.id] = el;
                  }
                }}
              />
            )
          ))}
        
          {/* More Ways to Win Section */}
          <FeatureSection
            key={moreWaysToWinSection.id}
            id={moreWaysToWinSection.id}
            title={moreWaysToWinSection.title}
            features={moreWaysToWinSection.features}
            bgColor={moreWaysToWinSection.bgColor}
            moreWaysToWin={moreWaysToWinSection.moreWaysToWin}
            ref={(el) => {
              if (el) {
                sectionRefs.current[moreWaysToWinSection.id] = el;
              }
            }}
          />
        </div>
        
        {/* Footer */}
        <footer className={\`bg-black text-gray-400 py-12 px-6 \${isMobile ? '' : 'md:ml-64'}\`}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-8">
              <div className="mb-8 md:mb-0">
                <img src="/images/gelatoconnect-logo-white.png" alt="GelatoConnect Logo" className="h-8 mb-4" />
                <p className="text-sm">GelatoConnect © 2025. All rights reserved.</p>
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-gray-500 text-sm">Customer of GelatoConnect?</p>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => setIsFeedbackModalOpen(true)}
                      className="inline-flex items-center bg-transparent border border-gray-600 hover:border-gray-400 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm"
                    >
                      Request early access / Share feedback
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-gray-500 text-sm">Not a customer yet?</p>
                  <a 
                    href="https://www.gelato.com/connect#contact-connect" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-transparent border border-gray-600 hover:border-gray-400 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm"
                  >
                    Request a demo <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}`;
}

function updateFeedbackPageContent(csvData) {
  // Find the feedback page file
  const feedbackPagePath = path.join(__dirname, 'client/src/pages/Feedback.tsx');
  
  if (!fs.existsSync(feedbackPagePath)) {
    console.error('Feedback page not found at:', feedbackPagePath);
    return false;
  }
  
  // Read the current feedback page
  let feedbackContent = fs.readFileSync(feedbackPagePath, 'utf8');
  
  // Extract only the roadmap features (exclude Hero)
  const roadmapFeatures = csvData.filter(row => 
    row.Section !== 'Hero' && row.Feature_ID && row.Feature_Title
  );
  
  // Generate the new default roadmap features array
  const defaultRoadmapFeaturesArray = roadmapFeatures.map(feature => {
    return `  {
    id: "${feature.Feature_ID}",
    title: "${feature.Feature_Title}",
    description: "${feature.Feature_Description}",
    votes: 0,
    category: "${feature.Category}"
  }`;
  }).join(',\n');
  
  // Find and replace the defaultRoadmapFeatures array in the feedback page
  const defaultRoadmapFeaturesRegex = /const defaultRoadmapFeatures: RoadmapFeature\[\] = \[([\s\S]*?)\];/;
  
  if (defaultRoadmapFeaturesRegex.test(feedbackContent)) {
    feedbackContent = feedbackContent.replace(
      defaultRoadmapFeaturesRegex,
      `const defaultRoadmapFeatures: RoadmapFeature[] = [
${defaultRoadmapFeaturesArray}
];`
    );
    
    // Write back to file
    fs.writeFileSync(feedbackPagePath, feedbackContent, 'utf8');
    console.log('✓ Updated Feedback page with new roadmap features');
    return true;
  } else {
    console.error('Could not find defaultRoadmapFeatures array in Feedback page');
    return false;
  }
}

function updateFeedbackModalContent(csvData) {
  // Find the feedback modal file
  const feedbackModalPath = path.join(__dirname, 'client/src/components/hot-off-press/FeedbackModal.tsx');
  
  if (!fs.existsSync(feedbackModalPath)) {
    console.error('FeedbackModal component not found at:', feedbackModalPath);
    return false;
  }
  
  // Read the current feedback modal
  let modalContent = fs.readFileSync(feedbackModalPath, 'utf8');
  
  // Extract roadmap features (exclude Hero)
  const roadmapFeatures = csvData.filter(row => 
    row.Section !== 'Hero' && row.Feature_ID && row.Feature_Title
  );
  
  // Group features by category
  const growthFeatures = roadmapFeatures.filter(f => f.Category === 'Growth');
  const efficiencyFeatures = roadmapFeatures.filter(f => f.Category === 'Efficiency');
  const controlFeatures = roadmapFeatures.filter(f => f.Category === 'Control');
  const beyondFeatures = roadmapFeatures.filter(f => f.Category === 'Beyond Q2');
  
  // Generate feature options array
  const generateFeatureOptions = (features, category) => {
    return features.map(feature => 
      `  { id: "${feature.Feature_ID}", title: "${feature.Feature_Title}", category: "${category}" }`
    ).join(',\n');
  };
  
  const newFeatureOptions = [
    `  // Growth section - ${growthFeatures.length} features`,
    generateFeatureOptions(growthFeatures, 'Growth'),
    '',
    `  // Efficiency section - ${efficiencyFeatures.length} features`, 
    generateFeatureOptions(efficiencyFeatures, 'Efficiency'),
    '',
    `  // Control section - ${controlFeatures.length} features`,
    generateFeatureOptions(controlFeatures, 'Control'),
    '',
    `  // Beyond Q2 features - ${beyondFeatures.length} features`,
    generateFeatureOptions(beyondFeatures, 'Beyond Q2'),
    '',
    `  // Other option (not counted in the ${roadmapFeatures.length} roadmap features)`,
    `  { id: "other", title: "Other / General Feedback", category: "General" }`
  ].join('\n');
  
  // Find and replace the feature options array
  const featureOptionsRegex = /const featureOptions = \[([\s\S]*?)\];/;
  
  if (featureOptionsRegex.test(modalContent)) {
    modalContent = modalContent.replace(
      featureOptionsRegex,
      `const featureOptions = [
${newFeatureOptions}
];`
    );
    
    // Write back to file
    fs.writeFileSync(feedbackModalPath, modalContent, 'utf8');
    console.log('✓ Updated FeedbackModal with new feature options');
    return true;
  } else {
    console.error('Could not find featureOptions array in FeedbackModal');
    return false;
  }
}

function main() {
  const csvPath = process.argv[2] || DEFAULT_CSV_PATH;
  
  console.log('GelatoConnect Roadmap Content Updater');
  console.log('====================================');
  console.log(`Reading CSV from: ${csvPath}`);
  
  // Load CSV data
  const csvData = loadCsvData(csvPath);
  if (!csvData) {
    console.error('Failed to load CSV data');
    process.exit(1);
  }
  
  console.log(`✓ Loaded ${csvData.length} rows from CSV`);
  
  // Generate new roadmap content
  const newRoadmapContent = generateRoadmapContent(csvData);
  
  // Determine the output file name based on the quarter
  const heroData = csvData.find(row => row.Section === 'Hero');
  const quarter = heroData ? heroData.Quarter : 'Q3';
  const outputFileName = `${quarter}Release.tsx`;
  const outputPath = path.join(__dirname, 'client/src/pages', outputFileName);
  
  // Write the new roadmap file
  fs.writeFileSync(outputPath, newRoadmapContent, 'utf8');
  console.log(`✓ Generated new roadmap file: ${outputPath}`);
  
  // Update feedback page
  const feedbackUpdated = updateFeedbackPageContent(csvData);
  
  // Update feedback modal
  const modalUpdated = updateFeedbackModalContent(csvData);
  
  console.log('');
  console.log('Update Summary:');
  console.log('===============');
  console.log(`✓ Created roadmap page: ${outputFileName}`);
  console.log(feedbackUpdated ? '✓ Updated Feedback page' : '✗ Failed to update Feedback page');
  console.log(modalUpdated ? '✓ Updated FeedbackModal component' : '✗ Failed to update FeedbackModal component');
  
  if (quarter !== 'Q2') {
    console.log('');
    console.log('⚠️  Important: You created a new quarter roadmap. Consider updating:');
    console.log('   - App.tsx routing to include the new page');
    console.log('   - Navigation components to link to the new roadmap');
    console.log(`   - Rename or backup the old Q2Release.tsx file if needed`);
  }
  
  console.log('');
  console.log('🎉 Roadmap update complete!');
  console.log('   The website will automatically refresh when you restart the development server.');
}

// Run the script
main();