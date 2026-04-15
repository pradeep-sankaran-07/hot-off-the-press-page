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

// Growth section - 5 features
const growthSection = {
  id: "growth",
  title: "Growth",
  features: [
    {
      id: "b2b-web-to-print-ftp",
      title: "B2B web-to-print support & FTP order ingestion",
      description: "Enhanced integrations for B2B storefronts like Infigo and Pressero (e.g., real-time inventory visibility) and new ways to ingest orders (e.g., FTP) with a seamless order flow for your corporate clients.",
      howToUse: "• Seamless integration with Infigo and Pressero storefronts; ingest orders via FTP\n• Real-time inventory visibility for B2B buyers\n• Manage all your stores connectivity and order ingestion in one place"
    },
    {
      id: "store-link-pod-platform",
      title: "Fully white-label POD platform: Store Link",
      description: "Set and show prices directly in Store Link on a per customer level, setup any product with your print areas + print technologies, let your customers sign-up themselves and charge them on credit card to get the money upfront.",
      howToUse: "• Set customer specific pricing and customers see it directly in their catalog\n• Offer customers apparel with any number and combinations of your own defined print area locations and sizes\n• Get money upfront from your customer via credit card payments"
    },
    {
      id: "extended-embroidery-support",
      title: "Extended Embroidery Support",
      description: "Full end-to-end support for embroidery workflows within GelatoConnect. This includes specific station interfaces for stitching machines and the ability to bundle embroidery items with DTG and DTF prints in a single order.",
      howToUse: "• Expand your service offering with native embroidery support\n• Manage mixed-method orders (Print + Stitch) in one workflow\n• Specialized operator interfaces for major embroidery machines"
    },
    {
      id: "more-pre-integrated-global-brands",
      title: "More Pre-Integrated Global Brands",
      description: "Expand your business with instant access to more top-tier global print brands - now seamlessly integrated into GelatoConnect. These integrations aren't just about connectivity - they're about control and new revenue streams.",
      howToUse: "• Easy access to global brands to grow your print volume\n• Plug & play integrations - up and running in days, not months\n• No manual order intake - orders automatically created in your workflow"
    },
    {
      id: "rate-shopping-cost-intelligence",
      title: "Rate Shopping & Cost Intelligence Dashboard",
      description: "A strategic logistics tool that allows you to upload your own carrier rate cards. The system compares your negotiated rates against Gelato's network rates, facilitating rate-shopping and savings opportunities per shipment.",
      howToUse: "• Rate-shop per shipment your negotiated carrier rates vs. Gelato rates\n• Visualize shipping ROI and savings in real-time\n• Optimize carrier selection to protect margins"
    }
  ],
  bgColor: "bg-gray-100"
};

// MIS expansion section - 2 features (horizontal timeline between main columns and Beyond Q1)
const misExpansionSection = {
  id: "mis-expansion",
  title: "MIS expansion",
  features: [
    {
      id: "ai-estimator-upgrade",
      title: "AI-Estimator Upgrade",
      description: "Key enhancements to the existing AI-Estimator: multi-product estimates, bulk Excel RFQs, and enhanced support for packaging, direct mail and labels",
      howToUse: "• Quote more jobs in less time with flexible logic that matches real production\n• Win more work with fast multi-product, packaging, direct mail and label estimates\n• Remove manual effort by letting AI estimate entire RFQs with excel import"
    },
    {
      id: "ai-powered-mis",
      title: "AI-Powered MIS",
      description: "Go beyond traditional print management with full suite of AI-driven MIS capabilities within GelatoConnect. With this you can finally manage both your job-based and SKU-based orders within a single efficient platform.",
      howToUse: "• Cut down admin costs by up to 50%\n• Improve profitability through AI driven estimation & scheduling\n• Unlock deeper end-to-end operational intelligence"
    }
  ],
  bgColor: "#FAF6EF"
};

// Efficiency section - 6 features (after moving MIS features out)
const efficiencySection = {
  id: "efficiency",
  title: "Efficiency",
  features: [
    {
      id: "advanced-apparel-product-engine",
      title: "Advanced Apparel Product Engine",
      description: "A fundamental upgrade to how apparel is defined, moving beyond rigid templates. Allowing for flexible print area definitions and complex SKU configurations to handle high-volume, multi-placement orders.",
      howToUse: "• Support complex apparel products with multiple custom print areas\n• Seamlessly map vendor SKUs to production workflows\n• Unlock high-volume capacity for major apparel brands"
    },
    {
      id: "ai-workflow-assistant",
      title: "Workflow Assistant",
      description: "An AI-driven wizard guiding users through creating and configuring new production workflows. It ensures workflows are configured correctly and optimally from their inception, the AI assistant proactively minimizes future validation challenges and increases overall confidence in workflow performance.",
      howToUse: "• Faster Deployment: Get new workflows live quickly with intelligent, guided setup\n• Reduced Errors: AI-powered suggestions and validation minimize configuration mistakes\n• Empowered Users: New managers become proficient faster, lowering training overhead"
    },
    {
      id: "production-path-prioritization",
      title: "Production Path Prioritization",
      description: "Advanced queue management that allows you to define rules for job routing within your facility. Prioritize jobs based on volume, delivery SLA, or machine availability to ensure your most critical work always moves first.",
      howToUse: "• Optimize machine utilization based on real-time availability\n• Prioritize high-value or rush orders automatically\n• Visualize and manage production bottlenecks"
    },
    {
      id: "machine-integration-jdf-jmf",
      title: "Machine Integration & JDF/JMF Direct Press Connectivity",
      description: "Direct JDF/JMF integration with major digital and commercial presses. This removes the need for middleware, allowing files to flow directly to the digital front end (DFE) of your machines and get live production statuses.",
      howToUse: "• Direct connectivity to presses\n• Remove costs and latency of third-party middleware\n• Automate job submission to the press DFE and get live production statuses"
    },
    {
      id: "ai-powered-user-experience",
      title: "AI Powered User Experience",
      description: "With our AI-Guided self-driving experience you rapidly configure GelatoConnect for your operations ensuring you are live and productive in hours, not weeks, and includes an in-app AI assistant for instant troubleshooting.",
      howToUse: "• Reduce onboarding time from weeks to days\n• Self-serve configuration of complex product and workflow setups\n• 24/7 guided assistance for setup and troubleshooting"
    },
    {
      id: "pre-flight-templating",
      title: "Pre-Flight Templating",
      description: "Simplify complex pre-press workflows by consolidating multiple pre-flight activities into reusable templates. Define all your pre-press steps—rotations, bleeds, color adjustments, page manipulations—in a visual editor, then apply them to workflows with a single activity. No more juggling dozens of individual steps or writing JavaScript for basic transformations.",
      howToUse: "• Reduce workflow complexity by consolidating 10+ pre-flight activities into one template\n• Visual pre-press configuration—no coding required for standard transformations\n• Reusable templates accelerate setup for new products and workflow"
    }
  ],
  bgColor: "bg-white"
};

// Control section - 5 features
const controlSection = {
  id: "control",
  title: "Control",
  features: [
    {
      id: "pricing-invoicing-sku",
      title: "Pricing and Invoicing for SKU-Based Work",
      description: "Enables customers to define and store their own production and packaging pricing tables directly in GelatoConnect Workflow. Costs are automatically calculated and displayed in production summaries, simplifying invoicing, reducing manual work, and ensuring customers can scale without operational bottlenecks.",
      howToUse: "• Embeds customer-specific cost logic into production summaries\n• Prevents human mistakes during invoice preparation\n• Empowers fast-growing PSPs to handle complex SKU-based pricing structures"
    },
    {
      id: "auto-consumption-paper-stock",
      title: "Auto-consumption paper stock",
      description: "Integration with production machines to automatically track paper usage. The system calculates stock consumption in real-time based on print jobs, ensuring your inventory levels in GelatoConnect match reality.",
      howToUse: "• Real-time inventory accuracy based on actual production\n• Automate JIT (Just-in-Time) ordering for paper stock\n• Reduce waste with precise material tracking"
    },
    {
      id: "enhanced-troubleshooting",
      title: "Enhanced Troubleshooting",
      description: "Order management is getting a major upgrade with a redesigned Manage Orders interface that consolidates everything you need into one streamlined view. With AI-powered troubleshooting agents, you can resolve order issues smarter and faster.",
      howToUse: "• Smarter search & filtering to easily locate problematic orders\n• Unified order view - access all info in one comprehensive page\n• AI-powered troubleshooting agents minimize delays and reduce manual resolution time"
    },
    {
      id: "ai-anomaly-detection-surcharges",
      title: "AI-powered anomaly detection to flag unexpected carrier surcharges",
      description: "An intelligent financial control that scans carrier invoices for anomalies. It automatically flags unexpected surcharges or billing errors, ensuring you never overpay for shipping and giving you full billing transparency.",
      howToUse: "• Automatically detect billing errors and surcharges\n• Avoid overpayment on shipping invoices\n• Streamline carrier reconciliation processes"
    },
    {
      id: "direct-rip-submission-cloud-to-print",
      title: "Direct RIP submission & Cloud-to-print",
      description: "Send print files directly from GelatoConnect to your print machines with automated RIP processing and paper profile configuration. Eliminate manual workflows, local FTP dependencies, and vendor-specific software while gaining flexibility to move jobs between machines with automatic re-imposition.",
      howToUse: "• Direct submission to RIP software with automated paper profile application—no manual configuration needed\n• Download print files from cloud only when needed, eliminating local FTP server management\n• Move jobs between different machines seamlessly with automatic re-imposition when one is down or at capacity\n• Real-time visibility into print job status from plate generation through machine queuing"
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

// Beyond Q1 features section
const moreWaysToWinSection = {
  id: "beyond-q1",
  title: "Beyond Q1",
  moreWaysToWin: true,
  features: [
    {
      id: "direct-mail-packaging",
      title: "Direct Mail Packaging and Labels",
      description: "Expand your product portfolio easily through GelatoConnect and seamlessly support specialized production capabilities and integrations for high-demand direct mail campaigns, diverse custom packaging solutions, and label printing, all managed within the platform.",
      howToUse: "• Tap into new high-growth opportunities\n• Offer a wider range of products to your customers\n• Insights across all your operations to boost profitability"
    },
    {
      id: "co2-tracking",
      title: "End-to-End CO2 Tracking",
      description: "Meet growing sustainability demands with integrated CO2 tracking. This tool will automatically calculate and report the estimated carbon footprint of orders you produce with GelatoConnect, leveraging data from material sourcing, localized production, and optimized logistics for transparent environmental impact assessment.",
      howToUse: "• Provide verifiable CO2 emissions data per order for reporting\n• Enhance brand trust and meet eco-conscious customer expectations\n• Identify opportunities for environmental impact reduction"
    },
    {
      id: "machine-connectivity",
      title: "Machine Connectivity and Insights",
      description: "Achieve unparalleled shop floor visibility with enhanced machine connectivity. Integrate deeper with a wider range of production equipment for richer real-time performance data, predictive maintenance alerts, and actionable operational insights delivered directly through GelatoConnect, optimizing uptime and throughput.",
      howToUse: "• Maximize equipment effectiveness with real-time performance monitoring\n• Reduce costly machine downtime through AI-driven maintenance alerts\n• Gain actionable shop floor insight"
    },
    {
      id: "content-moderation",
      title: "Content Moderation",
      description: "Advanced content filtering and moderation tools to ensure quality control and compliance across all customer uploads and order content. Automatically detect and flag inappropriate content, copyright issues, and quality concerns.",
      howToUse: "• Automatically screen customer uploads for inappropriate content\n• Detect potential copyright violations before production\n• Maintain quality standards with intelligent content analysis"
    }
  ],
  bgColor: "bg-gray-100"
};

export default function Q4Q1Release() {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | undefined>(undefined);
  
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
                         sectionId === "mis-expansion" ||
                         sectionId === "beyond-q1" ||
                         sectionId === "roadmap-overview");
    
    // First, try to find the feature element directly
    if (isFeatureId) {
      console.log("Identified as feature ID:", sectionId);
      
      const featureElement = document.getElementById(sectionId);
      
      if (featureElement) {
        console.log("Feature element found directly by ID");
        const yOffset = -120;
        const y = featureElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
        return;
      } else {
        console.log("Feature element NOT found directly by ID, trying alternative methods");
      }
      
      let parentSectionId = ""; 
      let matchedFeature = null;
      
      // Check which section contains this feature
      for (const section of [...mainSections, misExpansionSection, moreWaysToWinSection]) {
        const feature = section.features.find(f => f.id === sectionId);
        if (feature) {
          parentSectionId = section.id;
          matchedFeature = feature;
          console.log(`Found feature "${sectionId}" in section "${parentSectionId}"`);
          break;
        }
      }
      
      if (parentSectionId) {
        const sectionElement = sectionRefs.current[parentSectionId];
        if (sectionElement) {
          const yOffset = -80;
          const y = sectionElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
          
          window.scrollTo({
            top: y,
            behavior: "smooth"
          });
          
          setTimeout(() => {
            let featureEl = document.getElementById(sectionId);
            
            if (!featureEl && matchedFeature) {
              console.log("Trying to find feature by title:", matchedFeature.title);
              const sectionContainer = document.getElementById(parentSectionId);
              if (sectionContainer) {
                const headings = sectionContainer.querySelectorAll('h3');
                for (let i = 0; i < headings.length; i++) {
                  if (headings[i].textContent === matchedFeature.title) {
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
      const yOffset = -80;
      const y = sectionElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    }
  };
  
  // Initialize event listeners and services
  useEffect(() => {
    // Keep activeSection as "hero" on initial load - don't set to first section
    
    const handleScrollToFirstSection = () => {
      if (firstSectionRef.current) {
        const yOffset = -80;
        const y = firstSectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
      }
    };
    
    const heroButton = document.querySelector('[data-scroll-trigger="first-section"]');
    if (heroButton) {
      heroButton.addEventListener('click', handleScrollToFirstSection);
    }
    
    // Initialize upvote service
    UpvoteService.startAutoRefresh();
    
    return () => {
      if (heroButton) {
        heroButton.removeEventListener('click', handleScrollToFirstSection);
      }
      UpvoteService.stopAutoRefresh();
    };
  }, []);
  
  // Track active section using IntersectionObserver for accurate viewport detection
  useEffect(() => {
    // Collect all feature IDs
    const allFeatureIds: string[] = [];
    for (const section of [...mainSections, misExpansionSection, moreWaysToWinSection]) {
      for (const feature of section.features) {
        allFeatureIds.push(feature.id);
      }
    }
    
    // Track visibility ratios for each feature
    const visibilityMap = new Map<string, number>();
    
    // Create observer that tracks which feature is most visible
    const observer = new IntersectionObserver(
      (entries) => {
        // Only highlight features after user has scrolled past the hero section
        // Check if we're still at the top of the page (hero area)
        const scrollY = window.scrollY || window.pageYOffset;
        const heroHeight = heroRef.current?.offsetHeight || 400;
        
        // If we haven't scrolled past the hero, keep activeSection as "hero"
        if (scrollY < heroHeight * 0.5) {
          return;
        }
        
        // Update visibility map with current intersection ratios
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        });
        
        // Find the feature with highest visibility that's above threshold
        let maxRatio = 0;
        let mostVisibleFeatureId: string | null = null;
        
        visibilityMap.forEach((ratio, id) => {
          if (ratio > maxRatio && ratio > 0.1) {
            maxRatio = ratio;
            mostVisibleFeatureId = id;
          }
        });
        
        // Update active section if we found a visible feature
        if (mostVisibleFeatureId) {
          setActiveSection(mostVisibleFeatureId);
        }
      },
      {
        // Observe when feature enters the top 40% of viewport
        rootMargin: "-10% 0px -50% 0px",
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
      }
    );
    
    // Wait for DOM to be ready, then observe all feature elements
    const timeoutId = setTimeout(() => {
      allFeatureIds.forEach((featureId) => {
        const element = document.getElementById(featureId);
        if (element) {
          observer.observe(element);
        }
      });
    }, 500);
    
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen" style={{ backgroundColor: '#FAF6EF' }}>
      {/* Mobile Navigation */}
      {isMobile && (
        <div className="sticky top-0 z-50">
          <Navigation 
            sections={[...mainSections, misExpansionSection, moreWaysToWinSection]}
            activeSection={activeSection}
            scrollToSection={scrollToSection}
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
          />
        </div>
      )}
      
      {/* Desktop navigation */}
      {!isMobile && (
        <motion.div 
          className="fixed left-0 top-0 z-50 h-screen"
          style={{ opacity: 1 }}
        >
          <Navigation 
            sections={[...mainSections, misExpansionSection, moreWaysToWinSection]}
            activeSection={activeSection}
            scrollToSection={scrollToSection}
          />
        </motion.div>
      )}
      
      {/* Main content */}
      <div className={`relative ${isMobile ? '' : 'md:ml-64'}`}>
        {/* Hero Section */}
        <motion.div 
          ref={(el) => {
            if (el) {
              heroRef.current = el;
              sectionRefs.current['hero'] = el;
            }
          }}
          className="relative z-10"
        >
          <HeroSection 
            title="Q4 2025 & Q1 2026 Roadmap"
            subtitle="Designed to help print businesses grow faster, run leaner, and stay in control"
            onScrollButtonClick={() => {
              if (roadmapOverviewRef.current) {
                const yOffset = 20;
                const y = roadmapOverviewRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({
                  top: y,
                  behavior: "smooth"
                });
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
              ...misExpansionSection.features.map(feature => ({ ...feature, category: "MIS expansion" as const })),
              ...(moreWaysToWinSection.features || []).map(feature => ({ ...feature, category: "Beyond Q1" as const }))
            ]}
            scrollToSection={scrollToSection}
            activeSection={activeSection}
          />
        </div>
        
        {/* Feature Sections with first section having the slide-up animation */}
        <div className={`relative z-20 mt-16 ${isMobile ? 'ml-0' : 'md:ml-0'}`}>
          {mainSections.map((section, index) => (
            index === 0 ? (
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
          
          {/* MIS Expansion Section */}
          <FeatureSection
            key={misExpansionSection.id}
            id={misExpansionSection.id}
            title={misExpansionSection.title}
            features={misExpansionSection.features}
            bgColor={misExpansionSection.bgColor}
            ref={(el) => {
              if (el) {
                sectionRefs.current[misExpansionSection.id] = el;
              }
            }}
          />
        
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
        <footer 
          className={`py-12 px-6 ${isMobile ? '' : 'md:ml-0'}`}
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center border-t pt-8" style={{ borderColor: '#E5DECF' }}>
              <div className="mb-8 md:mb-0">
                <img 
                  src="/images/gelatoconnect-logo-white.png" 
                  alt="GelatoConnect Logo" 
                  className="h-auto w-auto max-h-8 max-w-[180px]"
                  style={{ filter: 'invert(1)' }}
                />
                <p className="text-sm mt-2" style={{ color: '#666666' }}>Q4 2025 & Q1 2026 Roadmap</p>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <a 
                  href="https://www.gelato.com/connect" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center transition-colors"
                  style={{ color: '#82BAD6' }}
                >
                  Learn more about GelatoConnect
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
            
            <div className="mt-8 text-center text-xs" style={{ color: '#999999' }}>
              <p>&copy; {new Date().getFullYear()} Gelato. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
      
      {/* Feedback Modal */}
      <FeedbackModal 
        isOpen={isFeedbackModalOpen} 
        onClose={() => setIsFeedbackModalOpen(false)}
        selectedFeatureId={selectedFeatureId}
      />
    </div>
  );
}
