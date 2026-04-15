import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Features available for selection
interface Feature {
  id: string;
  title: string;
  category: string;
}

// Feedback types
type FeedbackType = "feedback" | "early-access";

// All available features for the dropdown - EXACT 1:1 MATCH WITH ROADMAP PAGE
const allFeatures: Feature[] = [
  // Growth section - 5 features
  { id: "b2b-web-to-print-ftp", title: "B2B web-to-print support & FTP order ingestion", category: "Growth" },
  { id: "store-link-pod-platform", title: "Fully white-label POD platform: Store Link", category: "Growth" },
  { id: "extended-embroidery-support", title: "Extended Embroidery Support", category: "Growth" },
  { id: "more-pre-integrated-global-brands", title: "More Pre-Integrated Global Brands", category: "Growth" },
  { id: "rate-shopping-cost-intelligence", title: "Rate Shopping & Cost Intelligence Dashboard", category: "Growth" },
  
  // MIS expansion section - 2 features
  { id: "ai-estimator-upgrade", title: "AI-Estimator Upgrade", category: "MIS expansion" },
  { id: "ai-powered-mis", title: "AI-Powered MIS", category: "MIS expansion" },
  
  // Efficiency section - 6 features
  { id: "advanced-apparel-product-engine", title: "Advanced Apparel Product Engine", category: "Efficiency" },
  { id: "ai-workflow-assistant", title: "Workflow Assistant", category: "Efficiency" },
  { id: "production-path-prioritization", title: "Production Path Prioritization", category: "Efficiency" },
  { id: "machine-integration-jdf-jmf", title: "Machine Integration & JDF/JMF Direct Press Connectivity", category: "Efficiency" },
  { id: "ai-powered-user-experience", title: "AI Powered User Experience", category: "Efficiency" },
  { id: "pre-flight-templating", title: "Pre-Flight Templating", category: "Efficiency" },

  // Control section - 5 features
  { id: "pricing-invoicing-sku", title: "Pricing and Invoicing for SKU-Based Work", category: "Control" },
  { id: "auto-consumption-paper-stock", title: "Auto-consumption paper stock", category: "Control" },
  { id: "enhanced-troubleshooting", title: "Enhanced Troubleshooting", category: "Control" },
  { id: "ai-anomaly-detection-surcharges", title: "AI-powered anomaly detection to flag unexpected carrier surcharges", category: "Control" },
  { id: "direct-rip-submission-cloud-to-print", title: "Direct RIP submission & Cloud-to-print", category: "Control" },

  // Beyond Q1 features - 4 features
  { id: "direct-mail-packaging", title: "Direct Mail Packaging and Labels", category: "Beyond Q1" },
  { id: "co2-tracking", title: "End-to-End CO2 Tracking", category: "Beyond Q1" },
  { id: "machine-connectivity", title: "Machine Connectivity and Insights", category: "Beyond Q1" },
  { id: "content-moderation", title: "Content Moderation", category: "Beyond Q1" },
  
  // Other option (not counted in the roadmap features)
  { id: "other", title: "Other / General Feedback", category: "General" }
];

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFeatureId?: string; // Optional feature ID that can be passed to pre-select
  initialFeedbackType?: FeedbackType; // Optional initial feedback type
}

// Function to get user info from sessionStorage
const getUserInfoFromSession = () => {
  try {
    const userInfo = sessionStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  } catch (e) {
    console.error('Error getting user info from session:', e);
    return null;
  }
};

// Function to save user info to sessionStorage
const saveUserInfoToSession = (name: string, email: string, company: string) => {
  try {
    sessionStorage.setItem('userInfo', JSON.stringify({ name, email, company }));
  } catch (e) {
    console.error('Error saving user info to session:', e);
  }
};

const FeedbackModal = ({ isOpen, onClose, selectedFeatureId, initialFeedbackType = "feedback" }: FeedbackModalProps) => {
  // Get stored user info for initial state
  const savedUserInfo = getUserInfoFromSession();
  
  const [name, setName] = useState(savedUserInfo?.name || "");
  const [email, setEmail] = useState(savedUserInfo?.email || "");
  const [company, setCompany] = useState(savedUserInfo?.company || ""); // Added company field
  const [feedback, setFeedback] = useState("");
  const [featureId, setFeatureId] = useState(selectedFeatureId || "other");
  const [feedbackType, setFeedbackType] = useState<FeedbackType>(initialFeedbackType);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  
  // Refresh user data from sessionStorage whenever the modal is opened
  useEffect(() => {
    if (isOpen) {
      const freshUserInfo = getUserInfoFromSession();
      if (freshUserInfo) {
        // Always update form fields with the latest user info from sessionStorage
        // This ensures the fields are autofilled with the most recent user data
        if (freshUserInfo.name) setName(freshUserInfo.name);
        if (freshUserInfo.email) setEmail(freshUserInfo.email);
        if (freshUserInfo.company) setCompany(freshUserInfo.company);
      }
    }
  }, [isOpen]);
  
  // Update featureId when selectedFeatureId prop changes
  useEffect(() => {
    if (selectedFeatureId) {
      setFeatureId(selectedFeatureId);
    }
  }, [selectedFeatureId]);
  
  // Update the feedbackType when initialFeedbackType prop changes
  useEffect(() => {
    setFeedbackType(initialFeedbackType);
  }, [initialFeedbackType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    // Find the feature title for the selected feature ID
    const selectedFeature = allFeatures.find(f => f.id === featureId);
    const featureTitle = selectedFeature ? selectedFeature.title : "Other";
    
    // Validation - require email for all submissions
    if (!email.trim()) {
      setError("Email is required for all submissions.");
      setIsSubmitting(false);
      return;
    }

    // Validation - require company
    if (!company.trim()) {
      setError("Company name is required for all submissions.");
      setIsSubmitting(false);
      return;
    }
    
    try {
      let response;
      
      // Use the proper endpoint based on feedback type
      if (feedbackType === "early-access") {
        // Send to early access endpoint
        response = await fetch("/api/early-access", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            company,
            feature_id: featureId, // Match the schema field name
            comments: feedback, // Include the additional comments field
          }),
        });
      } else {
        // Regular feedback - use original endpoint
        response = await fetch("/api/feedback/items", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: `Feedback for ${featureTitle}`,
            details: feedback,
            name,
            email,
            company,
            // Make sure we're only setting feature_id if it's a valid feature, not 'other'
            ...(featureId && featureId !== 'other' ? { feature_id: featureId } : {}),
            // Match schema fields as needed
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`Failed to submit ${feedbackType}. Please try again.`);
      }

      // Save user info to session storage for future forms
      saveUserInfoToSession(name, email, company);

      // Set success message based on feedback type
      setIsSubmitted(true);
      
      // Keep user data in the form since it's saved in session
      setFeedback("");
      setFeatureId("other"); // Reset the feature selector
    } catch (err) {
      console.error("Error submitting feedback:", err);
      setError("Failed to submit your feedback. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form state after animation completes
    setTimeout(() => {
      if (isSubmitted) setIsSubmitted(false);
      if (error) setError("");
    }, 300);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4" onClick={handleClose}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', pointerEvents: "none" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="feedback-modal relative z-10 w-full max-w-xl mx-auto rounded-xl p-5 shadow-2xl border max-h-[90vh] overflow-auto"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute right-3 top-3 transition-colors"
              style={{ color: '#999999' }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="mt-1">
              {!isSubmitted ? (
                <>
                  <h2 className="text-lg font-bold mb-3" style={{ color: '#000000' }}>Want early access or have feedback?</h2>

                  {error && (
                    <div className="p-3 rounded mb-4" style={{ backgroundColor: 'rgba(255, 120, 143, 0.1)', borderWidth: '1px', borderColor: '#FF788F', color: '#FF788F' }}>
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                    <div className="md:col-span-2 mb-1">
                      <label htmlFor="feedbackType" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        What would you like to do?
                      </label>
                      <div className="flex">
                        <button
                          type="button"
                          onClick={() => setFeedbackType("feedback")}
                          className="flex-1 py-2 px-3 rounded-l-md focus:outline-none border"
                          style={{ 
                            backgroundColor: feedbackType === "feedback" ? '#000000' : '#FFFFFF',
                            color: feedbackType === "feedback" ? '#FFFFFF' : '#333333',
                            borderColor: '#E5DECF'
                          }}
                        >
                          Share Feedback
                        </button>
                        <button
                          type="button"
                          onClick={() => setFeedbackType("early-access")}
                          className="flex-1 py-2 px-3 rounded-r-md focus:outline-none border"
                          style={{ 
                            backgroundColor: feedbackType === "early-access" ? '#000000' : '#FFFFFF',
                            color: feedbackType === "early-access" ? '#FFFFFF' : '#333333',
                            borderColor: '#E5DECF'
                          }}
                        >
                          Request Early Access
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        Name <span style={{ color: '#FF788F' }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full rounded-md border py-2 px-3 shadow-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        Email <span style={{ color: '#FF788F' }}>*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full rounded-md border py-2 px-3 shadow-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label htmlFor="company" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        Company <span style={{ color: '#FF788F' }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="block w-full rounded-md border py-2 px-3 shadow-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="featureId" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        Which feature are you interested in? <span style={{ color: '#FF788F' }}>*</span>
                      </label>
                      <select
                        id="featureId"
                        value={featureId}
                        onChange={(e) => setFeatureId(e.target.value)}
                        className="block w-full rounded-md border py-2 px-3 shadow-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                        required
                      >
                        <option value="other">Select a feature...</option>
                        
                        {['Growth', 'Efficiency', 'Control', 'MIS expansion', 'Beyond Q1', 'General'].map(category => {
                          const categoryFeatures = allFeatures.filter(feature => feature.category === category);
                          return categoryFeatures.length > 0 ? (
                            <optgroup key={category} label={category}>
                              {categoryFeatures.map(feature => (
                                <option key={feature.id} value={feature.id}>
                                  {feature.title}
                                </option>
                              ))}
                            </optgroup>
                          ) : null;
                        })}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="feedback" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                        {feedbackType === "feedback" ? "Feedback / Comments" : "Additional Comments"}
                        {feedbackType === "feedback" && <span style={{ color: '#FF788F' }}> *</span>}
                      </label>
                      <textarea
                        id="feedback"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={4}
                        className="block w-full rounded-md border py-2 px-3 shadow-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                        required={feedbackType === "feedback"}
                        placeholder={feedbackType === "early-access" 
                          ? "Any specific aspects of this feature you're interested in?" 
                          : "Share your thoughts, suggestions, or questions..."}
                      />
                      {feedbackType === "early-access" && (
                        <p className="mt-1 text-xs" style={{ color: '#666666' }}>
                          We'll contact you when this feature is available for early access.
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2 mt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center py-2 px-4 rounded-md font-medium transition-colors"
                        style={{ backgroundColor: '#000000', color: '#FFFFFF', opacity: isSubmitting ? 0.7 : 1 }}
                      >
                        {isSubmitting ? "Submitting..." : "Submit"}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full" style={{ backgroundColor: 'rgba(130, 186, 214, 0.2)' }}>
                    <svg
                      className="h-6 w-6"
                      style={{ color: '#82BAD6' }}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  
                  {feedbackType === "early-access" ? (
                    <>
                      <h3 className="mt-3 text-xl font-medium" style={{ color: '#000000' }}>Early access request received!</h3>
                      <p className="mt-2" style={{ color: '#666666' }}>
                        Thanks for your interest! We'll reach out to you when this feature becomes available for early access.
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="mt-3 text-xl font-medium" style={{ color: '#000000' }}>Thank you for your feedback!</h3>
                      <p className="mt-2" style={{ color: '#666666' }}>
                        We appreciate you taking the time to share your thoughts with us.
                      </p>
                    </>
                  )}
                  
                  <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
                    <button
                      onClick={handleClose}
                      className="inline-flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md transition-colors"
                      style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default FeedbackModal;