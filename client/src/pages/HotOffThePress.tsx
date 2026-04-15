import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/hot-off-press/Navigation";
import HeroSection from "@/components/hot-off-press/HeroSection";
import FeatureSection from "@/components/hot-off-press/FeatureSection";
import { useMobile } from "@/hooks/use-mobile";
import { ExternalLink, ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

// Import logo images
import exaktaLogo from "@assets/Exakta.png";
import bennettGraphicsLogo from "@assets/Bennett .png";
import printpostLogo from "@assets/Printpost.png";
import tidyMerchLogo from "@assets/TidyMerch.png";
import oschatzLogo from "@assets/Oschatz.jpeg";
import xpressLogo from "@assets/xpress.png";
import uyrLogo from "@assets/UYR.png";

// Updated feature sections data - organized into 3 main categories as requested
// Drive growth, Improve efficiency, Take control

// Drive growth section
const growYourBusinessSection = {
  id: "grow-your-business",
  title: "Drive growth",
  features: [
    // 1. AI Product Builder
    {
      id: "ai-product-builder",
      title: "AI Product Builder",
      description: "The AI Product Builder streamlines new product creation by intelligently analyzing specifications and automatically generating all required product attributes. This reduces setup time for complex products from hours to minutes, minimizes errors, and ensures consistent configuration across your product catalog.",
      howToUse: "1. Pick a product model and then select the add option in Customer Products tab\n2. Upload your product specification file or paste specifications\n3. Review the AI-generated attributes and make any necessary adjustments\n4. Save your new product model and it's immediately available for use",
      imageUrl: "/images/ai-product-builder.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10455398-gelatoconnect-workflow-onboarding-guide-full#h_42f3b1646b",
      associatedLogos: [
        "https://espcolour.co.uk/wp-content/themes/esp/assets/img/core/esp-colour.svg",
        "https://www.hudsonprinting.com/wp-content/uploads/2022/05/hudson-logo.png"
      ]
    },
    // 2. Pre-integrated Brands
    {
      id: "pre-integrated-brands",
      title: "Pre-integrated Brands",
      description: "Major print brands are now pre-integrated within GelatoConnect, allowing PSPs to enable and fulfill orders for these brands with minimal setup. For example, the Cloudprinter integration includes access to 100k+ products and preset workflows—eliminating the need for manual configuration. This simplifies brand partnerships and opens up new business opportunities as more brands and PSPs join the platform.",
      howToUse: "1. Set up the API from preset (no custom code)\n2. Go to product models and select Add from customer. Select the customer (e.g., Cloudprinter)\n3. Set up your workflows\n4. Orders are ready to be processed.",
      imageUrl: "/images/customer-integrations.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10442303-integrating-gelatoconnect-with-cloudprinter",
      associatedLogos: [
        "https://quantumgroup.com/hs-fs/hubfs/QG-Logo-Rev.png?width=450&height=156&name=QG-Logo-Rev.png",
        bennettGraphicsLogo
      ]
    },
    // 3. Customer Shipping Markups
    {
      id: "customer-shipping-markups",
      title: "Customer Shipping Markups",
      description: "Shipping can now be a big revenue driver for you and we have made this easier to set up and maximise in GelatoConnect. You can now set customer-specific shipping markups and monitor profits in real time—such markups will then be applied on top of your preferential GelatoConnect logistics shipping rates. This feature integrates with Shopify, Etsy, and Pressero such that the marked-up shipping prices are directly integrated with such storefronts for seamless customer experience.",
      howToUse: "1. Go to the Logistics tab.\n2. Define markup rules.\n3. Assign them to customers.\n4. Monitor margin in real time and invoice seamlessly",
      imageUrl: "/images/shipping-markups.png",
      helpLink: "https://connect-support.gelato.com/en/articles/11027939-customer-shipping-markups-in-gelato-connect-logistics",
      associatedLogos: [
        "https://gsbdigital.com/wp-content/uploads/2018/06/GSB_DigitalLogo-2015-300x44.png",
        tidyMerchLogo
      ]
    },
    // 4. Storefront Integrations
    {
      id: "storefront-integrations",
      title: "Storefront Integrations",
      description: "Customers' storefronts—including Infigo, Pressero, Shopify, Etsy, and others—can be seamlessly integrated with GelatoConnect to receive orders directly and send status updates back. This reduces the time and effort typically required to connect growth channels. New customers using these storefronts can now be onboarded quickly and efficiently without engineering effort.",
      howToUse: "1. When you create a customer, you can now activate storefronts for them.\n2. Then your customer or you can use the storefronts interface to integrate web-to-print storefronts without the need for engineering/coding.\n3. Once integrated, the orders will come into your GelatoConnect and GelatoConnect will send updates on the order directly to such stores",
      imageUrl: "/images/storefront-integrations.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10455398-gelatoconnect-workflow-onboarding-guide-full#h_cc8051d6e6",
      associatedLogos: [
        printpostLogo,
        oschatzLogo
      ]
    },
    // 5. Order Routing
    {
      id: "order-routing",
      title: "Order Routing",
      description: "Order routing allows PSPs to easily send or receive jobs from other GelatoConnect-enabled facilities. This capability supports geographic expansion and capacity balancing by enabling PSPs to route jobs across borders or facilities. With automated product creation, rules-based routing, and dashboard tracking, it simplifies network-wide fulfillment for GelatoConnect partners.",
      howToUse: "1. Identify customer opportunities and connect with other PSPs you want to send or receive orders from. At this stage also discuss how you will deal with this commercially\n2. Create a connection within new Order Routing feature of GelatoConnect with the relevant PSPs.\n3. Set up the rules under which orders should be sent to the other printers\n4. Orders are then automatically routed and you can track what was routed where in your GelatoConnect dashboards",
      imageUrl: "/images/order-routing.png",
      associatedLogos: [
        "https://espcolour.co.uk/wp-content/themes/esp/assets/img/core/esp-colour.svg",
        printpostLogo
      ]
    }
  ],
  bgColor: "bg-gray-100"
};

// Improve efficiency section
const improveEfficiencySection = {
  id: "improve-efficiency",
  title: "Improve efficiency",
  features: [
    // 1. Pick and Pack Stock Items
    {
      id: "pick-and-pack",
      title: "Pick and Pack Stock Items",
      description: "This feature enables seamless fulfillment of both printed and stocked items through tight integrations between GelatoConnect Procurement and Logistics. It automates fulfillment workflows for stocked products, reducing errors and accelerating dispatch. Fully integrated with GelatoConnect's inventory system, it automatically consumes and replenishes inventory, while also supporting pick list generation, barcode scanning, and shipping label automation.",
      howToUse: "1. Set up a product in Product Models\n2. Create a workflow\n• Select Generate Job Ticket under Imposition\n• Select Stock Reserve under Stock\n3. Add products to inventory from your catalog\n4. Orders appear in Dispatch overview and job tickets are sent to customer FTP\n5. Operators use job tickets to pick and scan items for packing\n6. Inventory is automatically consumed in your inventory system and web-to-print storefronts when items are fulfilled",
      imageUrl: "/images/pick-and-pack.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10599513-how-to-fulfill-stock-items-pick-and-pack",
      associatedLogos: [
        tidyMerchLogo, 
        exaktaLogo
      ]
    },
    // 2. Shipping Templates
    {
      id: "shipping-templates",
      title: "Shipping Templates",
      description: "Templates can be configured in GelatoConnect Logistics for packages, address books, and customer notifications. These reusable settings streamline the shipping process by enabling rapid dispatch of orders and automated communication with customers based on real-time shipping statuses.",
      howToUse: "1. Go to the Logistics tab.\n2. Use the Saved Packages, Address Book and Notifications sub-menu items to define this. Instructions are included in these pages.\n3. Your operators can then use saved packages and address books to speed up shipping.\n4. Your customers will get automated notifications based on your setup",
      imageUrl: "/images/shipping-templates.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10532176-gelatoconnect-logistics-onboarding-guide-full#h_c6183941c5",
      associatedLogos: [
        xpressLogo,
        uyrLogo
      ]
    }
  ],
  bgColor: "bg-white"
};

// Take control section
const takeControlSection = {
  id: "take-control",
  title: "Take control",
  features: [
    // 1. Production Status Tracker
    {
      id: "production-status-tracker",
      title: "Production Status Tracker",
      description: "Real-time production tracking provides full visibility into every print job from initiation through dispatch. Operators can scan and update job statuses directly from mobile devices, giving production managers immediate insight into the status of jobs across the facility and enabling faster intervention when needed.",
      howToUse: "1. When an order is received, it appears in the Production Status Tracker.\n2. Operators scan a barcode or job ID using mobile devices.\n3. The system sends real-time alerts if a job requires attention.\n4. Managers view all progress on a centralized dashboard.",
      imageUrl: "/images/production-tracker.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10456508-monitor-production-status-to-handle-exceptions-and-make-data-driven-decisions-with-gelatoconnect-workflow#h_9a7b690634",
      associatedLogos: [
        "https://www.hudsonprinting.com/wp-content/uploads/2022/05/hudson-logo.png",
        bennettGraphicsLogo
      ]
    },
    // 2. Mobile Dashboard
    {
      id: "mobile-dashboard",
      title: "Mobile Dashboard",
      description: "The executive dashboard, available in the GelatoConnect mobile app, gives leaders full operational visibility—whether they are CEOs, production managers, or department heads. It provides real-time data on print volumes, issues, and shipping status. Custom push notifications can be configured to alert users about urgent matters like production delays or inventory outages.",
      howToUse: "1. Open the GelatoConnect mobile app.\n2. Tap the Analytics tab to view live performance data.\n3. Set up custom alerts for volume drops, urgent jobs, or inventory outages.",
      imageUrl: "/images/mobile-dashboard.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10455398-gelatoconnect-workflow-onboarding-guide-full#h_79d5c80f85"
    },
    // 3. Order Analytics
    {
      id: "order-analytics",
      title: "Order Analytics",
      description: "Order Intake Analytics provides comprehensive visibility into order flow, empowering data-driven decisions across customers, products, and geographies. The dashboard includes filters for customer, product category, and time range, and highlights metrics like order volume, delays, and fulfillment issues. Real-time alerts, SLA tracking, and an 'Issues Needing Attention' queue help teams resolve problems proactively and continuously improve service levels.",
      howToUse: "1. Start with Complete Visibility: All your orders from all your customers automatically flow into the Order Intake Analytics Dashboard—this is your real-time command center for monitoring order activity.\n2. Review Key Metrics: Begin by checking high-level metrics like Total Orders, Passed Orders, Delayed Orders, and Issues Needing Attention.\n3. Resolve Bottlenecks: Use the \"Issues Needing Attention\" section to address active problems across requests, orders, postbacks, and print jobs.\n4. Track Trends: Explore the \"Order Analytics\" and \"Order Status Distribution\" charts to identify volume spikes or fulfillment slowdowns.\n5. Drill Down by Segment: Apply filters by customer, product category, or date range.\n6. Monitor SLA Performance: Use the SLA summaries to ensure you're meeting delivery timelines. Segment performance by customer or product type to proactively address any underperformance.",
      imageUrl: "/images/order-analytics.png",
      helpLink: "https://connect-support.gelato.com/en/articles/10346157-new-order-intake-analytics-and-error-management-dashboard",
      associatedLogos: [
        "https://espcolour.co.uk/wp-content/themes/esp/assets/img/core/esp-colour.svg",
        bennettGraphicsLogo
      ]
    }
  ],
  bgColor: "bg-gray-100"
};

// Combining all main sections
const mainSections = [
  growYourBusinessSection,
  improveEfficiencySection,
  takeControlSection
];

// More Ways to Win section with select 50 performance upgrades and minor features
const moreWaysToWinSection = {
  id: "more-ways-to-win",
  title: "50 more you'll love",
  moreWaysToWin: true,
  features: [
    {
      title: "Jobticket Printing: Search, Filter, and Sort Enhancements",
      description: "Quickly locate the right print job with powerful new tools in the Jobticket Printing view. You can now search by Print Job or Package ID, filter jobs by stock status (e.g., ready to ship), and see your latest jobs first with the new default sorting. This saves valuable time during busy production hours and ensures your team focuses on jobs that matter most.",
    },
    {
      title: "Zoom In on Print Previews for Quality Control",
      description: "Catch mistakes before they go to print. Operators can now zoom into product images in the job view to verify logo placement, text alignment, and overall layout. This improvement reduces costly reprints and helps ensure customer satisfaction through better design accuracy.",
    },
    {
      title: "Package-Level Postbacks for Precise Tracking",
      description: "Keep your customers updated with real-time package-specific tracking. Postbacks can now be triggered per package event—such as 'shipped', 'in transit', or 'delivered'. Especially useful for multi-package orders, this ensures accurate communication and fewer support queries.",
    },
    {
      title: "Convert PDFs to Images in Workflow Builder",
      description: "Enhance automation and control in your workflows with a new 'PDF to Image' activity. Define the DPI and which page to convert, allowing you to customize imposition or generate thumbnails for approvals. Ideal for products requiring visual previews or PDF file processing.",
    },
    {
      title: "Access Workflows Directly from Manage Orders",
      description: "Troubleshoot faster and manage smarter. Every order item now links to its workflow directly from the Manage Orders page. This means operators and managers can quickly verify workflow progress or address failures without digging through setup pages—reducing delays and improving uptime.",
    },
    {
      title: "Rename, Duplicate, and Delete Workflow Activities",
      description: "Simplify workflow setup by renaming, duplicating, or deleting activities directly in the canvas. This update gives you more control and speeds up workflow iteration when building or maintaining complex configurations.",
    },
    {
      title: "Select Number of Setup Sheets in Imposition",
      description: "Operators can now select how many setup sheets to include during the imposition step. This flexibility improves production efficiency by allowing better alignment with machine requirements and reducing unnecessary material use.",
    },
    {
      title: "Production Scanning via Mobile Devices",
      description: "Operators can now scan print jobs and plates using mobile devices to update job status in real time. This reduces manual status updates, improves floor visibility, and helps production teams stay in sync.",
    },
    {
      title: "Batch Activity by Time or Count",
      description: "Workflows can now release batches based on item count, scheduled time, or whichever occurs first. This is useful for teams balancing high throughput needs with timed production schedules.",
    },
    {
      title: "Mapper Activity for Value Matching",
      description: "Use the new 'Mapper' activity to match incoming data with internal values (similar to lookups). This makes workflows more flexible, especially when dealing with data from multiple external sources.",
    },
    {
      title: "Flexible View Modes in Dispatch Overview",
      description: "You can now switch between Print Jobs, Packages, or Order Items in Dispatch Overview. This gives operators and managers more control over how they view and act on orders—based on what's packed, ready to ship, or still in production.",
    },
    {
      title: "Group Workflow Activities for Easier Navigation",
      description: "Workflow Builder activities are now grouped and labeled with descriptions. This makes it faster to find what you need when creating workflows, especially as your setup grows in complexity.",
    },
    {
      title: "Production Tracker: Real-Time Visibility",
      description: "Gain an overview of jobs in production today and upcoming days. The tracker highlights delays and shows statuses for both managers and operators—helping you stay on schedule and manage bottlenecks more effectively.",
    },
    {
      title: "Zoomable Metrics in Mobile Analytics",
      description: "Pin and personalize key metrics in the mobile app's Analytics tab. This helps you keep track of the KPIs that matter most to your role—right from your phone.",
    },
    {
      title: "Pick & Pack Workflow Launch",
      description: "You can now automate order fulfillment for stockable items. This includes setup in product models, job ticket generation, inventory consumption, and warehouse picking—all integrated with Procurement and Storefronts.",
    },
    {
      title: "USPS Scan Forms in Logistics",
      description: "Generate a USPS Scan Form to consolidate all shipments into a single barcode. This speeds up drop-offs and ensures all packages are marked as accepted when USPS scans the form—improving tracking and reducing scan-related delays.",
    },
    {
      title: "Aggregated Packages for Smarter Shipping",
      description: "Ship multiple packages for the same customer in a single shipment. This reduces shipping costs and simplifies fulfillment, especially for customers placing multiple orders a day.",
    },
    {
      title: "Multi-Package Labels Show '1 of X'",
      description: "Shipping labels now show identifiers like '1 of 3', helping couriers handle grouped shipments correctly and reducing risk of lost packages.",
    },
    {
      title: "Direct-to-Garment Workflow for Apparel",
      description: "The DTG workflow includes pre-treatment, barcode scanning, auto-ripping of print files, and real-time updates. This enables more structured apparel production with better quality tracking.",
    },
    {
      title: "Direct-to-Film (DTF) Workflow Now Supported",
      description: "DTF workflows are now available with barcode scanning, laser positioning, and heat press station tracking. Designed for high-quality garment printing with precise placement.",
    },
    {
      title: "Access UTT and Ralawise Product Catalogs in Procurement",
      description: "You can now integrate the full apparel catalogs from UTT, Ralawise, and Ralateam into your Procurement module. This makes it easier to expand your offering and fulfill apparel orders without managing separate workflows or suppliers manually.",
    },
    {
      title: "Customer-Specific Shipping Markups",
      description: "Apply markups to shipping costs on a per-customer basis. These markups integrate automatically with connected storefronts like Shopify and Etsy, giving you control over pricing strategies while keeping your base shipping costs intact.",
    },
    {
      title: "Flexible Dispatch Overview Views",
      description: "Choose between Print Jobs, Packages, or Order Items views in the Dispatch Overview. This flexibility lets teams see what matters most depending on the workflow—whether you're packing items or managing entire orders.",
    },
    {
      title: "Production Tracker for Visibility",
      description: "Get a real-time overview of all production jobs, including delays and upcoming work, across multiple stations. Managers and operators each get purpose-built dashboards to keep production flowing smoothly.",
    },
    {
      title: "Pick and Pack Workflow with Procurement Integration",
      description: "Automate the fulfillment of stock items using workflows that manage job tickets, reserve stock, and scan items into dispatch. Reduces manual steps and integrates tightly with inventory and storefronts.",
    },
    {
      title: "AI Assistant for Order Template Mapping",
      description: "Use AI to automatically generate the template code needed to map customer order data to GelatoConnect APIs. This simplifies onboarding for customers and reduces time spent setting up integrations.",
    },
    {
      title: "Redbubble and Infigo Storefront Integrations",
      description: "GelatoConnect now supports automated order intake from Redbubble and Infigo storefronts, including status updates and tracking. Ideal for fulfillment partners looking to scale order intake with less manual intervention.",
    },
    {
      title: "Mobile Analytics Tab with Pinned KPIs",
      description: "Customize your mobile Analytics tab by pinning the metrics that matter most. This makes it easy to monitor performance on the go and focus only on what's important.",
    },
    {
      title: "Order Routing for Inbound and Outbound Connections",
      description: "Route orders to other facilities based on smart rules (like country or customer). Approve or reject incoming routes and reduce manual work by automating outsourcing.",
    },
    {
      title: "Location-Based Stock Updates via CSV",
      description: "Update inventory levels for specific warehouse locations using a simple CSV import. Ideal for large facilities managing stock across multiple shelves or zones.",
    },
    {
      title: "New Analytics Tab in the Mobile App",
      description: "Stay informed on the go. The new Analytics tab in the GelatoConnect mobile app gives you real-time access to data on packaging, shipping, inventory, and order flow—helping you make quick decisions from anywhere.",
    },
    {
      title: "Customizable Notifications on Mobile",
      description: "Receive the right alerts at the right time. You can now choose which push notifications to enable in the mobile app, ensuring your team stays informed about issues without being overwhelmed.",
    },
    {
      title: "Smart Location Suggestions During Stock Updates",
      description: "Speed up warehouse operations with location-aware suggestions when adding or moving stock. The system now recommends available storage locations, reducing errors and manual lookup.",
    },
    {
      title: "Manual Storefront Setup with Saved Products",
      description: "Create repeatable storefronts manually using saved product templates and mappings. This allows you to test and repeat configurations easily, especially useful during customer onboarding.",
    },
    {
      title: "Order Routing Dashboard",
      description: "Gain visibility into your outsourced print network. The Order Routing dashboard lets you monitor which orders are sent or received across PSP partners—streamlining handoffs and accountability.",
    },
    {
      title: "Scan-Based EDI Triggering for Packages",
      description: "You can now use barcode scanning to trigger EDI events during packaging. This enables tighter integration with partners who rely on electronic data exchange for fulfillment.",
    },
    {
      title: "USPS Media Mail Support",
      description: "Ship educational and literary materials at discounted rates using USPS Media Mail, now available in GelatoConnect Logistics.",
    },
    {
      title: "Colissimo Integration Updates",
      description: "Improved integration with Colissimo expands label generation options and provides better shipment tracking for customers in France and surrounding regions.",
    },
    {
      title: "Automatic Aggregation of Packages Per Day",
      description: "Optimize shipping by combining multiple orders into one package per customer per day. This reduces costs and simplifies tracking while improving the unboxing experience.",
    },
    {
      title: "Multi-Package Label Enhancements",
      description: "Labels now display '1 of X' formatting, making it easier for both internal teams and customers to identify packages in multi-shipment orders.",
    },
    {
      title: "Apparel Workflow Support: DTG and DTF",
      description: "Support for Direct-to-Garment (DTG) and Direct-to-Film (DTF) workflows is now available. These specialized workflows let you manage pre-treatment, film alignment, heat pressing, and printing steps in structured sequences—ideal for apparel production lines.",
    },
    {
      title: "PrintSmith Vision Invoicing Integration",
      description: "Automatically generate invoices in PrintSmith Vision for Pressero storefront orders. This reduces manual reconciliation and speeds up billing for facilities using EFI PrintSmith.",
    },
    {
      title: "Improved Pressero Integration with Rush Tags",
      description: "GelatoConnect now supports rush tags for Pressero storefronts and enables postbacks to update order status. This ensures better SLA management and improved storefront-to-production communication.",
    },
    {
      title: "Cloudprinter Test Mode for Safer Integration",
      description: "You can now connect with Cloudprinter in test mode to simulate product setup and order intake before going live. This allows safer onboarding and verification without affecting production.",
    },
    {
      title: "CSV Upload for Bulk Order Intake",
      description: "Easily upload bulk orders using a CSV template—one row per order item. Ideal for clients who send large batches of orders outside traditional storefront or API integrations.",
    },
    {
      title: "Public APIs for Stock Availability",
      description: "Expose your real-time stock levels externally using the new public API. Perfect for syncing inventory with customer portals or custom storefronts.",
    },
    {
      title: "Editable Shipping Options in Auto Procurement",
      description: "You can now update addresses and shipping methods before confirming automated supplier orders in Procurement. This gives teams more flexibility when handling edge cases or last-minute customer requests.",
    },
    {
      title: "Supplier Order Management: Partial Fulfillment Support",
      description: "Suppliers can now split or cancel items within a single order, and GelatoConnect will track changes and notify customers. Improves transparency in fulfillment and reduces support load.",
    },
    {
      title: "Centralized Logistics Cost Dashboard",
      description: "A new cost analysis view in Logistics helps you break down shipping costs by package, carrier, and service level. Useful for margin analysis and operational optimization.",
    },
    {
      title: "Auto Print Packing Slips with Labels",
      description: "Packing slips can now be printed automatically alongside shipping labels. This improves warehouse flow and ensures the correct documentation always travels with the order.",
    }
  ],
  bgColor: "bg-white"
};

export default function HotOffThePress() {
  const [activeSection, setActiveSection] = useState<string>("");
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});
  const heroRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);
  const isMobile = useMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  
  // Scroll-based animations
  const { scrollY } = useScroll();
  
  // Transform values for hero section slide effect
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroTranslateY = useTransform(scrollY, [0, 300], [0, -50]);
  
  // Transform values for first section slide-up effect
  const firstSectionTranslateY = useTransform(scrollY, [0, 300], [100, 0]);
  const navOpacity = useTransform(scrollY, [0, 250], [0, 1]);
  
  // Function to scroll to section when navigation item is clicked
  const scrollToSection = (sectionId: string) => {
    const section = sectionRefs.current[sectionId];
    if (section) {
      // Offset to account for fixed header
      const yOffset = -80; 
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      // Check if this is actually a feature ID
      setTimeout(() => {
        const featureElement = document.getElementById(sectionId);
        if (featureElement && !section.contains(featureElement)) {
          // If we found a feature element and it's not part of the section already scrolled to
          const featureY = featureElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: featureY, behavior: 'smooth' });
          
          // Highlight the feature
          featureElement.classList.add('highlight-feature');
          setTimeout(() => {
            featureElement.classList.remove('highlight-feature');
          }, 2000);
        }
      }, 100);
    } else {
      // If section ref not found, try direct ID lookup (for features)
      const element = document.getElementById(sectionId);
      if (element) {
        const yOffset = 0; // No vertical offset
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        
        // Highlight the feature
        element.classList.add('highlight-feature');
        setTimeout(() => {
          element.classList.remove('highlight-feature');
        }, 2000);
      }
    }
  };

  // Add event listener for scrollToFirstSection event
  useEffect(() => {
    const handleScrollToFirstSection = () => {
      if (mainSections.length > 0) {
        scrollToSection(mainSections[0].id);
      }
    };
    
    window.addEventListener('scrollToFirstSection', handleScrollToFirstSection);
    
    return () => {
      window.removeEventListener('scrollToFirstSection', handleScrollToFirstSection);
    };
  }, [mainSections]);

  // Update active section based on scroll position using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: "-10% 0% -85% 0%" });

    // Observe all section elements
    Object.keys(sectionRefs.current).forEach((key) => {
      const section = sectionRefs.current[key];
      if (section) observer.observe(section);
    });

    return () => {
      // Cleanup observer on component unmount
      Object.keys(sectionRefs.current).forEach((key) => {
        const section = sectionRefs.current[key];
        if (section) observer.unobserve(section);
      });
    };
  }, []);
  
  // Hero section visibility observer to hide/show navigation
  useEffect(() => {
    if (!heroRef.current) return;
    
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // If hero is 50% or more visible, hide the navigation
        setIsHeroInView(entry.isIntersecting && entry.intersectionRatio >= 0.5);
      },
      { threshold: [0.5] }
    );
    
    heroObserver.observe(heroRef.current);
    
    return () => {
      if (heroRef.current) {
        heroObserver.unobserve(heroRef.current);
      }
    };
  }, [heroRef.current]);

  return (
    <div className="min-h-screen bg-black text-white" ref={containerRef}>
      {/* Navigation with animated opacity based on scroll 
          Only show when scrolled past hero section */}
      <motion.div 
        style={{ opacity: navOpacity }}
        className={`fixed top-0 left-0 z-50 ${isMobile ? 'w-full' : 'w-64 h-full'}`}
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
          <HeroSection />
        </motion.div>
        
        {/* Feature Sections with first section having the slide-up animation */}
        <div className={`relative z-20 ${isMobile ? 'ml-0 mt-2' : 'md:ml-64'}`}>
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
                ref={(el) => sectionRefs.current[section.id] = el}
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
            ref={(el) => sectionRefs.current[moreWaysToWinSection.id] = el}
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
                  <a 
                    href="https://network.gelato.com/release-notes" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-transparent border border-gray-600 hover:border-gray-400 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm"
                  >
                    Log in to see it in action <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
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