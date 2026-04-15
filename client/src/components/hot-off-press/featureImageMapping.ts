// Map feature IDs to their corresponding image paths
// Images are from the attached_assets folder

// Import Q4 2025 & Q1 2026 feature images
import advancedApparelImage from "@assets/Advanced Apparel Product Engine2_1764573289242.png";
import contentModerationImage from "@assets/Content Moderation_1764526011232.png";
import machineIntegrationImage from "@assets/Machine Integration & JDF:JMF Direct Press Connectivity_1764524254232.png";
import preFlightTemplatingImage from "@assets/Pre-Flight Templating_1764524254232.png";
import storeLinkImage from "@assets/Fully white-label POD platform Store Link_1764524254233.png";
import b2bWebToPrintImage from "@assets/B2B web-to-print support & FTP order ingestion_1764524254233.png";
import aiEstimatorUpgradeImage from "@assets/AI-Estimator Upgrade_1764524254233.png";
import machineConnectivityImage from "@assets/Machine Connectivity and Insights _1764524254233.png";
import co2TrackingImage from "@assets/End-to-End CO2 Tracking _1764524254233.png";
import directMailPackagingImage from "@assets/Direct Mail Packaging and Labels_1764524254233.png";
import aiPoweredMisImage from "@assets/unnamed_(11)_1765487549132.png";
import moreGlobalBrandsImage from "@assets/More Pre-Integrated Global Brands_1764524254234.png";
import enhancedTroubleshootingImage from "@assets/Enhanced Troubleshooting_1764524254234.png";
import productionPathPrioritizationImage from "@assets/Production Path Prioritization_1764524254234.png";
import workflowAssistantImage from "@assets/Workflow Assistant_1764524254234.png";
import aiPoweredUserExperienceImage from "@assets/AI Powered User Experience_1764524254234.png";
import pricingInvoicingSkuImage from "@assets/Pricing and Invoicing for SKU-Based Work_1764524254234.png";

// Import new images for previously placeholder features
import rateShoppingImage from "@assets/Screenshot_2025-12-01_at_09.33.18_1765486101062.png";
import extendedEmbroideryImage from "@assets/Extended Embroidery Support2_1764573289242.png";
import autoConsumptionImage from "@assets/Auto-consumption paper stock_1764524701400.png";
import aiAnomalyDetectionImage from "@assets/AI-powered anomaly detection to flag unexpected carrier surcharges_1764524701400.png";
import directRipSubmissionImage from "@assets/Screenshot_2025-07-09_1765485889125.png";

// Export the mapping of feature IDs to image paths
export const featureImageMap: Record<string, string> = {
  // Growth section - Q4 2025 & Q1 2026
  "more-pre-integrated-global-brands": moreGlobalBrandsImage,
  "rate-shopping-cost-intelligence": rateShoppingImage,
  "b2b-web-to-print-ftp": b2bWebToPrintImage,
  "store-link-pod-platform": storeLinkImage,
  "extended-embroidery-support": extendedEmbroideryImage,
  
  // Efficiency section - Q4 2025 & Q1 2026
  "advanced-apparel-product-engine": advancedApparelImage,
  "ai-powered-mis": aiPoweredMisImage,
  "ai-powered-user-experience": aiPoweredUserExperienceImage,
  "ai-workflow-assistant": workflowAssistantImage,
  "machine-integration-jdf-jmf": machineIntegrationImage,
  "production-path-prioritization": productionPathPrioritizationImage,
  "pre-flight-templating": preFlightTemplatingImage,
  "ai-estimator-upgrade": aiEstimatorUpgradeImage,
  
  // Control section - Q4 2025 & Q1 2026
  "enhanced-troubleshooting": enhancedTroubleshootingImage,
  "pricing-invoicing-sku": pricingInvoicingSkuImage,
  "auto-consumption-paper-stock": autoConsumptionImage,
  "ai-anomaly-detection-surcharges": aiAnomalyDetectionImage,
  "direct-rip-submission-cloud-to-print": directRipSubmissionImage,
  
  // Beyond Q1 section
  "direct-mail-packaging": directMailPackagingImage,
  "co2-tracking": co2TrackingImage,
  "machine-connectivity": machineConnectivityImage,
  "content-moderation": contentModerationImage,
};
