import React, { useState, useEffect } from "react";
import HowToUseSection from "./HowToUseSection";
import { motion } from "framer-motion";
import VideoPlayer from "./VideoPlayer";
import { useMobile } from "@/hooks/use-mobile";
import { placeholderImages } from "./placeholderImages";
import { featureImageMap } from "./featureImageMapping";
import FeedbackButton from "./FeedbackButton";
import UpvoteButton from "./UpvoteButton";

interface FeatureCardProps {
  title: string;
  description: string;
  tagline?: string;
  isNew?: boolean;
  isImproved?: boolean;
  bgColor: string;
  imageUrl?: string;
  videoUrl?: string;
  howToUse?: string;
  benefits?: string[];
  helpLink?: string;
  associatedLogos?: string[];
  index?: number;
  id?: string;
  sectionId?: string;
}

function getSectionAccentColor(sectionId?: string): string {
  switch (sectionId) {
    case 'growth': return '#82BAD6';
    case 'efficiency': return '#FFD869';
    case 'control': return '#FFA05E';
    case 'mis-expansion': return '#FF788F';
    case 'beyond-q1': return '#E5DECF';
    default: return '#82BAD6';
  }
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  title, 
  description,
  tagline,
  isNew,
  isImproved,
  bgColor,
  imageUrl,
  videoUrl,
  howToUse,
  benefits,
  helpLink,
  associatedLogos,
  index = 0,
  id,
  sectionId
}) => {
  const accentColor = getSectionAccentColor(sectionId);
  const isReversed = index % 2 === 1;
  const isMobile = useMobile();
  
  if (id === "ai-powered-mis") {
    return (
      <div 
        id={id} 
        className="p-5 md:p-6 relative rounded-lg shadow-sm mb-12 border box-border hover:shadow-md transition-shadow duration-300 scroll-mt-0"
        style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}
      >
        <div className="max-w-full mx-auto">
          <motion.h3 
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: '#000000' }}
          >
            {title}
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
            <div>
              <p className="text-md leading-relaxed" style={{ color: '#333333' }}>{description}</p>
            </div>
            
            <div className="p-4 rounded-md border" style={{ backgroundColor: '#FAF6EF', borderColor: '#E5DECF' }}>
              <h4 className="text-lg font-semibold mb-2" style={{ color: accentColor }}>Benefits</h4>
              <div className="text-base" style={{ color: '#333333' }}>
                <HowToUseSection howToUse={howToUse || ""} helpLink={helpLink} />
              </div>
              
              <div className="mt-3 pt-3" style={{ borderTopColor: '#E5DECF', borderTopWidth: '1px' }}>
                <div className="flex flex-wrap gap-2">
                  <UpvoteButton 
                    featureId={id} 
                    featureTitle={title}
                    className="flex-grow-0"
                  />
                  <FeedbackButton 
                    variant="inline" 
                    featureId={id}
                    initialFeedbackType="early-access"
                    label="Early access"
                    className="flex-grow-0"
                  />
                  <FeedbackButton 
                    variant="inline" 
                    featureId={id}
                    initialFeedbackType="feedback"
                    label="Feedback"
                    className="flex-grow-0"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <img 
              src={featureImageMap["ai-powered-mis"]} 
              alt={`${title} illustration`} 
              className="w-full h-auto rounded-lg object-contain border"
              style={{ width: '100%', borderColor: '#E5DECF' }}
            />
          </motion.div>
        </div>
      </div>
    );
  }
  
  return (
    <div 
      id={id} 
      className="p-5 md:p-6 relative rounded-lg shadow-sm mb-12 border box-border hover:shadow-md transition-shadow duration-300 scroll-mt-0"
      style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}
    >
      <div className="max-w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
          <div className={`${isReversed ? 'md:order-2' : ''}`}>
            <motion.h3 
              className="text-2xl md:text-3xl font-bold mb-3"
              style={{ color: '#000000' }}
            >
              {title}
            </motion.h3>
            
            {tagline && (
              <p className="font-medium mb-2 text-sm" style={{ color: '#666666' }}>{tagline}</p>
            )}
            
            <p className="mb-5 text-md leading-relaxed" style={{ color: '#333333' }}>{description}</p>
            
            {howToUse && (
              <div className="mb-5 p-4 rounded-md border" style={{ backgroundColor: '#FAF6EF', borderColor: '#E5DECF' }}>
                <h4 className="text-lg font-semibold mb-2" style={{ color: accentColor }}>Benefits</h4>
                <div className="text-base" style={{ color: '#333333' }}>
                  <HowToUseSection howToUse={howToUse} helpLink={helpLink} />
                </div>
                
                {id && (
                  <div className="mt-3 pt-3" style={{ borderTopColor: '#E5DECF', borderTopWidth: '1px' }}>
                    <div className="flex flex-wrap gap-2">
                      <UpvoteButton 
                        featureId={id} 
                        featureTitle={title}
                        className="flex-grow-0"
                      />
                      <FeedbackButton 
                        variant="inline" 
                        featureId={id}
                        initialFeedbackType="early-access"
                        label="Early access"
                        className="flex-grow-0"
                      />
                      <FeedbackButton 
                        variant="inline" 
                        featureId={id}
                        initialFeedbackType="feedback"
                        label="Feedback"
                        className="flex-grow-0"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {!howToUse && id && (
              <div className="mb-5 p-4 rounded-md border" style={{ backgroundColor: '#FAF6EF', borderColor: '#E5DECF' }}>
                <div className="flex flex-wrap gap-2">
                  <UpvoteButton 
                    featureId={id} 
                    featureTitle={title}
                    className="flex-grow-0"
                  />
                  <FeedbackButton 
                    variant="inline" 
                    featureId={id}
                    initialFeedbackType="early-access"
                    label="Early access"
                    className="flex-grow-0"
                  />
                  <FeedbackButton 
                    variant="inline" 
                    featureId={id}
                    initialFeedbackType="feedback"
                    label="Feedback"
                    className="flex-grow-0"
                  />
                </div>
              </div>
            )}
            
            {associatedLogos && associatedLogos.length > 0 && (
              <div className="p-3 rounded-md" style={{ backgroundColor: '#FAF6EF' }}>
                <p className="text-xs mb-2" style={{ color: '#666666' }}>Co-developed with guidance from:</p>
                <div className="flex flex-wrap gap-3">
                  {associatedLogos.map((logo, idx) => (
                    <img 
                      key={idx} 
                      src={logo} 
                      alt="Beta customer logo" 
                      className="h-5 opacity-70 hover:opacity-100"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Visualization column */}
          <div className={`${isReversed ? 'md:order-1' : ''} flex items-center justify-center`}>
            {/* Use direct image rendering based on ID */}
            <div className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                {id === "ai-estimator" && (
                  <img 
                    src={featureImageMap["ai-estimator"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "gelato-hq" && (
                  <img 
                    src={featureImageMap["gelato-hq"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "streamlined-personalised-order-handling" && (
                  <img 
                    src={featureImageMap["streamlined-personalised-order-handling"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "customer-connectors" && (
                  <img 
                    src={featureImageMap["customer-connectors"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "gcp-suppliers" && (
                  <img 
                    src={featureImageMap["gcp-suppliers"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "machine-integrations" && (
                  <img 
                    src={featureImageMap["machine-integrations"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "real-time-splitting" && (
                  <img 
                    src={featureImageMap["real-time-splitting"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "packaging-checks" && (
                  <img 
                    src={featureImageMap["packaging-checks"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "aggregated-packaging" && (
                  <img 
                    src={featureImageMap["aggregated-packaging"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "workflow-builder" && (
                  <img 
                    src={featureImageMap["workflow-builder"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "next-gen-imposition" && (
                  <img 
                    src={featureImageMap["next-gen-imposition"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Other feature images */}
                {id === "customer-shipping-markups" && (
                  <img 
                    src={"/feature-images/shipping-markups.png"}
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "cost-optimization" && (
                  <img 
                    src={featureImageMap["cost-optimization"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "apparel-jit" && (
                  <img 
                    src={featureImageMap["apparel-jit"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "dtf-workflow" && (
                  <img 
                    src={featureImageMap["dtf-workflow"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}

                {id === "apparel-dtf" && (
                  <img 
                    src={featureImageMap["apparel-dtf"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "apparel-dtg" && (
                  <img 
                    src={featureImageMap["apparel-dtg"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "dtg-integration" && (
                  <img 
                    src={featureImageMap["dtg-integration"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "accounting-integrations" && (
                  <img 
                    src={featureImageMap["accounting-integrations"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "carrier-setup" && (
                  <img 
                    src={featureImageMap["carrier-setup"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "cost-management" && (
                  <img 
                    src={featureImageMap["cost-management"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Q4 2025 & Q1 2026 feature images */}
                {id === "production-tracker" && (
                  <img 
                    src={featureImageMap["production-tracker"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "enhanced-troubleshooting" && (
                  <img 
                    src={featureImageMap["enhanced-troubleshooting"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-cover"
                    style={{ width: '100%', height: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "logistics-billing" && (
                  <img 
                    src={featureImageMap["logistics-billing"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "content-moderation" && (
                  <img 
                    src={featureImageMap["content-moderation"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-workflow-wizard" && (
                  <img 
                    src={featureImageMap["ai-workflow-wizard"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "configurable-packaging-workflow" && (
                  <img 
                    src={featureImageMap["configurable-packaging-workflow"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "smart-packaging-recommendations" && (
                  <img 
                    src={featureImageMap["smart-packaging-recommendations"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "intelligent-batching-rules" && (
                  <img 
                    src={featureImageMap["intelligent-batching-rules"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-imposition-wizard" && (
                  <img 
                    src={featureImageMap["ai-imposition-wizard"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-packaging-slips" && (
                  <img 
                    src={featureImageMap["ai-packaging-slips"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "pricing-invoicing-sku" && (
                  <img 
                    src={featureImageMap["pricing-invoicing-sku"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}

                {/* Beyond Q2 section images */}
                {id === "ai-mis" && (
                  <img 
                    src={featureImageMap["ai-mis"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "direct-mail-packaging" && (
                  <img 
                    src={featureImageMap["direct-mail-packaging"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "co2-tracking" && (
                  <img 
                    src={featureImageMap["co2-tracking"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "machine-connectivity" && (
                  <img 
                    src={featureImageMap["machine-connectivity"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Q4 2025 & Q1 2026 Growth section images */}
                {id === "more-pre-integrated-global-brands" && (
                  <img 
                    src={featureImageMap["more-pre-integrated-global-brands"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "rate-shopping-cost-intelligence" && (
                  <img 
                    src={featureImageMap["rate-shopping-cost-intelligence"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "b2b-web-to-print-ftp" && (
                  <img 
                    src={featureImageMap["b2b-web-to-print-ftp"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "store-link-pod-platform" && (
                  <img 
                    src={featureImageMap["store-link-pod-platform"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "extended-embroidery-support" && (
                  <img 
                    src={featureImageMap["extended-embroidery-support"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Q4 2025 & Q1 2026 Efficiency section images */}
                {id === "advanced-apparel-product-engine" && (
                  <img 
                    src={featureImageMap["advanced-apparel-product-engine"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-powered-mis" && (
                  <img 
                    src={featureImageMap["ai-powered-mis"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-powered-user-experience" && (
                  <img 
                    src={featureImageMap["ai-powered-user-experience"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-workflow-assistant" && (
                  <img 
                    src={featureImageMap["ai-workflow-assistant"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "machine-integration-jdf-jmf" && (
                  <img 
                    src={featureImageMap["machine-integration-jdf-jmf"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "production-path-prioritization" && (
                  <img 
                    src={featureImageMap["production-path-prioritization"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "pre-flight-templating" && (
                  <img 
                    src={featureImageMap["pre-flight-templating"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-estimator-upgrade" && (
                  <img 
                    src={featureImageMap["ai-estimator-upgrade"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Q4 2025 & Q1 2026 Control section images */}
                {id === "auto-consumption-paper-stock" && (
                  <img 
                    src={featureImageMap["auto-consumption-paper-stock"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "ai-anomaly-detection-surcharges" && (
                  <img 
                    src={featureImageMap["ai-anomaly-detection-surcharges"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {id === "direct-rip-submission-cloud-to-print" && (
                  <img 
                    src={featureImageMap["direct-rip-submission-cloud-to-print"]} 
                    alt={`${title} illustration`} 
                    className="w-full h-auto rounded-md max-w-full object-contain"
                    style={{ width: '100%', maxHeight: '280px', border: '1px solid #E5DECF' }}
                  />
                )}
                
                {/* Duplicates removed - these features are already handled above */}
                
                {id && !["ai-estimator", "gelato-hq", "customer-connectors", "gcp-suppliers", 
                        "machine-integrations", "real-time-splitting", "packaging-checks", 
                        "aggregated-packaging", "workflow-builder", "next-gen-imposition", "customer-shipping-markups",
                        "cost-optimization", "cost-management", "apparel-jit", "dtf-workflow", "dtg-integration",
                        "accounting-integrations", "carrier-setup", "ai-mis", "direct-mail-packaging",
                        "production-tracker", "enhanced-troubleshooting", "logistics-billing", "content-moderation",
                        "co2-tracking", "machine-connectivity", "apparel-dtf", "apparel-dtg", 
                        "ai-workflow-wizard", "configurable-packaging-workflow", "smart-packaging-recommendations", 
                        "intelligent-batching-rules", "ai-imposition-wizard", "ai-packaging-slips", "pricing-invoicing-sku",
                        "streamlined-personalised-order-handling",
                        "more-pre-integrated-global-brands", "rate-shopping-cost-intelligence", "b2b-web-to-print-ftp",
                        "store-link-pod-platform", "extended-embroidery-support", "advanced-apparel-product-engine",
                        "ai-powered-mis", "ai-powered-user-experience", "ai-workflow-assistant", "machine-integration-jdf-jmf",
                        "production-path-prioritization", "pre-flight-templating", "ai-estimator-upgrade",
                        "auto-consumption-paper-stock", "ai-anomaly-detection-surcharges", "direct-rip-submission-cloud-to-print"].includes(id) && (
                  <div className="w-full h-[280px] rounded-md overflow-hidden" style={{ border: '1px solid #E5DECF' }}>
                    <img 
                      src={featureImageMap["dtg-integration"]} 
                      alt="Feature visualization" 
                      className="w-full h-full object-contain"
                      style={{ width: '100%', maxHeight: '280px' }}
                    />
                  </div>
                )}
                
                {!id && (
                  <div className="w-full h-[280px] rounded-md overflow-hidden" style={{ border: '1px solid #E5DECF' }}>
                    <img 
                      src={featureImageMap["dtg-integration"]} 
                      alt="Feature visualization" 
                      className="w-full h-full object-contain"
                      style={{ width: '100%', maxHeight: '280px' }}
                    />
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;