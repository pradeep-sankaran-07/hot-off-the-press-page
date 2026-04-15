import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { ThumbsUp, Mail, Building } from "lucide-react";
import { UpvoteService } from "../../services/upvoteService";

interface UpvoteButtonProps {
  featureId: string;
  featureTitle: string;
  className?: string;
}

const UpvoteButton: React.FC<UpvoteButtonProps> = ({ 
  featureId,
  featureTitle,
  className = ""
}) => {
  const [upvoted, setUpvoted] = useState(false);
  const [upvoteCount, setUpvoteCount] = useState(0);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchUpvoteStatus = async () => {
      setUpvoted(UpvoteService.hasUserVoted(featureId));
      
      const allUpvotes = UpvoteService.getAllUpvotes();
      setUpvoteCount(allUpvotes[featureId] || 0);
      
      const savedEmail = UpvoteService.getUserEmail();
      const savedName = UpvoteService.getUserName();
      const savedCompany = UpvoteService.getUserCompany();
      
      if (savedEmail) {
        setEmail(savedEmail);
        
        try {
          const response = await fetch(`/api/features/has-upvoted?feature_id=${featureId}&email=${encodeURIComponent(savedEmail)}`);
          
          if (response.ok) {
            const data = await response.json();
            if (data.hasUpvoted) {
              setUpvoted(true);
            }
          }
        } catch (err) {
          console.error("Error checking upvote status:", err);
        }
      }
      
      if (savedName) {
        setName(savedName);
      }
      
      if (savedCompany) {
        setCompany(savedCompany);
      }
      
      try {
        const response = await fetch(`/api/features/upvotes`);
        if (response.ok) {
          const counts = await response.json();
          if (counts[featureId]) {
            setUpvoteCount(counts[featureId]);
          }
        }
      } catch (err) {
        console.error("Error fetching upvote counts:", err);
      }
    };
    
    fetchUpvoteStatus();
    
    const unsubscribe = UpvoteService.subscribeToUpvotes((id, newCount) => {
      if (id === featureId) {
        setUpvoteCount(newCount);
      }
    });
    
    return () => unsubscribe();
  }, [featureId]);

  const handleUpvote = async () => {
    if (upvoted) {
      try {
        const savedEmail = UpvoteService.getUserEmail();
        
        if (!savedEmail) {
          setError("Unable to undo upvote - email not found");
          return;
        }
        
        setSubmitting(true);
        
        const response = await fetch("/api/features/remove-upvote", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            feature_id: featureId,
            email: savedEmail
          }),
        });
        
        if (!response.ok) {
          throw new Error("Failed to undo upvote");
        }
        
        const data = await response.json();
        
        UpvoteService.removeUpvote(featureId);
        
        setUpvoteCount(data.count || Math.max(0, upvoteCount - 1));
        setUpvoted(false);
        
      } catch (err) {
        console.error("Error removing upvote:", err);
        setError("Failed to undo upvote. Please try again.");
      } finally {
        setSubmitting(false);
      }
      return;
    }
    
    const savedEmail = UpvoteService.getUserEmail();
    const savedName = UpvoteService.getUserName();
    const savedCompany = UpvoteService.getUserCompany();
    
    if (savedEmail && savedName && savedCompany) {
      try {
        setSubmitting(true);
        
        const response = await fetch("/api/features/upvote", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            feature_id: featureId,
            email: savedEmail,
            name: savedName,
            company: savedCompany
          }),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          if (response.status === 400 && data.error?.includes("already upvoted")) {
            setUpvoted(true);
            return;
          }
          throw new Error(data.error || "Failed to submit upvote");
        }
        
        UpvoteService.recordUpvote(featureId, savedEmail, savedName, savedCompany);
        
        try {
          sessionStorage.setItem('userInfo', JSON.stringify({ 
            name: savedName, 
            email: savedEmail, 
            company: savedCompany 
          }));
        } catch (e) {
          console.error('Error saving user info to session:', e);
        }
        
        setUpvoteCount(data.count || upvoteCount + 1);
        setUpvoted(true);
      } catch (err: any) {
        console.error("Error upvoting feature:", err);
        setShowEmailForm(true);
      } finally {
        setSubmitting(false);
      }
    } else {
      setShowEmailForm(true);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    
    if (!company.trim()) {
      setError("Company is required");
      return;
    }
    
    setSubmitting(true);
    
    try {
      const response = await fetch("/api/features/upvote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          feature_id: featureId,
          email,
          name,
          company
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        if (response.status === 400 && data.error?.includes("already upvoted")) {
          setError(`This email address has already upvoted this feature.`);
          return;
        }
        throw new Error(data.error || "Failed to submit upvote");
      }
      
      UpvoteService.recordUpvote(featureId, email, name, company);
      
      try {
        sessionStorage.setItem('userInfo', JSON.stringify({ name, email, company }));
      } catch (e) {
        console.error('Error saving user info to session:', e);
      }
      
      setUpvoteCount(data.count || upvoteCount + 1);
      
      setUpvoted(true);
      setSubmitted(true);
      
      setTimeout(() => {
        setShowEmailForm(false);
      }, 2000);
    } catch (err: any) {
      console.error("Error upvoting feature:", err);
      setError(err.message || "Failed to upvote. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`flex flex-row items-center gap-2 ${className}`}>
      <motion.button
        className={`upvote-button inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap border transition-colors
          ${upvoted 
            ? "upvoted" 
            : ""}`}
        style={{
          backgroundColor: upvoted ? 'rgba(255, 216, 105, 0.2)' : '#FFD869',
          color: '#000000',
          borderColor: upvoted ? '#FFD869' : 'transparent'
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleUpvote}
        data-feature-id={featureId}
      >
        <ThumbsUp size={12} />
        <span>{upvoted ? "Upvoted" : "Upvote"}</span>
        <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
          {upvoteCount}
        </span>
      </motion.button>

      {showEmailForm && !submitted && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4" onClick={() => setShowEmailForm(false)}>
          <div className="fixed inset-0 bg-black/50" style={{ pointerEvents: "none" }}></div>
          <div className="relative z-10 max-w-md w-full mx-auto rounded-xl shadow-2xl border p-5 max-h-[90vh] overflow-auto" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }} onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-medium mb-4" style={{ color: '#000000' }}>Upvote "{featureTitle}"</h3>
            
            {error && (
              <div className="p-3 rounded mb-4 text-sm" style={{ backgroundColor: 'rgba(255, 120, 143, 0.1)', borderColor: '#FF788F', borderWidth: '1px', color: '#FF788F' }}>
                {error}
              </div>
            )}
            
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                  Name <span style={{ color: '#FF788F' }}>*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full border rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 transition-all text-sm"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                  Email <span style={{ color: '#FF788F' }}>*</span>
                </label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#999999' }} />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full border rounded-md py-2 pl-8 pr-3 shadow-sm focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-1" style={{ color: '#333333' }}>
                  Company <span style={{ color: '#FF788F' }}>*</span>
                </label>
                <div className="relative">
                  <Building size={14} className="absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#999999' }} />
                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="block w-full border rounded-md py-2 pl-8 pr-3 shadow-sm focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF', color: '#000000' }}
                    required
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowEmailForm(false)}
                  className="px-3 py-2 border rounded-md text-sm transition-colors"
                  style={{ borderColor: '#E5DECF', color: '#333333' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 transition-colors"
                  style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
                >
                  {submitting ? (
                    <span className="inline-flex items-center">
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></span>
                      Submitting...
                    </span>
                  ) : (
                    "Upvote Feature"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {submitted && (
        <div className="text-sm animate-fadeIn" style={{ color: '#82BAD6' }}>
          Thanks! We'll keep you updated.
        </div>
      )}
    </div>
  );
};

export default UpvoteButton;
