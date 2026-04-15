import Papa from 'papaparse';

interface FeatureData {
  Title: string;
  Description: string;
  Benefits: string;
}

// Cache for feature data
let featureDataCache: Map<string, FeatureData> | null = null;

/**
 * Map of known feature IDs to their readable names
 * These match the IDs used in the FeedbackModal component and default roadmap features
 */
const knownFeatures: Record<string, string> = {
  'customer-connectors': 'Flexible Order Intake',
  'gelato-hq': 'More Pre-Integrated Brands',
  'apparel-dtg': 'Apparel DTG Integration',
  'apparel-dtf': 'Apparel DTF Workflow',
  'apparel-jit': 'Just-in-Time inventory management',
  'workflow-builder': 'Best-In-Class Workflow Builder',
  'next-gen-imposition': 'Next-Gen Imposition Engine',
  'ai-estimator': 'Powerful AI-Estimator',
  'cost-optimization': 'Intelligent Shipping Cost Optimizer',
  'aggregated-packaging': 'Package aggregator',
  'real-time-splitting': 'Real-Time Splitting and Partial Shipments',
  'packaging-checks': 'Fully Configurable Packaging Checks',
  'cost-management': 'Shipping Cost Management Tools',
  'carrier-setup': 'Set-up Your Own Carrier Accounts',
  'machine-integrations': 'Automated Paper Stock Consumption',
  'accounting-integrations': 'Accounting Software Integrations',
  'gcp-suppliers': 'Integration with top Apparel Suppliers',
  'ai-mis': 'AI-Powered MIS',
  'direct-mail-packaging': 'Direct Mail, Packaging and Labels',
  'co2-tracking': 'End-to-End CO2 Tracking',
  'machine-connectivity': 'Machine Connectivity and Insights',
  'storefront-integrations': 'Storefront Integrations',
  'ai-product-builder': 'AI Product Builder',
  'pick-and-pack': 'Pick and Pack',
  'production-status-tracker': 'Production Status Tracker',
  'order-routing': 'Order Routing',
  'order-analytics': 'Order Analytics',
  'other': 'General Feedback'
};

/**
 * Convert feature ID to a readable feature name
 * @param featureId The feature ID from the database
 * @returns The human-readable feature name or the original ID if not found
 */
export async function getFeatureName(featureId: string): Promise<string> {
  if (!featureId) return 'Unknown';
  
  // First check our static map of known features
  if (knownFeatures[featureId]) {
    return knownFeatures[featureId];
  }
  
  // Try to get the feature name from ID format
  // The feature ID is usually in the format:
  // - feature_{name} for roadmap features
  // - feedback-{id} for feedback items
  
  if (featureId.startsWith('feedback-')) {
    // Get the feedback ID from the feedback-XX format
    const feedbackId = featureId.split('-')[1];
    
    try {
      // Fetch the actual feedback item to get its title
      const response = await fetch(`/api/feedback/items/${feedbackId}`);
      
      if (response.ok) {
        const feedbackItem = await response.json();
        // If we successfully got the feedback item, return its title
        if (feedbackItem && feedbackItem.title) {
          return feedbackItem.title;
        }
      }
    } catch (error) {
      console.error('Error fetching feedback item title:', error);
    }
    
    // Fallback to the generic name if we couldn't get the actual title
    return `Community Suggestion #${feedbackId}`;
  }
  
  // Load feature data if not loaded yet
  if (!featureDataCache) {
    try {
      const featuresResponse = await fetch('/feature_data.csv');
      const csvText = await featuresResponse.text();
      
      const parsedData = Papa.parse<FeatureData>(csvText, { 
        header: true,
        skipEmptyLines: true
      });
      
      if (parsedData.errors.length > 0) {
        console.error('CSV parsing errors:', parsedData.errors);
      }
      
      // Create a map of feature IDs to feature names
      featureDataCache = new Map();
      
      parsedData.data.forEach((feature, index) => {
        if (feature.Title) {
          // Convert title to ID format by replacing spaces with hyphens and lowercase
          const generatedId = `feature_${feature.Title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          // Also map by index in case IDs are numeric
          const indexId = `feature_${index + 1}`;
          
          featureDataCache?.set(generatedId, feature);
          featureDataCache?.set(indexId, feature);
        }
      });
    } catch (error) {
      console.error('Error loading feature data:', error);
      return featureId; // Return original ID on error
    }
  }
  
  // Check feature ID in various formats
  const originalFeature = featureDataCache.get(featureId);
  if (originalFeature) {
    return originalFeature.Title;
  }
  
  // Try without 'feature_' prefix
  if (featureId.startsWith('feature_')) {
    const unprefixedId = featureId.substring(8); // Remove 'feature_'
    const matchedFeature = Array.from(featureDataCache.entries())
      .find(([key, _]) => key.includes(unprefixedId));
    
    if (matchedFeature) {
      return matchedFeature[1].Title;
    }
  }
  
  // Fallback: For other format features, just remove underscores and capitalize
  return featureId
    .replace('feature_', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}