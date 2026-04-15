/**
 * GelatoConnect Feedback Export Script
 * 
 * This script exports all user feedback, early access requests and upvotes
 * to a CSV file for tracking and analysis.
 * 
 * Usage: node export_feedback.js
 */

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse');
const { stringify } = require('csv-stringify/sync');

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const CSV_PATH = path.join(DATA_DIR, 'feedback_tracking.csv');
const FEEDBACK_DB_PATH = path.join(__dirname, '..', 'feedback-data.json');

// Create data directory if it doesn't exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load existing CSV if it exists
async function loadExistingCsv() {
  if (!fs.existsSync(CSV_PATH)) {
    return [];
  }

  return new Promise((resolve, reject) => {
    const records = [];
    fs.createReadStream(CSV_PATH)
      .pipe(parse({
        columns: true,
        skip_empty_lines: true
      }))
      .on('data', (record) => {
        records.push(record);
      })
      .on('end', () => {
        resolve(records);
      })
      .on('error', (err) => {
        reject(err);
      });
  });
}

// Load feedback data from JSON
function loadFeedbackData() {
  try {
    if (fs.existsSync(FEEDBACK_DB_PATH)) {
      const data = fs.readFileSync(FEEDBACK_DB_PATH, 'utf8');
      return JSON.parse(data);
    }
    return { upvotes: {}, feedback: [], earlyAccess: [] };
  } catch (error) {
    console.error('Error loading feedback data:', error);
    return { upvotes: {}, feedback: [], earlyAccess: [] };
  }
}

// Get feature details by ID
function getFeatureDetails(featureId) {
  // Define feature mapping (could be loaded from a database)
  const featureMap = {
    'customer-connectors': { name: 'Flexible Order Intake', category: 'Growth' },
    'gelato-hq': { name: 'More Pre-Integrated Brands', category: 'Growth' },
    'apparel-dtg': { name: 'Apparel DTG Integration', category: 'Growth' },
    'apparel-dtf': { name: 'Enhanced DTF Workflow', category: 'Growth' },
    'apparel-jit': { name: 'Just-in-Time inventory management', category: 'Growth' },
    'workflow-builder': { name: 'Best-In-Class Workflow Builder', category: 'Efficiency' },
    'next-gen-imposition': { name: 'Next-Gen Imposition Engine', category: 'Efficiency' },
    'ai-estimator': { name: 'Powerful AI-Estimator', category: 'Efficiency' },
    'cost-optimization': { name: 'Intelligent Shipping Cost Optimizer', category: 'Efficiency' },
    'aggregated-packaging': { name: 'Package aggregator', category: 'Efficiency' },
    'real-time-splitting': { name: 'Real-Time Splitting and Partial Shipments', category: 'Efficiency' },
    'packaging-checks': { name: 'Fully Configurable Packaging Checks', category: 'Control' },
    'cost-management': { name: 'Shipping Cost Management Tools', category: 'Control' },
    'carrier-setup': { name: 'Set-up Your Own Carrier Accounts', category: 'Control' },
    'machine-integrations': { name: 'Automated Paper Stock Consumption', category: 'Control' },
    'accounting-integrations': { name: 'Accounting Software Integrations', category: 'Control' },
    'gcp-suppliers': { name: 'Integration with top Apparel Suppliers', category: 'Control' },
    'ai-mis': { name: 'AI-Powered MIS System', category: 'Beyond Q2' },
    'direct-mail-packaging': { name: 'Direct Mail, Packaging and Labels', category: 'Beyond Q2' },
    'co2-tracking': { name: 'End-to-End CO2 Tracking', category: 'Beyond Q2' },
    'machine-connectivity': { name: 'Machine Connectivity and Insights', category: 'Beyond Q2' }
  };

  return featureMap[featureId] || { name: 'Unknown Feature', category: 'Other' };
}

// Generate CSV from app data
async function generateCsv() {
  try {
    // Load existing data to avoid duplicates
    const existingRecords = await loadExistingCsv();
    
    // Create a lookup for existing records
    const existingLookup = new Set();
    existingRecords.forEach(record => {
      const key = `${record.timestamp}-${record.interaction_type}-${record.email}-${record.feature_id || ''}`;
      existingLookup.add(key);
    });

    // Load app data
    const appData = loadFeedbackData();
    
    // Prepare new records
    const newRecords = [];
    
    // Process upvotes
    Object.entries(appData.upvotes || {}).forEach(([featureId, votes]) => {
      if (typeof votes === 'object') {
        // Some implementations store upvotes as objects with email keys
        Object.entries(votes).forEach(([email, timestamp]) => {
          const feature = getFeatureDetails(featureId);
          const record = {
            timestamp: new Date(timestamp).toISOString(),
            interaction_type: 'upvote',
            feature_id: featureId,
            feature_name: feature.name,
            category: feature.category,
            name: email.split('@')[0], // Use email username as name if no name is provided
            email,
            details: '',
            upvote_count: 1
          };
          
          const key = `${record.timestamp}-${record.interaction_type}-${record.email}-${record.feature_id}`;
          if (!existingLookup.has(key)) {
            newRecords.push(record);
            existingLookup.add(key);
          }
        });
      } else if (typeof votes === 'number') {
        // Handle if it's just a count without detail
        const feature = getFeatureDetails(featureId);
        const record = {
          timestamp: new Date().toISOString(),
          interaction_type: 'upvote_count',
          feature_id: featureId,
          feature_name: feature.name,
          category: feature.category,
          name: 'System',
          email: 'system@gelatoconnect.com',
          details: `Total upvotes: ${votes}`,
          upvote_count: votes
        };
        
        // We don't add this to the lookup to avoid duplicates as it's a special record
        newRecords.push(record);
      }
    });
    
    // Process feedback items
    (appData.feedback || []).forEach(item => {
      let featureId = '';
      let featureName = item.title || 'Community Suggestion';
      let category = 'Other';
      
      // Try to match to a feature if it seems to be related
      if (item.isRoadmapFeature && item.featureId) {
        featureId = item.featureId;
        const feature = getFeatureDetails(featureId);
        featureName = feature.name;
        category = feature.category;
      }
      
      const record = {
        timestamp: item.timestamp || new Date().toISOString(),
        interaction_type: 'feedback',
        feature_id: featureId,
        feature_name: featureName,
        category: category,
        name: item.name || 'Anonymous',
        email: item.email || 'anonymous@example.com',
        details: item.details || '',
        upvote_count: item.votes || 0
      };
      
      const key = `${record.timestamp}-${record.interaction_type}-${record.email}-${record.feature_id}`;
      if (!existingLookup.has(key)) {
        newRecords.push(record);
        existingLookup.add(key);
      }
    });
    
    // Process early access requests
    (appData.earlyAccess || []).forEach(item => {
      const feature = getFeatureDetails(item.featureId);
      
      const record = {
        timestamp: item.timestamp || new Date().toISOString(),
        interaction_type: 'early_access',
        feature_id: item.featureId,
        feature_name: feature.name,
        category: feature.category,
        name: item.name || 'Anonymous',
        email: item.email || 'anonymous@example.com',
        details: item.message || '',
        upvote_count: 0
      };
      
      const key = `${record.timestamp}-${record.interaction_type}-${record.email}-${record.feature_id}`;
      if (!existingLookup.has(key)) {
        newRecords.push(record);
        existingLookup.add(key);
      }
    });
    
    // Combine existing and new records
    const allRecords = [...existingRecords, ...newRecords];
    
    // Sort by timestamp (newest first)
    allRecords.sort((a, b) => {
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
    
    // Write to CSV
    const header = [
      'timestamp',
      'interaction_type',
      'feature_id',
      'feature_name',
      'category',
      'name',
      'email',
      'details',
      'upvote_count'
    ];
    
    const csvContent = stringify(allRecords, { 
      header: true,
      columns: header
    });
    
    fs.writeFileSync(CSV_PATH, csvContent);
    
    console.log(`CSV file updated successfully: ${CSV_PATH}`);
    console.log(`Total records: ${allRecords.length} (${newRecords.length} new)`);
    
  } catch (error) {
    console.error('Error generating CSV:', error);
  }
}

// Run the main function
generateCsv();