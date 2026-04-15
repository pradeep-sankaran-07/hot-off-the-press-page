import { useState, useEffect, useRef } from "react";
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

//  2025 feature sections data organized into 3 categories based on the roadmap
// Growth, Efficiency, Control

// Growth section
const growthSection = {
  id: "growth",
  title: "Growth",
  features: [
    // More Pre-Integrated Global Brands
        {
        "id": "gelato-hq",
        "title": "More Pre-Integrated Global Brands",
        "description": "Expand your business with instant access to more top-tier global print brands - now seamlessly integrated into GelatoConnect. These integrations aren't just about connectivity - they're about control and new revenue streams.",
        "howToUse": "• Easy access to global brands to grow your print volume\n• Plug & play integrations - up and running in days, not months\n• No manual order intake - orders automatically created in your workflow"
    },
    // Powerful AI-Estimator
        {
        "id": "ai-estimator",
        "title": "Powerful AI-Estimator",
        "description": "AI-Estimator is a smart estimation engine already in beta that instantly generates accurate job quotes using AI agents and your data. Just enter job details, and the AI fills in missing info, compares production options, and suggests optimized pricing.",
        "howToUse": "• Cut down admin costs in sales & estimation by 50%\n• Increase quote accuracy with AI recommendations\n• Improve win rates with fast responses & optimized pricing"
    },
    // Streamlined Personalised Order Handling
        {
        "id": "streamlined-personalised-order-handling",
        "title": "Streamlined Personalised Order Handling",
        "description": "Unlock new opportunities for personalised orders with features designed to streamline how your customers create and manage custom products. Whether enabling B2C end-customers to design their own products or giving B2B customers control over design approval, these capabilities make personalisation seamless and efficient.",
        "howToUse": "• Allow end-customers to upload images and create personalised products using design editor on Shopify stores\n• Receive personalised orders from Shopify, Etsy and WooCommerce storefronts automatically placed on hold until designs are uploaded\n• Orders flow seamlessly into GelatoConnect Workflow after personalised designs have been provided"
    }
  ],
  bgColor: "bg-gray-100"
};

// Efficiency section
const efficiencySection = {
  id: "efficiency",
  title: "Efficiency",
  features: [
    // Workflow Builder: Smart Production Paths
        {
        "id": "workflow-builder",
        "title": "Workflow Builder: Smart Production Paths",
        "description": "Production Paths revolutionizes how you manage print jobs within your Workflow Builder. This intelligent system dynamically routes jobs across available machines, automatically handles machine breakdowns, and ensures flawless production tracking.",
        "howToUse": "• Smart setup with pre-validated path sets - zero guesswork\n• Uninterrupted output with automatic failover\n• Built-in quality control cuts errors and rework"
    },
    // Imposition: Adaptive Templates
        {
        "id": "next-gen-imposition",
        "title": "Imposition: Adaptive Templates",
        "description": "Adaptive Imposition Templates are intelligent, rule-driven layouts that dynamically adjust to changes in production context — such as press availability, post-press constraints, sheet size, job volume, and order mix — without requiring manual redesign. These templates are built with embedded logic and constraints that allow them to respond in real-time to signals from the workflow system.",
        "howToUse": "• Guided Setup: Step-by-step wizard for your product type and production needs\n• AI-Powered Recommendations: Intelligently suggests the best template based on your inputs\n• Flexible, No-Code Design: One-click features for registration marks, trim marks, and conditional logic\n• Workflow Integration: Variables like job quantity and dispatch date flow automatically"
    },
    // Production Tracking and Operator Console
        {
        "id": "production-tracker",
        "title": "Production Tracking and Operator Console",
        "description": "A complete overhaul of GelatoConnect's floor operations interface, built to empower operators with clarity, control, and confidence. This next-generation console transforms how your team manages production workflows.",
        "howToUse": "• Clear Job Visibility: See current job, active path, and machine at a glance\n• Smart Machine Switching: Only compatible options shown, settings update automatically\n• Manager Insights: Track usage, spot bottlenecks, redistribute jobs efficiently\n• Faster Recovery: Dynamic rerouting minimizes downtime and manual mistakes"
    },
    // AI Wizard for Workflow Setup
        {
        "id": "ai-workflow-wizard",
        "title": "AI Wizard for Workflow Setup",
        "description": "An AI-driven wizard guiding users through creating and configuring new production workflows. It ensures workflows are configured correctly and optimally from their inception, the AI assistant proactively minimizes future validation challenges and increases overall confidence in workflow performance.",
        "howToUse": "• Faster Deployment: Get new workflows live quickly with intelligent, guided setup\n• Reduced Errors: AI-powered suggestions and validation minimize configuration mistakes\n• Empowered Users: New managers become proficient faster, lowering training overhead"
    },

    // Smart Packaging Recommendations
        {
        "id": "smart-packaging-recommendations",
        "title": "Smart Packaging Recommendations",
        "description": "Smart Packaging Recommendations give partners clear, data-driven box suggestions for every shipment, showing the risks and costs of overriding them. AI and real-time carrier data help choose optimal packaging, prevent costly surprises, and ensure all decisions are visible and traceable—making logistics more efficient and trustworthy for both Gelato and partners.",
        "howToUse": "• Avoid Unexpected Shipping Costs: Prevent costly surcharges by using precise box recommendations based on real shipping rules\n• Empower Partners with Transparency: Partners see recommendations, understand cost implications, and can upload their own box options\n• AI-Driven Optimization: AI continuously analyzes shipping data, flags patterns, and suggests smarter packaging choices over time"
    },
    // Intelligent Batching Rules
        {
        "id": "intelligent-batching-rules",
        "title": "Intelligent Batching Rules",
        "description": "Intelligent Batching Rules let PSPs define how print jobs are grouped for production—once—and apply those rules seamlessly across multiple workflows. This gives PSPs flexibility to optimize efficiency, reduce waste, and handle more complex production strategies without duplicating effort in every workflow.",
        "howToUse": "• Maximize Production Efficiency: Batch jobs by attributes like substrate, color, size, or delivery date to minimize machine changeovers\n• Build Once, Reuse Everywhere: Create batching rules independently of workflows and apply them across different products without reconfiguration\n• Enable Advanced Production Strategies: Unlock sophisticated batching possibilities like dynamic thresholds or AI-driven batch creation"
    },
    // AI Wizard for Imposition Setup
        {
        "id": "ai-imposition-wizard",
        "title": "AI Wizard for Imposition Setup",
        "description": "An intelligent setup wizard that replaces the blank-slate experience for creating imposition templates. It adapts to different product types, captures PSP-specific requirements, and recommends the right settings and Gelato templates—reducing errors and making imposition faster and more reliable.",
        "howToUse": "• Simplify Complex Setup: Clear guidance through imposition variables avoiding trial-and-error\n• Reduce Errors and Rework: Intelligent defaults prevent mistakes like missing pages or wrong layouts\n• Speed Up Production: Quickly apply proven templates and preview layouts for consistency"
    },
    // AI-powered Packaging Slips
        {
        "id": "ai-packaging-slips",
        "title": "AI-powered Packaging Slips",
        "description": "Transform a sample packing slip into a smart, reusable template that dynamically updates with customer data, order details, and brand-specific designs. This ensures every shipment looks professional, accurate, and fully on-brand—even when handling complex orders for multiple clients.",
        "howToUse": "• Ensure Perfect Brand Consistency: Automatically generates packing slips that reflect each brand's look, feel, and required details\n• Save Time and Reduce Errors: Eliminates repetitive setup work by turning a single sample slip into a dynamic template\n• Support Complex Client Needs: Easily handles single or multiple packing slips per order for diverse business requirements"
    },


  ],
  bgColor: "bg-white"
};

// Control section
const controlSection = {
  id: "control",
  title: "Control",
  features: [
    // Enhanced Troubleshooting
        {
        "id": "enhanced-troubleshooting",
        "title": "Enhanced Troubleshooting",
        "description": "Order management is getting a major upgrade with a redesigned Manage Orders interface that consolidates everything you need into one streamlined view. With AI-powered troubleshooting agents, you can resolve order issues smarter and faster.",
        "howToUse": "• Smarter search & filtering to easily locate problematic orders\n• Unified order view - access all info in one comprehensive page\n• AI-powered troubleshooting agents minimize delays and reduce manual resolution time"
    },
    // Logistics Pricing & Billing Automation
        {
        "id": "logistics-billing",
        "title": "Logistics Pricing & Billing Automation",
        "description": "A new, improved system in Gelato Connect Logistics (GCL) that ensures 100% accurate shipping costs by aligning your charges with real carrier contracts, rate APIs, and invoices — down to the last surcharge and packaging rule.",
        "howToUse": "• Greater transparency and fewer billing surprises\n• Optimize cash flow with accurate costs and faster weekly invoicing\n• Smart bundling of multi-product shipments with correct dimensional weight"
    },
    // Content Moderation  
    {
        "id": "content-moderation",
        "title": "Content Moderation",
        "description": "Advanced content filtering and moderation tools to ensure quality control and compliance across all customer uploads and order content. Automatically detect and flag inappropriate content, copyright issues, and quality concerns.",
        "howToUse": "• Automatically screen customer uploads for inappropriate content\n• Detect potential copyright violations before production\n• Maintain quality standards with intelligent content analysis"
    },
    // Configurable Packaging Workflow
        {
        "id": "configurable-packaging-workflow",
        "title": "Configurable Packaging Workflow",
        "description": "A self-service system for configuring packaging checks in GelatoConnect. This enables PSPs to independently set up, modify, and preview packaging validations—such as barcode scans, quantity checks, and product-specific verifications—without requiring engineering support. This shift reduces operational overhead, accelerates partner onboarding, and scales more efficiently with product and partner growth.",
        "howToUse": "• Faster Onboarding: No waiting for engineering to implement custom rules\n• More Flexibility: Easily tailor checks for different product types and packaging scenarios\n• Improved Efficiency: Reduce manual errors and optimize throughput with AI-backed recommendations\n• Better Visibility: Preview and test packaging checks before publishing them"
    },
    // Pricing and Invoicing for SKU-Based Work
        {
        "id": "pricing-invoicing-sku",
        "title": "Pricing and Invoicing for SKU-Based Work",
        "description": "Enables customers to define and store their own production and packaging pricing tables directly in GelatoConnect Workflow. Costs are automatically calculated and displayed in production summaries, simplifying invoicing, reducing manual work, and ensuring customers can scale without operational bottlenecks.",
        "howToUse": "• Automate and Simplify Invoicing: Embeds customer-specific cost logic into production summaries\n• Reduce Errors and Admin Overhead: Prevents human mistakes during invoice preparation\n• Support Scalable Growth: Empowers fast-growing PSPs to handle complex SKU-based pricing structures"
    }
  ],
  bgColor: "bg-gray-100"
};

// Combining all main sections
const mainSections = [
  growthSection,
  efficiencySection,
  controlSection
];

// Beyond Q1 2026 features section
const moreWaysToWinSection = {
  id: "beyond-q3",
  title: "Beyond Q1 2026",
  moreWaysToWin: true,
  features: [
    // AI-Powered MIS
    {
        "id": "ai-mis",
        "title": "AI-Powered MIS",
        "description": "Go beyond traditional print management with full suite of AI-driven MIS capabilities within GelatoConnect. With this you can finally manage both your job-based and SKU-based orders within a single efficient platform.",
        "howToUse": "• Cut down admin costs by up to 50%\n• Improve profitability through AI driven estimation & scheduling\n• Unlock deeper end-to-end operational intelligence"
    },
    // Direct Mail Packaging and Labels
    {
        "id": "direct-mail-packaging",
        "title": "Direct Mail Packaging and Labels",
        "description": "Expand your product portfolio easily through GelatoConnect and seamlessly support specialized production capabilities and integrations for high-demand direct mail campaigns, diverse custom packaging solutions, and label printing, all managed within the platform.",
        "howToUse": "• Tap into new high-growth opportunities\n• Offer a wider range of products to your customers\n• Insights across all your operations to boost profitability"
    },
    // End-to-End CO2 Tracking
    {
        "id": "co2-tracking",
        "title": "End-to-End CO2 Tracking",
        "description": "Meet growing sustainability demands with integrated CO2 tracking. This tool will automatically calculate and report the estimated carbon footprint of orders you produce withGelatoConnect, leveraging data from material sourcing, localized production, and optimized logistics for transparent environmental impact assessment.",
        "howToUse": "• Provide verifiable CO2 emissions data per order for reporting\n• Enhance brand trust and meet eco-conscious customer expectations\n• Identify opportunities for environmental impact reduction"
    },
    // Machine Connectivity and Insights
    {
        "id": "machine-connectivity",
        "title": "Machine Connectivity and Insights",
        "description": "Achieve unparalleled shop floor visibility with enhanced machine connectivity. Integrate deeper with a wider range of production equipment for richer real-time performance data, predictive maintenance alerts, and actionable operational insights delivered directly through GelatoConnect, optimizing uptime and throughput.",
        "howToUse": "• Maximize equipment effectiveness with real-time performance monitoring\n• Reduce costly machine downtime through AI-driven maintenance alerts\n• Gain actionable shop floor insight"
    }
  ],
  bgColor: "bg-gray-100"
};

export default function Q3Release() {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  
  // Set document title
  useEffect(() => {
    document.title = " 2025 Roadmap | GelatoConnect";
    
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
                         sectionId === "beyond-" ||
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
        className={`fixed top-0 left-0 z-50 ${isMobile ? 'w-full' : 'w-64 h-full'} transition-opacity duration-300`}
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
            title="Q4 2025 & Q1 2026 Roadmap"
            subtitle="Designed to help print businesses grow faster run leaner and stay in control"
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
              ...(growthSection.features || []).map(feature => ({ ...feature, category: "Growth" as const })),
              ...(efficiencySection.features || []).map(feature => ({ ...feature, category: "Efficiency" as const })),
              ...(controlSection.features || []).map(feature => ({ ...feature, category: "Control" as const })),
              ...(moreWaysToWinSection.features || []).map(feature => ({ ...feature, category: "Beyond Q1 2026" as const }))
            ]}
            scrollToSection={scrollToSection}
          />
        </div>
        
        {/* Feature Sections with first section having the slide-up animation */}
        <div className={`relative z-20 mt-16 ${isMobile ? 'ml-0' : 'md:ml-64'}`}>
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
        <footer className={`bg-black text-gray-400 py-12 px-6 ${isMobile ? '' : 'md:ml-64'}`}>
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
}