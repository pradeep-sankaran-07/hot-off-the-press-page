/**
 * GelatoConnect Feedback Analysis Script
 * 
 * This script analyzes the feedback data and generates insights.
 * 
 * Usage: node analyze_feedback.js
 */

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const CSV_PATH = path.join(DATA_DIR, 'feedback_tracking.csv');
const ANALYSIS_PATH = path.join(DATA_DIR, 'feedback_analysis.json');

// Load CSV data
function loadCsvData() {
  if (!fs.existsSync(CSV_PATH)) {
    console.error(`CSV file not found: ${CSV_PATH}`);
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

// Analyze the feedback data
function analyzeFeedback() {
  const records = loadCsvData();
  if (records.length === 0) {
    console.error('No data to analyze');
    return;
  }

  console.log(`Analyzing ${records.length} feedback records...`);

  // Initialize analysis object
  const analysis = {
    lastUpdated: new Date().toISOString(),
    recordCount: records.length,
    interactionTypes: {},
    categories: {},
    features: {},
    topUpvotedFeatures: [],
    topRequestedEarlyAccess: [],
    mostActiveDays: {},
    emailDomains: {},
    summaryByWeek: []
  };

  // Count by interaction type
  records.forEach(record => {
    // Count interaction types
    const type = record.interaction_type;
    analysis.interactionTypes[type] = (analysis.interactionTypes[type] || 0) + 1;

    // Count by category
    const category = record.category;
    if (!analysis.categories[category]) {
      analysis.categories[category] = {
        total: 0,
        upvotes: 0,
        feedback: 0,
        earlyAccess: 0
      };
    }
    analysis.categories[category].total += 1;
    analysis.categories[category][type] = (analysis.categories[category][type] || 0) + 1;

    // Analyze by feature
    const featureId = record.feature_id;
    if (featureId && featureId.trim() !== '') {
      if (!analysis.features[featureId]) {
        analysis.features[featureId] = {
          name: record.feature_name,
          category: record.category,
          upvotes: 0,
          feedback: 0,
          earlyAccess: 0,
          totalInteractions: 0,
          details: []
        };
      }
      analysis.features[featureId].totalInteractions += 1;
      analysis.features[featureId][type] = (analysis.features[featureId][type] || 0) + 1;

      if (record.details && record.details.trim() !== '') {
        analysis.features[featureId].details.push({
          type: record.interaction_type,
          name: record.name,
          email: record.email,
          timestamp: record.timestamp,
          details: record.details
        });
      }
    }

    // Track by date
    const date = record.timestamp.split('T')[0];
    analysis.mostActiveDays[date] = (analysis.mostActiveDays[date] || 0) + 1;

    // Track by email domain
    if (record.email && record.email.includes('@')) {
      const domain = record.email.split('@')[1].toLowerCase();
      analysis.emailDomains[domain] = (analysis.emailDomains[domain] || 0) + 1;
    }
  });

  // Calculate top upvoted features
  analysis.topUpvotedFeatures = Object.entries(analysis.features)
    .map(([id, data]) => ({
      id,
      name: data.name,
      category: data.category,
      upvotes: data.upvotes || 0
    }))
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, 10);

  // Calculate top early access requests
  analysis.topRequestedEarlyAccess = Object.entries(analysis.features)
    .map(([id, data]) => ({
      id,
      name: data.name,
      category: data.category,
      earlyAccess: data.earlyAccess || 0
    }))
    .sort((a, b) => b.earlyAccess - a.earlyAccess)
    .slice(0, 10);

  // Sort active days
  analysis.mostActiveDays = Object.entries(analysis.mostActiveDays)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Sort email domains
  analysis.emailDomains = Object.entries(analysis.emailDomains)
    .map(([domain, count]) => ({ domain, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Write analysis to JSON
  fs.writeFileSync(ANALYSIS_PATH, JSON.stringify(analysis, null, 2));
  console.log(`Analysis completed and saved to: ${ANALYSIS_PATH}`);

  // Print summary
  console.log('\nFeedback Analysis Summary:');
  console.log('=========================');
  console.log(`Total Records: ${analysis.recordCount}`);
  console.log('\nBy Interaction Type:');
  Object.entries(analysis.interactionTypes).forEach(([type, count]) => {
    console.log(`  ${type}: ${count}`);
  });

  console.log('\nTop 5 Most Upvoted Features:');
  analysis.topUpvotedFeatures.slice(0, 5).forEach((feature, index) => {
    console.log(`  ${index + 1}. ${feature.name} (${feature.category}): ${feature.upvotes} upvotes`);
  });

  console.log('\nTop 5 Most Requested for Early Access:');
  analysis.topRequestedEarlyAccess.slice(0, 5).forEach((feature, index) => {
    console.log(`  ${index + 1}. ${feature.name} (${feature.category}): ${feature.earlyAccess} requests`);
  });

  console.log('\nTop 5 Most Active Days:');
  analysis.mostActiveDays.slice(0, 5).forEach((day, index) => {
    console.log(`  ${index + 1}. ${day.date}: ${day.count} interactions`);
  });

  console.log('\nAnalysis saved to:', ANALYSIS_PATH);
}

// Run the analysis
analyzeFeedback();