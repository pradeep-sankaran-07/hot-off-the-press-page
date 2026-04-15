import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, ArrowRight } from "lucide-react";
import FeedbackModal from "./FeedbackModal";
import { Link } from "wouter";

type FeedbackType = "feedback" | "early-access";

interface FeedbackButtonProps {
  featureId?: string;
  className?: string;
  label?: string;
  variant?: 'fixed' | 'inline' | 'fixed-idea';
  redirectToFeedbackPage?: boolean;
  initialFeedbackType?: FeedbackType;
}

const FeedbackButton: React.FC<FeedbackButtonProps> = ({ 
  featureId,
  className = "",
  label = "Request early access / Feedback",
  variant = 'fixed',
  redirectToFeedbackPage = false,
  initialFeedbackType = "feedback"
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  let buttonStyle = "";
  let buttonInlineStyle: React.CSSProperties = {};
  
  if (variant === 'fixed') {
    buttonStyle = "fixed bottom-6 right-6 z-40 flex items-center justify-center rounded-full p-4 shadow-lg transition-colors";
    buttonInlineStyle = { backgroundColor: '#000000', color: '#FFFFFF' };
  } else if (variant === 'fixed-idea') {
    buttonStyle = "fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full py-2 px-4 shadow-lg transition-colors";
    buttonInlineStyle = { backgroundColor: '#000000', color: '#FFFFFF' };
  } else {
    buttonStyle = "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium shadow transition-colors";
    buttonInlineStyle = { backgroundColor: '#82BAD6', color: '#000000' };
  }

  if (redirectToFeedbackPage) {
    return (
      <Link href="/feedback">
        <motion.a
          className={`${buttonStyle} ${className} cursor-pointer`}
          style={buttonInlineStyle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={label}
        >
          {variant === 'fixed-idea' ? (
            <>
              <Lightbulb size={16} />
              <span className="font-medium text-sm whitespace-nowrap">{label}</span>
              <ArrowRight size={14} />
            </>
          ) : variant === 'fixed' ? (
            <MessageSquare size={24} />
          ) : (
            <>
              <MessageSquare size={16} />
              <span>{label}</span>
            </>
          )}
        </motion.a>
      </Link>
    );
  }

  return (
    <>
      <motion.button
        className={`${buttonStyle} ${className}`}
        style={buttonInlineStyle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        aria-label={label}
      >
        {variant === 'fixed-idea' ? (
          <>
            <Lightbulb size={16} />
            <span className="font-medium text-sm whitespace-nowrap">{label}</span>
          </>
        ) : variant === 'fixed' ? (
          <MessageSquare size={24} />
        ) : (
          <>
            <MessageSquare size={16} />
            <span>{label}</span>
          </>
        )}
      </motion.button>

      <FeedbackModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedFeatureId={featureId}
        initialFeedbackType={initialFeedbackType}
      />
    </>
  );
};

export default FeedbackButton;
