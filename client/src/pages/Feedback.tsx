import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ThumbsUp, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { UpvoteService } from "../services/upvoteService";
import { FeedbackService } from "../services/feedbackService";

interface FeedbackItem {
  id: number;
  title: string;
  details: string;
  votes: number;
  name: string;
  email: string;
  company: string;
  timestamp?: string;
  feature_id?: string; // Added to identify feature-specific feedback
}

interface RoadmapFeature {
  id: string;
  title: string;
  description: string;
  votes: number;
  category: string;
}

// Add type for combined items
interface CombinedItem extends FeedbackItem {
  isRoadmapFeature?: boolean;
  category?: string;
  featureId?: string;
}

// Sample roadmap features with upvote counts - in real app would come from backend
const defaultRoadmapFeatures: RoadmapFeature[] = [
  // Growth section - 5 features
  {
    id: "b2b-web-to-print-ftp",
    title: "B2B web-to-print support & FTP order ingestion",
    description: "Enhanced integrations for B2B storefronts like Infigo and Pressero (e.g., real-time inventory visibility) and new ways to ingest orders (e.g., FTP) with a seamless order flow for your corporate clients.",
    votes: 0,
    category: "Growth"
  },
  {
    id: "store-link-pod-platform",
    title: "Fully white-label POD platform: Store Link",
    description: "Set and show prices directly in Store Link on a per customer level, setup any product with your print areas + print technologies, let your customers sign-up themselves and charge them on credit card to get the money upfront.",
    votes: 0,
    category: "Growth"
  },
  {
    id: "extended-embroidery-support",
    title: "Extended Embroidery Support",
    description: "Full end-to-end support for embroidery workflows within GelatoConnect. This includes specific station interfaces for stitching machines and the ability to bundle embroidery items with DTG and DTF prints in a single order.",
    votes: 0,
    category: "Growth"
  },
  {
    id: "more-pre-integrated-global-brands",
    title: "More Pre-Integrated Global Brands",
    description: "Expand your business with instant access to more top-tier global print brands - now seamlessly integrated into GelatoConnect. These integrations aren't just about connectivity - they're about control and new revenue streams.",
    votes: 0,
    category: "Growth"
  },
  {
    id: "rate-shopping-cost-intelligence",
    title: "Rate Shopping & Cost Intelligence Dashboard",
    description: "A strategic logistics tool that allows you to upload your own carrier rate cards. The system compares your negotiated rates against Gelato's network rates, facilitating rate-shopping and savings opportunities per shipment.",
    votes: 0,
    category: "Growth"
  },
  
  // MIS expansion section - 2 features
  {
    id: "ai-estimator-upgrade",
    title: "AI-Estimator Upgrade",
    description: "Key enhancements to the existing AI-Estimator: multi-product estimates, bulk Excel RFQs, and enhanced support for packaging, direct mail and labels",
    votes: 0,
    category: "MIS expansion"
  },
  {
    id: "ai-powered-mis",
    title: "AI-Powered MIS",
    description: "Go beyond traditional print management with full suite of AI-driven MIS capabilities within GelatoConnect. With this you can finally manage both your job-based and SKU-based orders within a single efficient platform.",
    votes: 0,
    category: "MIS expansion"
  },
  
  // Efficiency section - 6 features
  {
    id: "advanced-apparel-product-engine",
    title: "Advanced Apparel Product Engine",
    description: "A fundamental upgrade to how apparel is defined, moving beyond rigid templates. Allowing for flexible print area definitions and complex SKU configurations to handle high-volume, multi-placement orders.",
    votes: 0,
    category: "Efficiency"
  },
  {
    id: "ai-workflow-assistant",
    title: "Workflow Assistant",
    description: "An AI-driven wizard guiding users through creating and configuring new production workflows. It ensures workflows are configured correctly and optimally from their inception, the AI assistant proactively minimizes future validation challenges and increases overall confidence in workflow performance.",
    votes: 0,
    category: "Efficiency"
  },
  {
    id: "production-path-prioritization",
    title: "Production Path Prioritization",
    description: "Advanced queue management that allows you to define rules for job routing within your facility. Prioritize jobs based on volume, delivery SLA, or machine availability to ensure your most critical work always moves first.",
    votes: 0,
    category: "Efficiency"
  },
  {
    id: "machine-integration-jdf-jmf",
    title: "Machine Integration & JDF/JMF Direct Press Connectivity",
    description: "Direct JDF/JMF integration with major digital and commercial presses. This removes the need for middleware, allowing files to flow directly to the digital front end (DFE) of your machines and get live production statuses.",
    votes: 0,
    category: "Efficiency"
  },
  {
    id: "ai-powered-user-experience",
    title: "AI Powered User Experience",
    description: "With our AI-Guided self-driving experience you rapidly configure GelatoConnect for your operations ensuring you are live and productive in hours, not weeks, and includes an in-app AI assistant for instant troubleshooting.",
    votes: 0,
    category: "Efficiency"
  },
  {
    id: "pre-flight-templating",
    title: "Pre-Flight Templating",
    description: "Simplify complex pre-press workflows by consolidating multiple pre-flight activities into reusable templates. Define all your pre-press steps—rotations, bleeds, color adjustments, page manipulations—in a visual editor, then apply them to workflows with a single activity.",
    votes: 0,
    category: "Efficiency"
  },
  
  // Control section - 5 features
  {
    id: "pricing-invoicing-sku",
    title: "Pricing and Invoicing for SKU-Based Work",
    description: "Enables customers to define and store their own production and packaging pricing tables directly in GelatoConnect Workflow. Costs are automatically calculated and displayed in production summaries, simplifying invoicing, reducing manual work, and ensuring customers can scale without operational bottlenecks.",
    votes: 0,
    category: "Control"
  },
  {
    id: "auto-consumption-paper-stock",
    title: "Auto-consumption paper stock",
    description: "Integration with production machines to automatically track paper usage. The system calculates stock consumption in real-time based on print jobs, ensuring your inventory levels in GelatoConnect match reality.",
    votes: 0,
    category: "Control"
  },
  {
    id: "enhanced-troubleshooting",
    title: "Enhanced Troubleshooting",
    description: "Order management is getting a major upgrade with a redesigned Manage Orders interface that consolidates everything you need into one streamlined view. With AI-powered troubleshooting agents, you can resolve order issues smarter and faster.",
    votes: 0,
    category: "Control"
  },
  {
    id: "ai-anomaly-detection-surcharges",
    title: "AI-powered anomaly detection to flag unexpected carrier surcharges",
    description: "An intelligent financial control that scans carrier invoices for anomalies. It automatically flags unexpected surcharges or billing errors, ensuring you never overpay for shipping and giving you full billing transparency.",
    votes: 0,
    category: "Control"
  },
  {
    id: "direct-rip-submission-cloud-to-print",
    title: "Direct RIP submission & Cloud-to-print",
    description: "Send print files directly from GelatoConnect to your print machines with automated RIP processing and paper profile configuration. Eliminate manual workflows, local FTP dependencies, and vendor-specific software while gaining flexibility to move jobs between machines with automatic re-imposition.",
    votes: 0,
    category: "Control"
  },
  
  // Beyond Q1 section - 4 features
  {
    id: "direct-mail-packaging",
    title: "Direct Mail Packaging and Labels",
    description: "Expand your product portfolio easily through GelatoConnect and seamlessly support specialized production capabilities and integrations for high-demand direct mail campaigns, diverse custom packaging solutions, and label printing, all managed within the platform.",
    votes: 0,
    category: "Beyond Q1"
  },
  {
    id: "co2-tracking",
    title: "End-to-End CO2 Tracking",
    description: "Meet growing sustainability demands with integrated CO2 tracking. This tool will automatically calculate and report the estimated carbon footprint of orders you produce with GelatoConnect, leveraging data from material sourcing, localized production, and optimized logistics for transparent environmental impact assessment.",
    votes: 0,
    category: "Beyond Q1"
  },
  {
    id: "machine-connectivity",
    title: "Machine Connectivity and Insights",
    description: "Achieve unparalleled shop floor visibility with enhanced machine connectivity. Integrate deeper with a wider range of production equipment for richer real-time performance data, predictive maintenance alerts, and actionable operational insights delivered directly through GelatoConnect, optimizing uptime and throughput.",
    votes: 0,
    category: "Beyond Q1"
  },
  {
    id: "content-moderation",
    title: "Content Moderation",
    description: "Advanced content filtering and moderation tools to ensure quality control and compliance across all customer uploads and order content. Automatically detect and flag inappropriate content, copyright issues, and quality concerns.",
    votes: 0,
    category: "Beyond Q1"
  }
];

export default function Feedback() {
  // Get stored user info from session
  const getUserInfo = () => {
    try {
      const userInfo = sessionStorage.getItem('userInfo');
      return userInfo ? JSON.parse(userInfo) : null;
    } catch (e) {
      return null;
    }
  };
  
  const savedUserInfo = getUserInfo();
  
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState(savedUserInfo?.name || "");
  const [email, setEmail] = useState(savedUserInfo?.email || "");
  const [company, setCompany] = useState(savedUserInfo?.company || "");
  const [submitting, setSubmitting] = useState(false);
  
  // Filter state - show all feedback by default
  const [currentFilter, setCurrentFilter] = useState<'all' | 'roadmap' | 'community'>('all');
  
  // Email capture modal state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [pendingUpvoteId, setPendingUpvoteId] = useState<string | number | null>(null);
  const [pendingUpvoteType, setPendingUpvoteType] = useState<'roadmap' | 'community' | null>(null);

  // Fetch feedback items from the backend
  const fetchFeedback = async () => {
    try {
      setLoading(true);
      
      // Get feedback from the FeedbackService which uses server persistence
      const serverFeedback = FeedbackService.getAllFeedback();
      
      // Filter out feature-specific feedback (feedback where feature_id exists)
      // These should only show up in the admin page under Feature Feedback tab
      const communityFeedback = serverFeedback.filter(item => !item.feature_id);
      setFeedbackItems(communityFeedback);
      setError("");
      
      // Subscribe to future updates
      const unsubscribe = FeedbackService.subscribe(() => {
        const updatedFeedback = FeedbackService.getAllFeedback().filter(item => !item.feature_id);
        setFeedbackItems(updatedFeedback);
      });
      
      // Request refresh from server
      FeedbackService.refreshData().catch(error => {
        console.error("Failed to refresh feedback data:", error);
      });
      
      return unsubscribe;
    } catch (err) {
      console.error("Error fetching feedback:", err);
      setError("Failed to load feedback. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Submit new feedback
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !details.trim() || !name.trim() || !email.trim() || !company.trim()) {
      return;
    }
    
    try {
      setSubmitting(true);
      setError(""); // Clear any previous errors
      
      // Use FeedbackService to add feedback with server persistence
      const result = await FeedbackService.addFeedback({
        title,
        details,
        name,
        email,
        company
      });
      
      if (result) {
        // Save user info to sessionStorage for future use
        saveUserInfoToSession(name, email, company);
        
        // Switch to 'community' filter to show the new submission
        setCurrentFilter('community');
        
        // Show success message
        setSuccessMessage("Thank you! Your suggestion has been submitted successfully.");
        
        // Clear form
        setTitle("");
        setDetails("");
        setName("");
        setEmail("");
        setCompany("");
        
        // Scroll to the feedback items section
        setTimeout(() => {
          const feedbackListElement = document.getElementById('feedback-list');
          if (feedbackListElement) {
            feedbackListElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 500);
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      } else {
        setError("Failed to submit feedback. Please try again later.");
      }
    } catch (err) {
      console.error("Error submitting feedback:", err);
      setError("Failed to submit feedback. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  // Handle upvote
  const handleUpvote = async (id: number) => {
    try {
      // Get stored user information from session storage
      const savedUserInfo = getUserInfoFromSession();
      
      if (!savedUserInfo?.email || !savedUserInfo?.name || !savedUserInfo?.company) {
        // No complete user info stored, show capture modal
        setPendingUpvoteId(id);
        setPendingUpvoteType('community');
        setShowEmailModal(true);
        return;
      }
      
      // Check if already voted
      if (FeedbackService.hasVotedForFeedback(id)) {
        alert('You have already voted for this suggestion!');
        return;
      }

      // Use FeedbackService to upvote with server persistence and all user info
      const success = await FeedbackService.upvoteFeedback(
        id, 
        savedUserInfo.email, 
        savedUserInfo.name, 
        savedUserInfo.company
      );
      
      if (!success) {
        setError("Failed to upvote. You may have already voted for this item.");
      }
    } catch (err) {
      console.error("Error upvoting feedback:", err);
      setError("Failed to vote. Please try again later.");
    }
  };

  // Handle upvote for roadmap features
  const handleRoadmapUpvote = async (id: string) => {
    try {
      // Use the shared upvote service
      if (UpvoteService.hasUserVoted(id)) {
        alert('You have already voted for this feature!');
        return;
      }

      // Get user info from session storage
      const savedUserInfo = getUserInfoFromSession();
      
      if (savedUserInfo?.email && savedUserInfo?.name && savedUserInfo?.company) {
        // Use existing user info for upvote
        UpvoteService.recordUpvote(
          id, 
          savedUserInfo.email, 
          savedUserInfo.name, 
          savedUserInfo.company
        );
      } else {
        // Will prompt for user info via modal
        setPendingUpvoteId(id);
        setPendingUpvoteType('roadmap');
        setShowEmailModal(true);
      }
    } catch (err) {
      console.error("Error upvoting roadmap feature:", err);
      setError("Failed to vote. Please try again later.");
    }
  };

  // Convert roadmap features to the same format as feedback items for merged display
  const convertRoadmapFeaturesForDisplay = (): CombinedItem[] => {
    return sampleRoadmapFeatures.map((feature: RoadmapFeature) => ({
      id: `roadmap-${feature.id}` as any, // Add prefix to differentiate from regular feedback
      title: feature.title,
      details: feature.description,
      votes: feature.votes,
      name: "GelatoConnect Team", // Attribute roadmap items to the team
      email: "team@gelatoconnect.com",
      company: "Gelato", // Add company property to match FeedbackItem interface
      isRoadmapFeature: true, // Flag to identify as roadmap feature
      category: feature.category,
      featureId: feature.id, // Keep original ID for linking
    }));
  };

  // Get filtered items based on current filter
  const getFilteredItems = () => {
    const roadmapItems = convertRoadmapFeaturesForDisplay();
    const allItems = [...feedbackItems, ...roadmapItems];
    
    // Apply filter
    let filteredItems;
    switch (currentFilter) {
      case 'roadmap':
        filteredItems = allItems.filter(item => 'isRoadmapFeature' in item);
        break;
      case 'community':
        filteredItems = allItems.filter(item => !('isRoadmapFeature' in item));
        break;
      case 'all':
      default:
        filteredItems = allItems;
        break;
    }
    
    // Sort by votes
    return filteredItems.sort((a, b) => b.votes - a.votes);
  };
  
  // Get user info from sessionStorage (keeping the same approach as FeedbackModal)
  const getUserInfoFromSession = () => {
    try {
      const userInfo = sessionStorage.getItem('userInfo');
      return userInfo ? JSON.parse(userInfo) : null;
    } catch (e) {
      console.error('Error getting user info from session:', e);
      return null;
    }
  };
  
  // Save user info to sessionStorage
  const saveUserInfoToSession = (name: string, email: string, company: string) => {
    try {
      sessionStorage.setItem('userInfo', JSON.stringify({ name, email, company }));
    } catch (e) {
      console.error('Error saving user info to session:', e);
    }
  };
  
  // Handle user information submission and complete the upvote
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!email.trim() || !name.trim() || !company.trim()) {
      return;
    }
    
    // Store all user information in sessionStorage for future use
    saveUserInfoToSession(name, email, company);
    
    // If we have a pending roadmap feature upvote, use the upvote service
    if (pendingUpvoteType === 'roadmap' && pendingUpvoteId) {
      // Use the shared upvote service to record the upvote with all required info
      UpvoteService.recordUpvote(pendingUpvoteId as string, email, name, company);
    } else if (pendingUpvoteType === 'community' && pendingUpvoteId) {
      // For community suggestions, we need to adjust the handleUpvote method
      // to include name and company info as well
      FeedbackService.upvoteFeedback(pendingUpvoteId as number, email, name, company);
    }
    
    // Reset and close modal
    setPendingUpvoteId(null);
    setPendingUpvoteType(null);
    setShowEmailModal(false);
  };
  
  // Initiate upvote process with user information capture if needed
  const initiateUpvote = (id: string | number, type: 'roadmap' | 'community') => {
    // Get user info from session storage
    const savedUserInfo = getUserInfoFromSession();
    
    if (savedUserInfo?.email && savedUserInfo?.name && savedUserInfo?.company) {
      // All user information already captured, proceed with upvote directly
      if (type === 'roadmap') {
        handleRoadmapUpvote(id as string);
      } else {
        handleUpvote(id as number);
      }
    } else {
      // Missing some user information, show capture modal
      setPendingUpvoteId(id);
      setPendingUpvoteType(type);
      
      // Pre-fill form with any existing data from session storage
      if (savedUserInfo?.name) setName(savedUserInfo.name);
      if (savedUserInfo?.email) setEmail(savedUserInfo.email);
      if (savedUserInfo?.company) setCompany(savedUserInfo.company);
      
      setShowEmailModal(true);
    }
  };

  // State for roadmap features
  const [sampleRoadmapFeatures, setSampleRoadmapFeatures] = useState<RoadmapFeature[]>([]);

  // Load feedback when component mounts
  useEffect(() => {
    // Get the unsubscribe function from fetchFeedback
    const feedbackUnsubscribe = fetchFeedback();
    
    // Force refresh upvote data when navigating to this page
    UpvoteService.refreshUpvoteCounts();
    
    // Make sure auto-refresh is running
    UpvoteService.startAutoRefresh();
    
    // Initialize roadmap features with proper upvote counts
    const allUpvotes = UpvoteService.getAllUpvotes();
    const initializedFeatures = defaultRoadmapFeatures.map(feature => ({
      ...feature,
      votes: allUpvotes[feature.id] || 0
    }));
    
    setSampleRoadmapFeatures(initializedFeatures);
    
    // Subscribe to upvote changes
    const upvoteUnsubscribe = UpvoteService.subscribeToUpvotes((featureId, newVoteCount) => {
      setSampleRoadmapFeatures(prevFeatures => 
        prevFeatures.map(feature => 
          feature.id === featureId 
            ? { ...feature, votes: newVoteCount }
            : feature
        )
      );
    });
    
    // Always scroll to top when this page loads
    window.scrollTo(0, 0);
    
    // Return cleanup function that unsubscribes from both services
    return () => {
      if (feedbackUnsubscribe && typeof feedbackUnsubscribe.then === 'function') {
        feedbackUnsubscribe.then(unsubFn => {
          if (unsubFn && typeof unsubFn === 'function') {
            unsubFn();
          }
        });
      }
      upvoteUnsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#FAF6EF', color: '#000000' }}>
      {/* Floating "Go to roadmap" CTA button */}
      <Link href="/">
        <motion.a
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full py-2 px-4 shadow-lg transition-colors"
          style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Go to roadmap"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
        >
          <span className="font-medium text-sm whitespace-nowrap">Go to roadmap</span>
          <ArrowUpRight size={16} />
        </motion.a>
      </Link>
      
      {/* Header */}
      <div className="py-12 px-6" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-4xl mx-auto">
          <img 
            src="/images/gelatoconnect-logo-white.png" 
            alt="GelatoConnect Logo" 
            className="h-8 mb-6" 
            style={{ filter: 'invert(1)' }}
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#000000' }}>Feedback Board</h1>
          <p className="text-lg max-w-2xl" style={{ color: '#666666' }}>
            Share your suggestions and vote on features you'd like to see in GelatoConnect's roadmap.
          </p>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Back to Roadmap Link */}
        <div className="mb-8">
          <Link href="/">
            <a 
              className="flex items-center gap-2 transition-colors"
              style={{ color: '#82BAD6' }}
              onClick={() => {
                window.scrollTo(0, 0);
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Q4 2025 & Q1 2026 Roadmap</span>
            </a>
          </Link>
        </div>
        
        {/* Feedback Submission Form */}
        <div className="p-6 rounded-lg mb-10 border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#000000' }}>Submit Your Suggestion</h2>
          
          {/* Success message */}
          {successMessage && (
            <div className="p-4 rounded-md mb-6 flex items-start" style={{ backgroundColor: 'rgba(130, 186, 214, 0.15)', borderWidth: '1px', borderColor: '#82BAD6' }}>
              <div className="mr-3 mt-0.5" style={{ color: '#82BAD6' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div style={{ color: '#333333' }}>
                {successMessage}
              </div>
            </div>
          )}
          
          {/* Error message */}
          {error && (
            <div className="p-4 rounded-md mb-6" style={{ backgroundColor: 'rgba(255, 120, 143, 0.1)', borderWidth: '1px', borderColor: '#FF788F', color: '#FF788F' }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block mb-1 text-sm" style={{ color: '#666666' }}>Name</label>
                <input 
                  type="text" 
                  id="name"
                  placeholder="Your name" 
                  className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 text-sm" style={{ color: '#666666' }}>Email</label>
                <input 
                  type="email"
                  id="email" 
                  placeholder="your.email@example.com" 
                  className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="company" className="block mb-1 text-sm" style={{ color: '#666666' }}>Company</label>
                <input 
                  type="text"
                  id="company" 
                  placeholder="Your company name" 
                  className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="title" className="block mb-1 text-sm" style={{ color: '#666666' }}>Title</label>
              <input 
                type="text"
                id="title" 
                placeholder="Suggestion title" 
                className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="details" className="block mb-1 text-sm" style={{ color: '#666666' }}>Details</label>
              <textarea 
                id="details"
                placeholder="Describe your suggestion in detail..." 
                rows={4} 
                className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                required
              />
            </div>
            <button 
              type="submit"
              className="px-6 py-3 rounded transition duration-200 disabled:opacity-50 inline-flex items-center"
              style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : "Submit Suggestion"}
            </button>
          </form>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="px-4 py-3 rounded mb-6" style={{ backgroundColor: 'rgba(255, 120, 143, 0.1)', borderWidth: '1px', borderColor: '#FF788F', color: '#FF788F' }}>
            <p>{error}</p>
          </div>
        )}
        
        {/* Roadmap Features List */}
        <h2 id="feedback-list" className="text-2xl font-bold mb-6" style={{ color: '#000000' }}>GelatoConnect Roadmap Features</h2>
        
        {/* Filtering Options */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <span className="text-sm self-center mr-2" style={{ color: '#666666' }}>Filter:</span>
          <button 
            className="text-sm px-3 py-1 rounded-full transition-colors"
            style={{ 
              backgroundColor: currentFilter === 'all' ? '#000000' : '#FFFFFF',
              color: currentFilter === 'all' ? '#FFFFFF' : '#333333',
              borderWidth: '1px',
              borderColor: '#E5DECF'
            }}
            onClick={() => setCurrentFilter('all')}
          >
            All
          </button>
          <button 
            className="text-sm px-3 py-1 rounded-full transition-colors"
            style={{ 
              backgroundColor: currentFilter === 'roadmap' ? '#000000' : '#FFFFFF',
              color: currentFilter === 'roadmap' ? '#FFFFFF' : '#333333',
              borderWidth: '1px',
              borderColor: '#E5DECF'
            }}
            onClick={() => setCurrentFilter('roadmap')}
          >
            Roadmap Features
          </button>
          <button 
            className="text-sm px-3 py-1 rounded-full transition-colors"
            style={{ 
              backgroundColor: currentFilter === 'community' ? '#000000' : '#FFFFFF',
              color: currentFilter === 'community' ? '#FFFFFF' : '#333333',
              borderWidth: '1px',
              borderColor: '#E5DECF'
            }}
            onClick={() => setCurrentFilter('community')}
          >
            Community Suggestions
          </button>
        </div>
        
        {/* User Information Capture Modal */}
        {showEmailModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="rounded-lg p-6 max-w-md w-full border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#000000' }}>Upvote "{pendingUpvoteType === 'roadmap' ? sampleRoadmapFeatures.find(f => f.id === pendingUpvoteId)?.title : feedbackItems.find(f => f.id === pendingUpvoteId)?.title}"</h3>
              <p className="mb-6" style={{ color: '#666666' }}>
                We'll keep you updated when this feature is ready or receives updates. 
                Your information will be saved for this session so you won't need to enter it again.
              </p>
              
              <form onSubmit={handleEmailSubmit}>
                <div className="mb-4">
                  <label htmlFor="upvote-name" className="block mb-1 text-sm" style={{ color: '#666666' }}>Name <span style={{ color: '#FF788F' }}>*</span></label>
                  <input 
                    type="text"
                    id="upvote-name" 
                    placeholder="Your name" 
                    className="w-full p-3 border rounded focus:outline-none focus:ring-2"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="upvote-email" className="block mb-1 text-sm" style={{ color: '#666666' }}>Email <span style={{ color: '#FF788F' }}>*</span></label>
                  <div className="relative">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#999999' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <input 
                      type="email"
                      id="upvote-email" 
                      placeholder="you@company.com" 
                      className="w-full p-3 pl-10 border rounded focus:outline-none focus:ring-2"
                      style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="upvote-company" className="block mb-1 text-sm" style={{ color: '#666666' }}>Company <span style={{ color: '#FF788F' }}>*</span></label>
                  <div className="relative">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#999999' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <input 
                      type="text"
                      id="upvote-company" 
                      placeholder="Your company name" 
                      className="w-full p-3 pl-10 border rounded focus:outline-none focus:ring-2"
                      style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="flex justify-end gap-3">
                  <button 
                    type="button"
                    className="px-4 py-2 rounded border transition-colors"
                    style={{ borderColor: '#E5DECF', color: '#333333' }}
                    onClick={() => {
                      setShowEmailModal(false);
                      setPendingUpvoteId(null);
                      setPendingUpvoteType(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 rounded transition-colors"
                    style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
                  >
                    Upvote Feature
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        
        {/* Loading State */}
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-r-transparent" style={{ borderColor: '#82BAD6', borderRightColor: 'transparent' }}></div>
            <p className="mt-4" style={{ color: '#666666' }}>Loading suggestions...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {getFilteredItems().length === 0 ? (
              <div className="text-center py-8 rounded-lg p-8 border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#666666' }}>
                <p>No suggestions yet. Be the first to share your ideas!</p>
              </div>
            ) : (
              getFilteredItems().map(item => {
                const isRoadmapFeature = 'isRoadmapFeature' in item;
                const roadmapItem = isRoadmapFeature ? item as any : null;
                
                return (
                  <div 
                    key={item.id} 
                    className="border rounded-lg p-6"
                    style={{ 
                      backgroundColor: '#FFFFFF',
                      borderColor: isRoadmapFeature ? '#82BAD6' : '#E5DECF'
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold text-xl" style={{ color: '#000000' }}>{item.title}</h3>
                          {isRoadmapFeature && (
                            <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(130, 186, 214, 0.2)', color: '#82BAD6' }}>
                              On Roadmap
                            </span>
                          )}
                          {isRoadmapFeature && (
                            <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ backgroundColor: '#FAF6EF', color: '#666666' }}>
                              {roadmapItem.category}
                            </span>
                          )}
                        </div>
                        <p className="mb-4" style={{ color: '#666666' }}>{item.details}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-xs" style={{ color: '#999999' }}>
                            <span>
                              {isRoadmapFeature 
                                ? "Official roadmap item" 
                                : `Suggested by ${item.name.split(' ')[0]}`
                              }
                            </span>
                            {!isRoadmapFeature && item.timestamp && (
                              <span className="ml-4">
                                {new Date(item.timestamp || '').toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </span>
                            )}
                          </div>
                          
                          {isRoadmapFeature && (
                            <Link href={`/#${roadmapItem.featureId}`}>
                              <a 
                                className="text-sm flex items-center gap-1"
                                style={{ color: '#82BAD6' }}
                                onClick={() => {
                                  localStorage.setItem('scrollToFeature', roadmapItem.featureId);
                                }}
                              >
                                View on roadmap
                                <ArrowLeft size={12} className="transform rotate-180" />
                              </a>
                            </Link>
                          )}
                        </div>
                      </div>
                      
                      {/* Upvote button */}
                      <div className="flex flex-col items-center ml-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF6EF' }}>
                        <button 
                          className="flex flex-col items-center" 
                          style={{ color: '#FFD869' }}
                          onClick={() => {
                            if (isRoadmapFeature) {
                              initiateUpvote(roadmapItem.featureId, 'roadmap');
                            } else {
                              initiateUpvote(item.id as number, 'community');
                            }
                          }}
                          aria-label="Upvote"
                          title="Click to upvote this feature"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                          <span className="font-bold mt-2" style={{ color: '#000000' }}>{item.votes}</span>
                          <span className="text-xs mt-1" style={{ color: '#666666' }}>votes</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 mt-12" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center border-t pt-8" style={{ borderColor: '#E5DECF' }}>
            <div className="mb-8 md:mb-0">
              <img 
                src="/images/gelatoconnect-logo-white.png" 
                alt="GelatoConnect Logo" 
                className="h-8 mb-4"
                style={{ filter: 'invert(1)' }}
              />
              <p className="text-sm" style={{ color: '#666666' }}>GelatoConnect © 2025. All rights reserved.</p>
            </div>
            <div>
              <a 
                href="/" 
                onClick={() => {
                  window.scrollTo(0, 0);
                }}
                className="inline-flex items-center border px-4 py-2 rounded-md font-medium transition-colors text-sm"
                style={{ borderColor: '#E5DECF', color: '#333333', backgroundColor: '#FFFFFF' }}
              >
                Back to Roadmap
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}