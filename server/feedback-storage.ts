import fs from 'fs';
import path from 'path';

interface Feedback {
  name: string;
  email: string;
  feedback: string;
  timestamp: string;
}

// Path to store feedback
const feedbackFilePath = path.join(process.cwd(), 'feedback-data.json');

// Initialize feedback file if it doesn't exist
function initFeedbackStorage(): void {
  if (!fs.existsSync(feedbackFilePath)) {
    fs.writeFileSync(feedbackFilePath, JSON.stringify([]), 'utf8');
    console.log('Feedback storage initialized');
  }
}

// Get all feedback
export function getAllFeedback(): Feedback[] {
  initFeedbackStorage();
  try {
    const data = fs.readFileSync(feedbackFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading feedback data:', error);
    return [];
  }
}

// Save new feedback
export function saveFeedback(feedback: Omit<Feedback, 'timestamp'>): boolean {
  try {
    const allFeedback = getAllFeedback();
    
    // Add timestamp
    const newFeedback: Feedback = {
      ...feedback,
      timestamp: new Date().toISOString()
    };
    
    // Add to collection
    allFeedback.push(newFeedback);
    
    // Write back to file
    fs.writeFileSync(feedbackFilePath, JSON.stringify(allFeedback, null, 2), 'utf8');
    console.log('Feedback saved successfully');
    return true;
  } catch (error) {
    console.error('Error saving feedback:', error);
    return false;
  }
}