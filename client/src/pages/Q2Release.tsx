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

// Q2 2025 feature sections data organized into 3 categories based on the roadmap
// Growth, Efficiency, Control

// Growth section
const growthSection = {
  id: "growth",
  title: "Growth",
  features: [
    // Connectors Interface for Order Intake
    {
      id: "customer-connectors",
      title: "Flexible Order Intake",
      description: "Managing multiple order intake methods doesn't need to be complex. With GelatoConnect's Connectors Interface, you can easily view, compare, and configure the optimal order ingestion methods for their business and customers - all in one place and completely self serve.",
      howToUse: "• Standardize connections across multiple systems\n• Speed up onboarding of new customers\n• Reduce IT effort and costs"
    },
    // Gelato Headquarters (HQ)
    {
      id: "gelato-hq",
      title: "More Pre-Integrated Brands",
      description: "We are integrating more print brands and their catalogs into GelatoConnect such that it becomes easy and efficient for you to fulfill orders for them, or find new revenue opportunities. We call this service Gelato Headquarters (HQ) for brands - where they can add new PSPs to their network, monitor orders and get full control over their orders sent to GelatoConnect PSPs.",
      howToUse: "• Easy access to brands to grow your volume\n• Plug & play integrations with brands\n• Real-time performance metrics and alerts"
    },
    // Self Serve DTG Integration for Brother, Kornit, Aeoon Machines
    {
      id: "apparel-dtg",
      title: "Apparel DTG Integration",
      description: "A self-service setup flow that allows you to connect Brother, Kornit, and Aeoon Direct-to-Garment (DTG) machines directly to GelatoConnect. No engineering needed — you can configure machines, validate settings, and begin fulfilling DTG orders in hours.",
      howToUse: "• Support for all major DTG machine vendors\n• No development or engineering required\n• Go live in hours instead of weeks or months"
    },
    // Apparel DTF Workflow
    {
      id: "apparel-dtf",
      title: "Enhanced DTF Workflow",
      description: "Specialized workflow for Direct-to-Film (DTF) printing processes. The system guides users through the specific requirements of DTF printing, including the matching of the blank garment with the film transfer at the heat press.",
      howToUse: "• Streamlined DTF production workflow\n• Optimized for apparel-specific requirements\n• Seamless integration from picking to dispatch"
    },
    // Just in Time Apparel Workflow
    {
      id: "apparel-jit",
      title: "Just-in-Time inventory management",
      description: "Our Just-in-Time (JIT) workflow is designed to streamline procurement and production of JIT SKUs across all fulfillment partners. By improving SKU visibility, integrating with your preferred suppliers, having end-to-end tracking and fulfillment coordination, you can confidently handle JIT orders to meet your SLAs.",
      howToUse: "• Eliminate delays from missing stock information\n• Improve coordination between procurement and production\n• Reduce manual intervention in JIT processes"
    }
  ],
  bgColor: "bg-gray-100"
};

// Efficiency section
const efficiencySection = {
  id: "efficiency",
  title: "Efficiency",
  features: [
    // Workflow Builder
    {
      id: "workflow-builder",
      title: "Best-In-Class Workflow Builder",
      description: "Workflow Builder is the engine behind true production agility. Built within GelatoConnect's Workflow, this intelligent tool gives you complete control over how every order is produced—automatically, accurately, and at scale.",
      howToUse: "• Create automated production flows visually\n• Reduce errors with enforced preflight checks\n• Scale production without adding staff"
    },
    // Next Gen Imposition Engine
    {
      id: "next-gen-imposition",
      title: "Next-Gen Imposition Engine",
      description: "Our Next Gen Imposition Engine combines intelligent automation with unmatched flexibility to streamline your print production workflow. With AI-powered template generation and live previews, you will eliminate costly errors while significantly reducing setup time. Get access to a repository of imposition templates for most common products and production processes.",
      howToUse: "• Reduce plate preparation time by up to 70%\n• Eliminate costly errors with AI-powered templates\n• Support for all popular products and machines"
    },
    // AI-Estimator
    {
      id: "ai-estimator",
      title: "Powerful AI-Estimator",
      description: "AI-Estimator is a smart estimation engine designed to instantly generate accurate job quotes using AI and historical production data. This is our first step towards an AI-powered MIS. Just enter job details, and the AI fills in missing info, compares production options, and suggests optimized pricing.",
      howToUse: "• Cut down admin costs in sales & estimation by 50%\n• Increase quote accuracy with AI recommendations\n• Improve win rates with fast responses & optimized pricing"
    },
    // Intelligent Shipping Cost Optimizer
    {
      id: "cost-optimization",
      title: "Intelligent Shipping Cost Optimizer",
      description: "Let Gelato's improved AI cost algorithms automatically choose the most cost-efficient shipping option for every package you send. It reviews your specific needs in real time and makes intelligent decisions — so you save money without lifting a finger.",
      howToUse: "• Lower shipping costs automatically\n• Eliminate manual carrier selection\n• Improve margins while maintaining service levels"
    },
    // Aggregated packages
    {
      id: "aggregated-packaging",
      title: "Package aggregator",
      description: "The aggregated packages feature lets you group multiple smaller packages into a single, larger shipment—reducing the number of individual shipments you need to send. This helps you lower shipping costs, streamline logistics, and simplify your daily operations.",
      howToUse: "• Reduce shipping costs by consolidating packages\n• Decrease packaging material usage\n• Maintain accurate packing documentation"
    },
    // Real-Time Splitting and Partial Shipments
    {
      id: "real-time-splitting",
      title: "Real-Time Splitting and Partial Shipments",
      description: "This package splitting feature gives you the flexibility to handle real-world packaging exceptions that automation can't predict. You can manually split packages, create extra shipping labels, and ensure packing slips reflect exactly what's being shipped.",
      howToUse: "• Handle complex shipping scenarios flexibly\n• Ship partial orders when needed\n• Create accurate documentation automatically"
    }
  ],
  bgColor: "bg-white"
};

// Control section
const controlSection = {
  id: "control",
  title: "Control",
  features: [
    // Packaging checks configuration with previews
    {
      id: "packaging-checks",
      title: "Fully Configurable Packaging Checks",
      description: "Our packaging alerts feature let you set up packaging checks through a flexible, easy-to-use interface—no engineering help needed. You can create, enable, or adjust checks based on product, customer, shipping method, pack station, operator and more.",
      howToUse: "• Create customized quality control gates\n• Preview packaging alerts before activating\n• Configure without engineering support"
    },
    // End-to-End Cost Management Tools (GCL)
    {
      id: "cost-management",
      title: "Shipping Cost Management Tools",
      description: "Take full control of your shipping costs with flexible markup tools, detailed cost reporting, and clear visibility into your negotiated rate cards. You can set custom pricing rules for your own operations or your customers.",
      howToUse: "• Turn shipping into a revenue opportunity\n• Gain clear visibility into logistics spend\n• Eliminate invoice discrepancies"
    },
    // Self-Serve Carrier Setup Tools (GCL)
    {
      id: "carrier-setup",
      title: "Set-up Your Own Carrier Accounts",
      description: "Use your own carrier accounts, upload your credentials directly, and control which carriers are available to you and your customers — all from one place. GelatoConnect will make it simple and fully self-serve.",
      howToUse: "• Use preferred carrier accounts\n• Manage carrier access permissions\n• Self-serve onboarding without IT support"
    },
    // Automated Paper Stock Consumption
    {
      id: "machine-integrations",
      title: "Automated Paper Stock Consumption",
      description: "GelatoConnect will enable automatic tracking and detection of paper stock by capturing real-time consumption data directly from production machines. It listens to machine job events across your workflows/MIS and updates inventory levels accordingly.",
      howToUse: "• Eliminate manual stock updates\n• Increase inventory accuracy\n• Prevent stock outs with real-time data"
    },
    // Accounting Software Integrations
    {
      id: "accounting-integrations",
      title: "Accounting Software Integrations",
      description: "Accounting software integrations enables seamless synchronization between procurement workflows and external accounting systems. When a purchase order is created or an invoice is uploaded, the corresponding records are automatically generated in connected accounting software.",
      howToUse: "• Eliminate double data entry\n• Reduce accounting errors\n• Accelerate month-end close processes"
    },
    // Accelerate availability of integrations with GCP suppliers
    {
      id: "gcp-suppliers",
      title: "Integration with top Apparel Suppliers",
      description: "We are expanding the supplier network by integrating directly with top-tier apparel suppliers across Europe and the US. This provides access to a diverse catalog of blank garments from multiple high-quality sources.",
      howToUse: "• Access premium apparel suppliers\n• View real-time stock availability\n• Automate replenishment processes"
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

// Beyond Q2 features section
const moreWaysToWinSection = {
  id: "beyond-q2",
  title: "Beyond Q2",
  moreWaysToWin: true,
  features: [
    // AI-powered MIS system
    {
      id: "ai-mis",
      title: "AI-Powered MIS System",
      description: "Go beyond traditional print management with full suite of AI-driven MIS capabilities within GelatoConnect. With this you can finally manage both your job-based and SKU-based orders within a single efficient platform.",
      howToUse: "• Cut down admin costs by up to 50%\n• Improve profitability through AI driven estimation & scheduling\n• Unlock deeper end-to-end operational intelligence"
    },
    // Direct mail, packaging & labels
    {
      id: "direct-mail-packaging",
      title: "Direct Mail, Packaging and Labels",
      description: "Expand your product portfolio easily through GelatoConnect and seamlessly support specialized production capabilities and integrations for high-demand direct mail campaigns, diverse custom packaging solutions, and label printing, all managed within the platform.",
      howToUse: "• Tap into new, high-growth opportunities\n• Offer a wider range of products to your customers\n• Insights across all your operations to boost profitability"
    },
    // End-to-End CO2 tracking
    {
      id: "co2-tracking",
      title: "End-to-End CO2 Tracking",
      description: "Meet growing sustainability demands with integrated CO2 tracking. This tool will automatically calculate and report the estimated carbon footprint of orders you produce withGelatoConnect, leveraging data from material sourcing, localized production, and optimized logistics for transparent environmental impact assessment.",
      howToUse: "• Provide verifiable CO2 emissions data per order for reporting\n• Enhance brand trust and meet eco-conscious customer expectations\n• Identify opportunities for environmental impact reduction"
    },
    // Machine connectivity & insights
    {
      id: "machine-connectivity",
      title: "Machine Connectivity and Insights",
      description: "Achieve unparalleled shop floor visibility with enhanced machine connectivity. Integrate deeper with a wider range of production equipment for richer real-time performance data, predictive maintenance alerts, and actionable operational insights delivered directly through GelatoConnect, optimizing uptime and throughput.",
      howToUse: "• Maximize equipment effectiveness with real-time performance monitoring\n• Reduce costly machine downtime through AI-driven maintenance alerts\n• Gain actionable shop floor insight"
    }
  ],
  bgColor: "bg-gray-100"
};

export default function Q2Release() {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  
  // Set document title
  useEffect(() => {
    document.title = "Q2 2025 Roadmap | GelatoConnect";
    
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
  
  // Navigation fade in exactly when first feature section comes into view
  const navOpacity = useTransform(scrollYProgress, [0.20, 0.22], [0, 1]);
  
  // First section animation - slide up as hero fades out
  const firstSectionTranslateY = useTransform(scrollYProgress, [0, 0.15], [100, 0]);
  
  // Function to scroll to a section or specific feature when navigating
  const scrollToSection = (sectionId: string) => {
    // Console log for debugging the navigation
    console.log("scrollToSection called with ID:", sectionId);
    
    // Close mobile menu if open
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
    
    if (sectionId === "hero") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      return;
    }
    
    // Check if this is a feature ID or section ID
    const isFeatureId = !(sectionId === "growth" || 
                         sectionId === "efficiency" || 
                         sectionId === "control" || 
                         sectionId === "beyond-q2" ||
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
              ...moreWaysToWinSection.features.map(feature => ({ ...feature, category: "Beyond Q2" as const }))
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