/**
 * FeedbackService - Provides functionality for managing feedback
 * 
 * This service handles feedback submission, retrieval, and upvoting
 * with persistence both in localStorage (for offline/local access)
 * and via server API calls (for shared access across users)
 */

import { queryClient } from "@/lib/queryClient";

// Types
interface FeedbackItem {
  id: number;
  title: string;
  details: string;
  name: string;
  email: string;
  company: string;
  votes: number;
  timestamp: string;
  feature_id?: string; // Added to identify feature-specific feedback
}

interface NewFeedback {
  title: string;
  details: string;
  name: string;
  email: string;
  company: string;
}

type SubscriberCallback = () => void;

// Local state and subscriptions
let feedbackItems: FeedbackItem[] = [];
const subscribers: SubscriberCallback[] = [];

// Track last fetch time to prevent excessive API calls
let lastFetchTime = 0;
const FETCH_COOLDOWN = 5000; // 5 seconds minimum between fetches

// Notify all subscribers of changes
const notifySubscribers = () => {
  subscribers.forEach(callback => callback());
};

/**
 * Refresh data from server
 */
export const refreshData = async (forceRefresh = false): Promise<void> => {
  const now = Date.now();
  // Skip if we've fetched recently, unless forceRefresh is true
  if (!forceRefresh && now - lastFetchTime < FETCH_COOLDOWN) {
    return;
  }
  
  lastFetchTime = now;
  
  try {
    // Fetch from server API
    const response = await fetch('/api/feedback/items');
    
    if (response.ok) {
      const data = await response.json();
      feedbackItems = data;
      
      // Filter out feature-specific feedback when saving to localStorage
      // This ensures community suggestions stay separate from feature feedback
      const communityFeedback = feedbackItems.filter(item => !item.feature_id);
      localStorage.setItem('communityFeedback', JSON.stringify(communityFeedback));
      
      // Notify subscribers to update UI
      notifySubscribers();
    } else {
      console.warn('Unable to fetch feedback data from server, using local data');
    }
  } catch (error) {
    console.error('Error refreshing feedback data:', error);
    // If server fetch fails, keep using the local data
  }
};

/**
 * Get all feedback items
 */
export const getAllFeedback = (): FeedbackItem[] => {
  return [...feedbackItems];
};

/**
 * Add a new feedback item
 */
export const addFeedback = async (newFeedback: NewFeedback): Promise<boolean> => {
  try {
    // Submit to server first
    const response = await fetch('/api/feedback/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: newFeedback.title,
        details: newFeedback.details,
        name: newFeedback.name,
        email: newFeedback.email,
        company: newFeedback.company || 'Unknown', // Add company with fallback
      }),
    });
    
    if (!response.ok) {
      console.error('Failed to submit feedback to server');
      return false;
    }
    
    // Get the server's response with the newly created feedback item
    const serverFeedbackItem = await response.json();
    
    // Add to local state
    feedbackItems = [...feedbackItems, serverFeedbackItem];
    
    // Filter out feature-specific feedback when saving to localStorage
    // Only store community suggestions (those without feature_id)
    const communityFeedback = feedbackItems.filter(item => !item.feature_id);
    localStorage.setItem('communityFeedback', JSON.stringify(communityFeedback));
    
    // Track that this user has voted for their own feedback
    const votedItems = JSON.parse(localStorage.getItem('votedItems') || '[]');
    votedItems.push(serverFeedbackItem.id);
    localStorage.setItem('votedItems', JSON.stringify(votedItems));
    
    // Notify subscribers of the change
    notifySubscribers();
    
    // Refresh data from the server to get the latest state
    refreshData(true); // Force refresh to bypass cooldown
    
    return true;
  } catch (error) {
    console.error('Error adding feedback:', error);
    return false;
  }
};

/**
 * Check if user has already voted for a feedback item
 */
export const hasVotedForFeedback = (id: number): boolean => {
  try {
    const votedItems = JSON.parse(localStorage.getItem('votedItems') || '[]');
    return votedItems.includes(id);
  } catch (error) {
    console.error('Error checking voted items:', error);
    return false;
  }
};

/**
 * Upvote a feedback item
 */
export const upvoteFeedback = async (id: number, email: string, name: string = "", company: string = ""): Promise<boolean> => {
  try {
    // Check if already voted
    if (hasVotedForFeedback(id)) {
      return false;
    }
    
    // Store user info for future use in sessionStorage for cross-component sharing
    try {
      sessionStorage.setItem('userInfo', JSON.stringify({ email, name, company }));
    } catch (e) {
      console.error('Error saving user info to session:', e);
    }
    
    // Send upvote to server first
    const response = await fetch(`/api/feedback/items/${id}/upvote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        name,
        company
      }),
    });
    
    if (!response.ok) {
      console.error('Failed to upvote feedback on server');
      return false;
    }
    
    // Update the item locally
    feedbackItems = feedbackItems.map(item => {
      if (item.id === id) {
        return { ...item, votes: item.votes + 1 };
      }
      return item;
    });
    
    // Sort by votes
    feedbackItems = feedbackItems.sort((a, b) => b.votes - a.votes);
    
    // Filter out feature-specific feedback and persist changes to localStorage
    const communityFeedback = feedbackItems.filter(item => !item.feature_id);
    localStorage.setItem('communityFeedback', JSON.stringify(communityFeedback));
    
    // Track that this user has voted for this item
    const votedItems = JSON.parse(localStorage.getItem('votedItems') || '[]');
    votedItems.push(id);
    localStorage.setItem('votedItems', JSON.stringify(votedItems));
    
    // Notify subscribers of the change
    notifySubscribers();
    
    // Refresh data to make sure we have the latest state from the server
    setTimeout(() => refreshData(true), 500); // Force refresh to bypass cooldown
    
    return true;
  } catch (error) {
    console.error('Error upvoting feedback:', error);
    return false;
  }
};

/**
 * Subscribe to feedback changes
 */
export const subscribe = (callback: SubscriberCallback): (() => void) => {
  subscribers.push(callback);
  
  // Return unsubscribe function
  return () => {
    const index = subscribers.indexOf(callback);
    if (index !== -1) {
      subscribers.splice(index, 1);
    }
  };
};

// Load initial data from localStorage (as a fallback while server data loads)
const loadInitialData = async (): Promise<void> => {
  // First try to load from localStorage as a temporary measure
  try {
    const savedFeedback = localStorage.getItem('communityFeedback');
    if (savedFeedback) {
      feedbackItems = JSON.parse(savedFeedback);
      // Notify to render initial data
      notifySubscribers();
    }
  } catch (error) {
    console.error('Error loading feedback from localStorage:', error);
    feedbackItems = [];
  }
  
  // Then immediately try to get fresh data from the server
  refreshData(true).catch(err => {
    console.error('Failed to load initial server data:', err);
  });
};

// Initialize service
loadInitialData();

// Export the service as an object for easier imports
export const FeedbackService = {
  getAllFeedback,
  addFeedback,
  upvoteFeedback,
  hasVotedForFeedback,
  subscribe,
  refreshData
};