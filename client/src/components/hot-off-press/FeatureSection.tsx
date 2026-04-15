import React, { forwardRef } from "react";
import FeatureCard from "./FeatureCard";
import { motion } from "framer-motion";
import { placeholderImages } from "./placeholderImages";
import { featureImageMap } from "./featureImageMapping";
import HowToUseSection from "./HowToUseSection";
import FeedbackButton from "./FeedbackButton";
import UpvoteButton from "./UpvoteButton";

// Direct image path function - use feature image mapping
function getFeatureImage(featureId?: string): string {
  if (!featureId) return '';
  
  // Use the centralized feature image mapping
  return featureImageMap[featureId] || '';
}

// Import videos directly from attached assets
import aiVideo from "@assets/1_Add new customers & products faster with AI.mp4";
import pickVideo from "@assets/2_Pick and pack stock item.mp4";
import productionVideo from "@assets/3_Production Status tracker.mp4";
import storefrontVideo from "@assets/4_Storefront integrations.mp4";
import brandsVideo from "@assets/5_Ready-to-go customer integrations.mp4";
import routingVideo from "@assets/6_Order routing.mp4";
import shippingVideo from "@assets/7_Customer Shipping Markups.mp4";
import templatesVideo from "@assets/8_Ready-to-go templates for shipping.mp4";
import mobileVideo from "@assets/9_Executive dashboard and notifications on mobile app.mp4";
import analyticsVideo from "@assets/10_Order intake analytics.mp4";

// Mapping feature ids to their video files
const videoMappings: Record<string, string> = {
  "ai-product-builder": aiVideo,
  "pick-and-pack": pickVideo,
  "production-status-tracker": productionVideo,
  "storefront-integrations": storefrontVideo,
  "pre-integrated-brands": brandsVideo,
  "order-routing": routingVideo,
  "customer-shipping-markups": shippingVideo,
  "shipping-templates": templatesVideo,
  "mobile-dashboard": mobileVideo,
  "order-analytics": analyticsVideo
};

interface Feature {
  id?: string;
  title: string;
  description: string;
  tagline?: string;
  isNew?: boolean;
  isImproved?: boolean;
  imageUrl?: string;
  howToUse?: string;
  benefits?: string[];
  helpLink?: string;
  associatedLogos?: string[];
}

interface FeatureSectionProps {
  id: string;
  title: string;
  features: Feature[];
  bgColor: string;
  moreWaysToWin?: boolean;
}

// Get section accent color based on section ID
function getSectionAccentColor(sectionId: string): string {
  switch (sectionId) {
    case 'growth': return '#82BAD6'; // Sky
    case 'efficiency': return '#FFD869'; // Sunbeam
    case 'control': return '#FFA05E'; // Rise
    case 'mis-expansion': return '#FF788F'; // Raspberry
    case 'beyond-q1': return '#E5DECF'; // Moonlight
    default: return '#82BAD6';
  }
}

const FeatureSection = forwardRef<HTMLElement, FeatureSectionProps>((props, ref) => {
  const { id, title, features, bgColor, moreWaysToWin = false } = props;
  
  const accentColor = getSectionAccentColor(id);
  
  // Create anchor ID from title
  const anchorId = id;
  
  return (
    <section 
      id={anchorId} 
      className="py-16 px-2 md:px-4 scroll-mt-0 relative overflow-hidden"
      style={{ backgroundColor: '#FAF6EF' }}
      ref={ref}
    >
      {/* Subtle pattern background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#E5DECF 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-full mx-auto relative z-10 px-2 md:px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 relative"
        >
          {/* Accent line with section color */}
          <motion.div 
            className="absolute -left-6 top-1/2 transform -translate-y-1/2 w-4 h-[2px]"
            style={{ backgroundColor: accentColor }}
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 16, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />
          
          <motion.h2 
            className="text-4xl md:text-6xl font-bold relative z-10 uppercase tracking-wider"
            style={{ color: '#000000' }}
          >
            {title}
          </motion.h2>
          
          {/* Underline highlight with section color */}
          <motion.div 
            className="h-[3px] mt-3"
            style={{ backgroundColor: accentColor }}
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "150px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          />
        </motion.div>
        
        {moreWaysToWin ? (
          // Beyond Q1 section with enhanced feature cards
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="space-y-12"
          >
            <div className="mt-8 space-y-6 max-w-6xl mx-auto">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="pb-6 mb-12"
                style={{ borderBottomColor: '#E5DECF', borderBottomWidth: '1px' }}
              >
                <motion.p
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.8, delay: 0.3 } }
                  }}
                  className="mb-4 text-lg font-medium"
                  style={{ color: '#666666' }}
                >
                  Looking ahead
                </motion.p>
                <motion.h3 
                  className="text-3xl md:text-4xl font-bold uppercase tracking-wider"
                  style={{ color: '#000000' }}
                >
                  Beyond Q1 2026 Roadmap
                </motion.h3>
                <motion.p
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.8, delay: 0.5 } }
                  }}
                  className="mt-4 md:text-lg max-w-3xl"
                  style={{ color: '#333333' }}
                >
                  These advanced capabilities represent our longer-term vision for GelatoConnect and directional guidance from our customers, and is planned for development beyond Q1 2026.
                </motion.p>
              </motion.div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-12">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    id={feature.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.1 } }
                    }}
                    className="p-6 rounded-lg border transition-all duration-300 shadow-sm relative group"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E5DECF' }}
                  >
                    {/* Feature badge */}
                    <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full text-xs font-semibold shadow-sm" style={{ backgroundColor: '#E5DECF', color: '#000000' }}>
                      Future Roadmap
                    </div>
                    
                    {/* Title and description */}
                    <h4 className="text-2xl font-semibold mb-4 transition-colors duration-300" style={{ color: '#000000' }}>{feature.title}</h4>
                    <p className="mb-6 leading-relaxed" style={{ color: '#333333' }}>{feature.description}</p>
                    
                    {/* Benefits section */}
                    {feature.howToUse && (
                      <div className="mb-5 p-4 rounded-md border transition-colors duration-300" style={{ backgroundColor: '#FAF6EF', borderColor: '#E5DECF' }}>
                        <h5 className="text-lg font-medium mb-3" style={{ color: '#82BAD6' }}>Key Benefits</h5>
                        <div style={{ color: '#333333' }}>
                          <HowToUseSection howToUse={feature.howToUse} />
                        </div>
                      </div>
                    )}
                    
                    {/* Visual element */}
                    <div className="mt-3">
                      {feature.id && featureImageMap[feature.id] && (
                        <img 
                          src={featureImageMap[feature.id]} 
                          alt={`${feature.title} visualization`} 
                          className="w-full h-auto rounded-md shadow-sm border"
                          style={{ borderColor: '#E5DECF' }}
                        />
                      )}
                      
                      {feature.id && !featureImageMap[feature.id] && (
                        <div className="h-[200px] rounded-md overflow-hidden relative flex items-center justify-center" style={{ backgroundColor: '#FAF6EF' }}>
                          <div className="text-center">
                            <p className="text-sm font-medium" style={{ color: '#999999' }}>Image coming soon</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Feedback and Upvote Buttons */}
                    {feature.id && (
                      <div className="mb-6 mt-4 space-y-2">
                        <div className="flex flex-wrap gap-2">
                          <UpvoteButton 
                            featureId={feature.id} 
                            featureTitle={feature.title}
                            className="flex-grow-0"
                          />
                          <FeedbackButton 
                            variant="inline" 
                            featureId={feature.id}
                            initialFeedbackType="early-access"
                            label="Early access"
                            className="flex-grow-0"
                          />
                          <FeedbackButton 
                            variant="inline" 
                            featureId={feature.id}
                            initialFeedbackType="feedback"
                            label="Feedback"
                            className="flex-grow-0"
                          />
                        </div>
                      </div>
                    )}

                    {/* Timeline indicator */}
                    <div className="mt-6 pt-4 flex items-center justify-between" style={{ borderTopColor: '#E5DECF', borderTopWidth: '1px' }}>
                      <div className="flex items-center">
                        <motion.div 
                          className="h-3 w-3 rounded-full mr-2"
                          style={{ backgroundColor: '#E5DECF' }}
                          animate={{ 
                            scale: [1, 1.2, 1], 
                            opacity: [0.7, 1, 0.7] 
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3
                          }}
                        />
                        <span className="text-sm font-medium" style={{ color: '#666666' }}>Coming in future roadmap</span>
                      </div>
                      <span className="text-sm" style={{ color: '#999999' }}>Beyond Q1 2026</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          // Main sections with regular feature cards
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            {features.map((feature, index) => {
              return (
                <motion.div 
                  key={index} 
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.5 } }
                  }}
                  className="mb-32 last:mb-0"
                >
                  <FeatureCard 
                    title={feature.title}
                    description={feature.description}
                    tagline={feature.tagline}
                    isNew={false}
                    isImproved={false}
                    bgColor={bgColor}
                    imageUrl={getFeatureImage(feature.id)}
                    videoUrl={feature.id || ""}
                    howToUse={feature.howToUse}
                    benefits={feature.benefits}
                    helpLink={feature.helpLink}
                    associatedLogos={feature.associatedLogos}
                    index={index}
                    id={feature.id}
                    sectionId={id}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
});

export default FeatureSection;
