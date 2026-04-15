#!/usr/bin/env node

/**
 * GelatoConnect Roadmap Test Runner
 * 
 * This script will run the end-to-end tests for the GelatoConnect roadmap
 * ensuring that all user flows work correctly.
 */

const { execSync } = require('child_process');
const path = require('path');

console.log('\n🧪 GelatoConnect Roadmap Test Runner 🧪\n');

try {
  // Make sure the app is running
  console.log('Checking if application is running...');
  try {
    // Simple check to see if port 5000 is open
    execSync('curl --silent --max-time 2 http://localhost:5000 > /dev/null');
    console.log('✅ Application is running on port 5000');
  } catch (error) {
    console.warn('⚠️ Application does not appear to be running on port 5000');
    console.log('Starting application in test mode...');
    
    // Start the application in the background
    const appProcess = require('child_process').spawn('npm', ['run', 'dev'], {
      stdio: 'inherit',
      detached: true
    });
    
    // Give the app time to start
    console.log('Waiting for application to start...');
    execSync('sleep 5');
  }
  
  // Run the tests
  console.log('\nRunning user flow tests...');
  const testPath = path.join(__dirname, 'tests', 'user-flows.test.js');
  execSync(`node ${testPath}`, { stdio: 'inherit' });
  
  console.log('\n✅ All tests completed');
} catch (error) {
  console.error('\n❌ Test execution failed:', error.message);
  process.exit(1);
}