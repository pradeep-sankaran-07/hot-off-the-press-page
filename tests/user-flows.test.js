/**
 * GelatoConnect Roadmap - End-to-End User Flow Tests
 * 
 * This script tests critical user flows across the Roadmap, Feedback Board, and Admin pages
 * to ensure a consistent and reliable user experience.
 */

const { chromium } = require('playwright');
const assert = require('assert');

// Test configuration
const config = {
  baseUrl: 'http://localhost:5000',
  admin: {
    password: 'gelato2025' // Admin password for testing
  },
  testUser: {
    name: 'Test User',
    email: 'test_user_' + Date.now() + '@example.com', // Unique email to avoid conflicts
    company: 'Test Company'
  },
  featureIdToTest: 'machine-connectivity', // A feature ID that exists in the system
  waitForAnimation: 300 // ms to wait for animations
};

// Main test runner
(async () => {
  // Set up browser
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    console.log('🧪 Starting GelatoConnect Roadmap user flow tests...');
    
    // --- Test 1: Cross-Page Upvote Consistency ---
    await testCrossPageUpvoteConsistency(page);
    
    // --- Test 2: New User Action Gating ---
    await testNewUserActionGating(page);
    
    // --- Test 3: Feedback Board Upvote Restriction ---
    await testFeedbackBoardUpvoteRestriction(page);
    
    // --- Test 4: Real-Time Admin Capture ---
    await testRealTimeAdminCapture(page);
    
    // --- Test 5: Admin Page Deletion Reflects on UI ---
    await testAdminDeletionReflectsOnUI(page);
    
    console.log('✅ All tests completed successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await browser.close();
  }
})();

// --- Test implementations ---

// Test 1: Cross-Page Upvote Consistency
async function testCrossPageUpvoteConsistency(page) {
  console.log('\n🔄 Testing Cross-Page Upvote Consistency...');
  
  // Step 1: Go to roadmap page and get current upvote count
  await page.goto(`${config.baseUrl}/`);
  console.log('  ➡️ Navigated to Roadmap page');
  
  // Find the upvote button for our test feature and get its count
  const upvoteButtonRoadmap = await page.locator(`[data-feature-id="${config.featureIdToTest}"] .upvote-button`);
  const initialCountRoadmap = await getUpvoteCount(upvoteButtonRoadmap);
  console.log(`  📊 Initial upvote count on Roadmap: ${initialCountRoadmap}`);
  
  // Step 2: Navigate to feedback board
  await page.goto(`${config.baseUrl}/feedback`);
  console.log('  ➡️ Navigated to Feedback Board page');
  
  // Find the same feature and check its upvote count
  const upvoteButtonFeedback = await page.locator(`[data-feature-id="${config.featureIdToTest}"] .upvote-button`);
  const initialCountFeedback = await getUpvoteCount(upvoteButtonFeedback);
  console.log(`  📊 Initial upvote count on Feedback Board: ${initialCountFeedback}`);
  
  // Verify counts match
  assert.strictEqual(initialCountRoadmap, initialCountFeedback, 'Upvote counts should match across pages');
  console.log('  ✅ Initial upvote counts match across pages');
  
  // Step 3: Upvote on the feedback board
  await upvoteButtonFeedback.click();
  console.log('  👆 Clicked upvote button on Feedback Board');
  
  // Fill in the modal form if it appears
  const modal = await page.locator('.feedback-modal');
  if (await modal.isVisible()) {
    await page.fill('input#name', config.testUser.name);
    await page.fill('input#email', config.testUser.email);
    await page.fill('input#company', config.testUser.company);
    await page.click('button[type="submit"]');
    console.log('  📝 Filled and submitted upvote form');
    await page.waitForTimeout(config.waitForAnimation); // Wait for modal to close
  }
  
  // Get new count on feedback board
  const newCountFeedback = await getUpvoteCount(upvoteButtonFeedback);
  console.log(`  📊 New upvote count on Feedback Board: ${newCountFeedback}`);
  
  // Step 4: Go back to roadmap page and check count
  await page.goto(`${config.baseUrl}/`);
  console.log('  ➡️ Navigated back to Roadmap page');
  
  // Wait for potential auto-refresh to happen
  await page.waitForTimeout(5500); // A bit longer than the 5-second refresh
  
  // Get new count on roadmap
  const newCountRoadmap = await getUpvoteCount(await page.locator(`[data-feature-id="${config.featureIdToTest}"] .upvote-button`));
  console.log(`  📊 New upvote count on Roadmap: ${newCountRoadmap}`);
  
  // Verify counts still match and have increased by 1
  assert.strictEqual(newCountFeedback, initialCountFeedback + 1, 'Upvote count should increase by 1 on Feedback Board');
  assert.strictEqual(newCountRoadmap, newCountFeedback, 'Upvote counts should still match across pages after upvoting');
  
  console.log('✅ Cross-Page Upvote Consistency test passed');
}

// Test 2: New User Action Gating
async function testNewUserActionGating(page) {
  console.log('\n🔒 Testing New User Action Gating...');
  
  // Use a different test user to avoid upvote conflicts
  const uniqueUser = {
    name: 'New User',
    email: 'new_user_' + Date.now() + '@example.com',
    company: 'New Company'
  };
  
  // Test upvoting
  console.log('  🔍 Testing upvote gating...');
  await page.goto(`${config.baseUrl}/`);
  
  // Find a different feature to upvote to avoid conflicts
  const upvoteButton = await page.locator(`[data-feature-id="workflow-builder"] .upvote-button`);
  await upvoteButton.click();
  
  // Modal should appear, verify it's visible
  const modal = await page.locator('.feedback-modal');
  assert.strictEqual(await modal.isVisible(), true, 'Modal should appear when anonymous user tries to upvote');
  console.log('  ✅ Modal appears when upvoting as anonymous user');
  
  // Fill in the form and submit
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.click('button[type="submit"]');
  console.log('  📝 Filled and submitted upvote form');
  
  // Wait for modal to close
  await page.waitForTimeout(config.waitForAnimation);
  assert.strictEqual(await modal.isVisible(), false, 'Modal should close after submission');
  console.log('  ✅ Modal closes after providing user info');
  
  // Test feedback submission
  console.log('  🔍 Testing feedback submission gating...');
  
  // Find a feedback button and click it
  const feedbackButton = await page.locator('text=Feedback');
  await feedbackButton.click();
  
  // Verify modal opens
  assert.strictEqual(await modal.isVisible(), true, 'Modal should appear for feedback');
  console.log('  ✅ Modal appears for feedback submission');
  
  // Fill in the form (this time with feedback)
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.fill('textarea#feedback', 'This is a test feedback for gating test');
  await page.click('button[type="submit"]');
  console.log('  📝 Filled and submitted feedback form');
  
  // Wait for modal to close
  await page.waitForTimeout(config.waitForAnimation);
  assert.strictEqual(await modal.isVisible(), false, 'Modal should close after submission');
  console.log('  ✅ Feedback submission successful after providing info');
  
  // Test early access
  console.log('  🔍 Testing early access gating...');
  
  // Find an early access button and click it
  const earlyAccessButton = await page.locator('text=Early access');
  await earlyAccessButton.click();
  
  // Switch to early access tab if needed
  const earlyAccessTab = await page.locator('button:has-text("Request Early Access")');
  await earlyAccessTab.click();
  
  // Verify modal is still visible with early access option
  assert.strictEqual(await modal.isVisible(), true, 'Modal should appear for early access');
  console.log('  ✅ Modal appears for early access request');
  
  // Fill in the form and submit
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.click('button[type="submit"]');
  console.log('  📝 Filled and submitted early access form');
  
  // Wait for modal to close
  await page.waitForTimeout(config.waitForAnimation);
  assert.strictEqual(await modal.isVisible(), false, 'Modal should close after early access submission');
  console.log('  ✅ Early access request successful after providing info');
  
  console.log('✅ New User Action Gating test passed');
}

// Test 3: Feedback Board Upvote Restriction
async function testFeedbackBoardUpvoteRestriction(page) {
  console.log('\n🛑 Testing Feedback Board Upvote Restriction...');
  
  // Generate unique user for this test
  const uniqueUser = {
    name: 'Feedback User',
    email: 'feedback_user_' + Date.now() + '@example.com',
    company: 'Feedback Company'
  };
  
  // Step 1: Go to feedback board
  await page.goto(`${config.baseUrl}/feedback`);
  console.log('  ➡️ Navigated to Feedback Board page');
  
  // Step 2: Click upvote button on a feature suggestion or community post
  const upvoteButtons = await page.locator('.upvote-button');
  // Get the count of upvote buttons
  const count = await upvoteButtons.count();
  if (count === 0) {
    console.log('  ⚠️ No upvote buttons found on the page, skipping this test');
    return;
  }
  
  // Find a feature upvote button to click
  await upvoteButtons.first().click();
  console.log('  👆 Clicked upvote button on Feedback Board');
  
  // Verify modal appears
  const modal = await page.locator('.feedback-modal');
  assert.strictEqual(await modal.isVisible(), true, 'Modal should appear when upvoting without credentials');
  console.log('  ✅ Modal appears when upvoting without credentials');
  
  // Fill in the form and submit
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.click('button[type="submit"]');
  console.log('  📝 Filled and submitted upvote form');
  
  // Wait for modal to close
  await page.waitForTimeout(config.waitForAnimation);
  assert.strictEqual(await modal.isVisible(), false, 'Modal should close after submission');
  console.log('  ✅ Modal closes after providing user info');
  
  // Verify upvote was successful (button should show upvoted state)
  const upvotedButton = await page.locator('.upvote-button.upvoted').first();
  assert.strictEqual(await upvotedButton.isVisible(), true, 'Upvote button should show upvoted state');
  console.log('  ✅ Upvote successful after providing credentials');
  
  console.log('✅ Feedback Board Upvote Restriction test passed');
}

// Test 4: Real-Time Admin Capture
async function testRealTimeAdminCapture(page) {
  console.log('\n📊 Testing Real-Time Admin Capture...');
  
  // Generate unique user and data for this test
  const uniqueUser = {
    name: 'Admin Test User',
    email: 'admin_test_' + Date.now() + '@example.com',
    company: 'Admin Test Company'
  };
  
  const uniqueFeedback = 'This is a test feedback for admin capture: ' + Date.now();
  
  // Step 1: Submit feedback to create test data
  await page.goto(`${config.baseUrl}/`);
  console.log('  ➡️ Navigated to Roadmap page');
  
  // Find a feedback button and click it
  const feedbackButton = await page.locator('text=Feedback').first();
  await feedbackButton.click();
  
  // Fill in the feedback form and submit
  const modal = await page.locator('.feedback-modal');
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.fill('textarea#feedback', uniqueFeedback);
  
  // Make sure to select a feature
  const featureSelect = await page.locator('select#featureId');
  await featureSelect.selectOption('apparel-dtf'); // Choose a specific feature
  
  await page.click('button[type="submit"]');
  console.log('  📝 Submitted feedback with unique text');
  
  // Wait for success message and modal to close
  await page.waitForTimeout(config.waitForAnimation * 2);
  
  // Step 2: Request early access 
  const earlyAccessButton = await page.locator('text=Early access').first();
  await earlyAccessButton.click();
  console.log('  👆 Clicked on early access button');
  
  // Switch to early access tab
  await page.locator('button:has-text("Request Early Access")').click();
  
  // Fill in the early access form
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  
  // Select a feature for early access
  await featureSelect.selectOption('order-routing');
  
  await page.click('button[type="submit"]');
  console.log('  📝 Submitted early access request');
  
  // Wait for success message and modal to close
  await page.waitForTimeout(config.waitForAnimation * 2);
  
  // Step 3: Go to admin page and check if the data appears
  await page.goto(`${config.baseUrl}/admin`);
  console.log('  ➡️ Navigated to Admin page');
  
  // Login to admin
  await page.fill('input#password', config.admin.password);
  await page.click('button[type="submit"]');
  console.log('  🔑 Logged in to admin panel');
  
  // Wait for data to load
  await page.waitForTimeout(1000);
  
  // Check for feedback
  await page.locator('button:has-text("Community Feedback")').click();
  
  const feedbackContent = await page.locator(`:text("${uniqueFeedback}")`);
  assert.strictEqual(await feedbackContent.isVisible(), true, 'Submitted feedback should appear in admin panel');
  console.log('  ✅ Submitted feedback appears in admin panel');
  
  // Check for early access request
  await page.locator('button:has-text("Early Access Requests")').click();
  
  const earlyAccessRow = await page.locator(`tr:has-text("${uniqueUser.email}")`);
  assert.strictEqual(await earlyAccessRow.isVisible(), true, 'Early access request should appear in admin panel');
  console.log('  ✅ Early access request appears in admin panel');
  
  console.log('✅ Real-Time Admin Capture test passed');
}

// Test 5: Admin Page Deletion Reflects on UI
async function testAdminDeletionReflectsOnUI(page) {
  console.log('\n🗑️ Testing Admin Page Deletion Reflects on UI...');
  
  // Generate unique test data
  const uniqueUser = {
    name: 'Deletion Test',
    email: 'deletion_test_' + Date.now() + '@example.com',
    company: 'Deletion Company'
  };
  
  // Step 1: Create an upvote to delete
  await page.goto(`${config.baseUrl}/`);
  console.log('  ➡️ Navigated to Roadmap page');
  
  // Find a feature upvote button
  const featureToUpvote = 'cost-management';
  const upvoteButton = await page.locator(`[data-feature-id="${featureToUpvote}"] .upvote-button`);
  
  // Get the initial count
  const initialCount = await getUpvoteCount(upvoteButton);
  console.log(`  📊 Initial upvote count: ${initialCount}`);
  
  // Click to upvote
  await upvoteButton.click();
  
  // Fill in the form and submit
  const modal = await page.locator('.feedback-modal');
  await page.fill('input#name', uniqueUser.name);
  await page.fill('input#email', uniqueUser.email);
  await page.fill('input#company', uniqueUser.company);
  await page.click('button[type="submit"]');
  console.log('  📝 Submitted upvote with unique email');
  
  // Wait for success message and modal to close
  await page.waitForTimeout(config.waitForAnimation * 2);
  
  // Verify upvote count increased
  const newCount = await getUpvoteCount(upvoteButton);
  console.log(`  📊 New upvote count: ${newCount}`);
  assert.strictEqual(newCount, initialCount + 1, 'Upvote count should increase by 1');
  
  // Step 2: Go to admin page to delete the upvote
  await page.goto(`${config.baseUrl}/admin`);
  console.log('  ➡️ Navigated to Admin page');
  
  // Login to admin (skip if already logged in)
  if (await page.locator('input#password').isVisible()) {
    await page.fill('input#password', config.admin.password);
    await page.click('button[type="submit"]');
    console.log('  🔑 Logged in to admin panel');
  }
  
  // Go to feature upvotes tab
  await page.locator('button:has-text("Feature Upvotes")').click();
  console.log('  👆 Switched to Feature Upvotes tab');
  
  // Wait for data to load
  await page.waitForTimeout(1000);
  
  // Find the upvote row with the unique email and delete it
  const upvoteRow = await page.locator(`tr:has-text("${uniqueUser.email}")`);
  assert.strictEqual(await upvoteRow.isVisible(), true, 'Upvote should appear in admin panel');
  
  // Click delete button in that row
  await upvoteRow.locator('button:has-text("Delete")').click();
  
  // Confirm deletion in the alert
  await page.onDialog(dialog => dialog.accept());
  console.log('  🗑️ Deleted upvote from admin panel');
  
  // Wait for deletion to process
  await page.waitForTimeout(1000);
  
  // Step 3: Return to roadmap page and verify count decreased
  await page.goto(`${config.baseUrl}/`);
  console.log('  ➡️ Navigated back to Roadmap page');
  
  // Wait for any auto-refresh to happen
  await page.waitForTimeout(5500);
  
  // Check the upvote count again
  const finalCount = await getUpvoteCount(await page.locator(`[data-feature-id="${featureToUpvote}"] .upvote-button`));
  console.log(`  📊 Final upvote count after deletion: ${finalCount}`);
  
  // Verify count decreased
  assert.strictEqual(finalCount, newCount - 1, 'Upvote count should decrease after admin deletion');
  assert.strictEqual(finalCount, initialCount, 'Upvote count should return to initial value');
  console.log('  ✅ Upvote count correctly decreased after admin deletion');
  
  console.log('✅ Admin Page Deletion Reflects on UI test passed');
}

// Helper function to get upvote count from button
async function getUpvoteCount(upvoteButton) {
  const countText = await upvoteButton.locator('.upvote-count').textContent();
  return parseInt(countText.trim(), 10);
}