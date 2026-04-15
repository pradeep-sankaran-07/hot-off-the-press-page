/**
 * GelatoConnect Feedback Management Script
 * 
 * This script allows you to view, delete, or modify feedback data.
 * Changes made here will be reflected in both the CSV and the application.
 * 
 * Usage: node admin/manage_feedback.js [command] [options]
 * Commands:
 *   list            - List all feedback items
 *   delete [id]     - Delete a specific feedback item by ID
 *   deleteall       - Delete all feedback items (requires confirmation)
 *   export          - Export all data to CSV (same as export_feedback.js)
 * 
 * Examples:
 *   node admin/manage_feedback.js list
 *   node admin/manage_feedback.js delete 1679581234567
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const JSON_FILE = path.join(DATA_DIR, 'feedback-data.json');
const CSV_PATH = path.join(DATA_DIR, 'feedback_tracking.csv');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize JSON data if it doesn't exist
if (!fs.existsSync(JSON_FILE)) {
  fs.writeFileSync(JSON_FILE, JSON.stringify({
    feedback: [],
    upvotes: {},
    earlyAccess: []
  }, null, 2));
}

// Read feedback data from JSON
function loadFeedbackData() {
  try {
    const data = fs.readFileSync(JSON_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading feedback data:', error);
    return { 
      feedback: [], 
      upvotes: {},
      earlyAccess: []
    };
  }
}

// Save feedback data to JSON
function saveFeedbackData(data) {
  try {
    fs.writeFileSync(JSON_FILE, JSON.stringify(data, null, 2));
    console.log('Feedback data saved successfully.');
    return true;
  } catch (error) {
    console.error('Error saving feedback data:', error);
    return false;
  }
}

// Load CSV data
function loadCsvData() {
  if (!fs.existsSync(CSV_PATH)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(CSV_PATH, 'utf8');
    return parse(fileContent, {
      columns: true,
      skip_empty_lines: true
    });
  } catch (error) {
    console.error('Error parsing CSV:', error);
    return [];
  }
}

// Save CSV data
function saveCsvData(records) {
  try {
    // Ensure we have column headers in the right order
    const headerRow = [
      'timestamp', 'interaction_type', 'feature_id', 'feature_name', 
      'category', 'name', 'email', 'details', 'upvote_count'
    ];
    
    // Create CSV content
    const csvContent = stringify(records, { 
      header: true,
      columns: headerRow
    });
    
    fs.writeFileSync(CSV_PATH, csvContent);
    console.log(`CSV file updated: ${CSV_PATH}`);
    return true;
  } catch (error) {
    console.error('Error saving CSV:', error);
    return false;
  }
}

// Console UI for confirmation
function askForConfirmation(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(question + ' (y/N): ', answer => {
      rl.close();
      resolve(answer.toLowerCase() === 'y');
    });
  });
}

// Get feature details by ID
function getFeatureDetails(featureId) {
  // Define feature mapping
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

  if (featureId in featureMap) {
    return featureMap[featureId];
  }
  
  return { name: 'Unknown Feature', category: 'Other' };
}

// Command: List all feedback
async function listFeedback() {
  const csvData = loadCsvData();
  const jsonData = loadFeedbackData();
  
  console.log('\n===== FEEDBACK DATA SUMMARY =====');
  console.log(`Total CSV Records: ${csvData.length}`);
  console.log(`JSON Feedback Items: ${jsonData.feedback.length}`);
  console.log(`JSON Upvote Features: ${Object.keys(jsonData.upvotes).length}`);
  console.log(`JSON Early Access Requests: ${jsonData.earlyAccess.length}`);
  
  // Display feedback items
  if (jsonData.feedback.length > 0) {
    console.log('\n----- USER SUBMITTED FEEDBACK -----');
    jsonData.feedback.forEach((item, index) => {
      console.log(`${index + 1}. ID: ${item.id}`);
      console.log(`   Title: ${item.title}`);
      console.log(`   By: ${item.name} (${item.email})`);
      console.log(`   Votes: ${item.votes}`);
      console.log(`   Date: ${new Date(item.timestamp).toLocaleString()}`);
      console.log(`   Details: ${item.details.substring(0, 100)}${item.details.length > 100 ? '...' : ''}`);
      console.log('');
    });
  }
  
  // Display upvotes
  if (Object.keys(jsonData.upvotes).length > 0) {
    console.log('\n----- FEATURE UPVOTES -----');
    Object.entries(jsonData.upvotes).forEach(([featureId, count]) => {
      const details = getFeatureDetails(featureId);
      console.log(`Feature: ${details.name} (${featureId})`);
      console.log(`Category: ${details.category}`);
      console.log(`Upvotes: ${count}`);
      console.log('');
    });
  }
  
  // Display early access requests
  if (jsonData.earlyAccess.length > 0) {
    console.log('\n----- EARLY ACCESS REQUESTS -----');
    jsonData.earlyAccess.forEach((item, index) => {
      const details = getFeatureDetails(item.featureId);
      console.log(`${index + 1}. Feature: ${details.name} (${item.featureId})`);
      console.log(`   Requested by: ${item.name} (${item.email})`);
      console.log(`   Date: ${new Date(item.timestamp).toLocaleString()}`);
      console.log('');
    });
  }
}

// Command: Delete a specific feedback item
async function deleteFeedbackItem(itemId) {
  if (!itemId) {
    console.error('Error: Item ID is required');
    return;
  }
  
  // Load data
  const jsonData = loadFeedbackData();
  const csvData = loadCsvData();
  const idToDelete = String(itemId);
  
  // Check if item exists
  const feedbackIndex = jsonData.feedback.findIndex(item => String(item.id) === idToDelete);
  
  if (feedbackIndex === -1) {
    console.log(`No feedback item found with ID: ${idToDelete}`);
    return;
  }
  
  // Get item details for confirmation
  const item = jsonData.feedback[feedbackIndex];
  console.log('\n----- ITEM TO DELETE -----');
  console.log(`ID: ${item.id}`);
  console.log(`Title: ${item.title}`);
  console.log(`By: ${item.name} (${item.email})`);
  console.log(`Details: ${item.details.substring(0, 100)}${item.details.length > 100 ? '...' : ''}`);
  console.log('');
  
  // Confirm deletion
  const confirmed = await askForConfirmation('Are you sure you want to delete this item?');
  if (!confirmed) {
    console.log('Deletion cancelled.');
    return;
  }
  
  // Remove from JSON data
  jsonData.feedback.splice(feedbackIndex, 1);
  const jsonSaved = saveFeedbackData(jsonData);
  
  // Remove from CSV data
  const updatedCsvData = csvData.filter(row => {
    // For community feedback, match on the ID
    if (row.interaction_type === 'feedback' && row.feature_id === idToDelete) {
      return false;
    }
    return true;
  });
  
  const csvSaved = saveCsvData(updatedCsvData);
  
  if (jsonSaved && csvSaved) {
    console.log(`Successfully deleted feedback item with ID: ${idToDelete}`);
    console.log('Changes have been saved to both JSON and CSV storage.');
  } else {
    console.error('Error occurred during deletion process. Data may be partially updated.');
  }
}

// Command: Delete all feedback
async function deleteAllFeedback() {
  // Load data
  const jsonData = loadFeedbackData();
  
  // Show current data count
  console.log('\n===== CURRENT FEEDBACK DATA =====');
  console.log(`Feedback Items: ${jsonData.feedback.length}`);
  console.log(`Upvote Features: ${Object.keys(jsonData.upvotes).length}`);
  console.log(`Early Access Requests: ${jsonData.earlyAccess.length}`);
  console.log('');
  
  // First confirmation
  const confirmed1 = await askForConfirmation('Are you sure you want to delete ALL feedback data?');
  if (!confirmed1) {
    console.log('Operation cancelled.');
    return;
  }
  
  // Second confirmation for safety
  const confirmed2 = await askForConfirmation('THIS WILL DELETE ALL USER FEEDBACK AND CANNOT BE UNDONE. Proceed?');
  if (!confirmed2) {
    console.log('Operation cancelled.');
    return;
  }
  
  // Reset data
  const resetData = {
    feedback: [],
    upvotes: {},
    earlyAccess: []
  };
  
  // Save reset data
  const jsonSaved = saveFeedbackData(resetData);
  
  // Create empty CSV with headers
  const csvSaved = saveCsvData([]);
  
  if (jsonSaved && csvSaved) {
    console.log('Successfully deleted all feedback data.');
    console.log('Both JSON and CSV storage have been reset.');
  } else {
    console.error('Error occurred during deletion process. Data may be partially deleted.');
  }
}

// Command: Export data to CSV (same as export_feedback.js)
async function exportToCsv() {
  // We'll use the same logic as in export_feedback.js
  const jsonData = loadFeedbackData();
  const existingCsv = loadCsvData();
  
  const allRecords = [];
  
  // Process feedback submissions
  jsonData.feedback.forEach(item => {
    allRecords.push({
      timestamp: item.timestamp,
      interaction_type: 'feedback',
      feature_id: item.id.toString(),
      feature_name: item.title,
      category: 'Community', // All user feedback falls under 'Community' category
      name: item.name,
      email: item.email,
      details: item.details,
      upvote_count: item.votes.toString()
    });
  });
  
  // Process upvotes
  Object.entries(jsonData.upvotes).forEach(([featureId, count]) => {
    const feature = getFeatureDetails(featureId);
    allRecords.push({
      timestamp: new Date().toISOString(), // We don't store timestamps for upvotes, so use current time
      interaction_type: 'upvote',
      feature_id: featureId,
      feature_name: feature.name,
      category: feature.category,
      name: 'System', // Aggregated upvotes don't have individual user names
      email: 'system@gelatoconnect.com',
      details: `Total upvotes: ${count}`,
      upvote_count: count.toString()
    });
  });
  
  // Process early access requests
  jsonData.earlyAccess.forEach(item => {
    const feature = getFeatureDetails(item.featureId);
    allRecords.push({
      timestamp: item.timestamp,
      interaction_type: 'early_access',
      feature_id: item.featureId,
      feature_name: feature.name,
      category: feature.category,
      name: item.name,
      email: item.email,
      details: 'Requested early access',
      upvote_count: '0'
    });
  });
  
  // Merge with existing CSV data to avoid duplicates
  const combinedRecords = [...existingCsv];
  
  // Add new records that don't exist in CSV yet
  allRecords.forEach(newRecord => {
    // For simplicity, we'll just add all records
    // In a real implementation, you'd check for duplicates based on a unique key
    combinedRecords.push(newRecord);
  });
  
  // Sort by timestamp (newest first)
  combinedRecords.sort((a, b) => {
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
  
  // Save CSV
  saveCsvData(combinedRecords);
  console.log(`CSV export complete. Total records: ${combinedRecords.length}`);
}

// Main function to run different commands
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  if (!command) {
    console.log('Usage: node admin/manage_feedback.js [command] [options]');
    console.log('Commands: list, delete [id], deleteall, export');
    return;
  }
  
  switch (command) {
    case 'list':
      await listFeedback();
      break;
    case 'delete':
      await deleteFeedbackItem(args[1]);
      break;
    case 'deleteall':
      await deleteAllFeedback();
      break;
    case 'export':
      await exportToCsv();
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.log('Available commands: list, delete [id], deleteall, export');
      break;
  }
}

// Run the script
main().catch(error => {
  console.error('Error:', error);
  process.exit(1);
});