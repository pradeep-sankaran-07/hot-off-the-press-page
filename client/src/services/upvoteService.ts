/**
 * UpvoteService - Manages upvotes for roadmap features
 * 
 * This service provides functionality to:
 * 1. Track upvotes for roadmap features with localStorage persistence
 * 2. Subscribe to upvote changes (for UI updates)
 * 3. Store and retrieve user email for future upvotes
 */

// Types
interface Upvotes {
  [featureId: string]: number;
}

type UpvoteCallback = (featureId: string, newVoteCount: number) => void;

// Initial state
let featureUpvotes: Upvotes = {};
const upvoteCallbacks: UpvoteCallback[] = [];

// Track last fetch time to prevent excessive API calls
let lastFetchTime = 0;
const FETCH_COOLDOWN = 2000; // 2 seconds minimum between fetches

// Set up auto-refresh interval
const AUTO_REFRESH_INTERVAL = 5000; // 5 seconds
let refreshIntervalId: number | null = null;

// Start auto-refresh when the service initializes
const startAutoRefresh = () => {
  if (!refreshIntervalId) {
    refreshIntervalId = window.setInterval(() => {
      fetchUpdatedUpvotes(true);
    }, AUTO_REFRESH_INTERVAL);
  }
};

// Stop auto-refresh (for cleanup)
const stopAutoRefresh = () => {
  if (refreshIntervalId) {
    window.clearInterval(refreshIntervalId);
    refreshIntervalId = null;
  }
};

// Fetch upvote counts from the server
const fetchUpdatedUpvotes = async (forceRefresh = false) => {
  const now = Date.now();
  // Skip if we've fetched recently, unless forceRefresh is true
  if (!forceRefresh && now - lastFetchTime < FETCH_COOLDOWN) {
    return;
  }
  
  lastFetchTime = now;
  
  try {
    // First sync the user's upvoted features with the server
    // This ensures we catch any admin deletions
    await syncUserUpvotedFeatures();
    
    // Then get the updated counts
    const response = await fetch('/api/features/upvotes');
    if (response.ok) {
      const serverUpvotes = await response.json();
      
      // Update local state with server data
      featureUpvotes = serverUpvotes;
      
      // Save to localStorage for offline access
      localStorage.setItem('featureUpvotes', JSON.stringify(featureUpvotes));
      
      // Notify subscribers about updated vote counts
      Object.entries(featureUpvotes).forEach(([featureId, count]) => {
        notifyUpvoteSubscribers(featureId, count as number);
      });
    }
  } catch (err) {
    console.error('Error fetching upvotes from server:', err);
    // Fallback to localStorage if server request fails
    loadFromLocalStorage();
  }
};

// Load upvotes from localStorage (fallback)
const loadFromLocalStorage = () => {
  try {
    const savedUpvotes = localStorage.getItem('featureUpvotes');
    if (savedUpvotes) {
      featureUpvotes = JSON.parse(savedUpvotes);
    }
  } catch (err) {
    console.error('Error loading upvotes from localStorage:', err);
    featureUpvotes = {};
  }
};

// Synchronize user's voted features with the server
// This solves issues where an admin deletes an upvote but the user still sees it as upvoted
const syncUserUpvotedFeatures = async () => {
  const email = localStorage.getItem('userEmail');
  if (!email) return; // Can't sync without email

  try {
    const response = await fetch(`/api/features/user-upvotes?email=${encodeURIComponent(email)}`);
    if (response.ok) {
      const data = await response.json();
      
      // Get current localStorage value before we update it
      const currentLocalVotedFeatures = (localStorage.getItem('userVotedFeatures') || '').split(',').filter(Boolean);
      
      // Update localStorage with server's source of truth
      if (data.upvotedFeatures) {
        localStorage.setItem('userVotedFeatures', data.upvotedFeatures.join(','));
        
        // We'll use this to notify components if upvote status changed
        const changed: string[] = [];
        
        // First check if any locally stored upvotes are not in the server's list
        // This indicates an admin deleted them
        currentLocalVotedFeatures.forEach(featureId => {
          if (!data.upvotedFeatures.includes(featureId)) {
            changed.push(featureId);
          }
        });
        
        // Notify subscribers about any changed upvotes
        changed.forEach(featureId => {
          if (featureUpvotes[featureId]) {
            notifyUpvoteSubscribers(featureId, featureUpvotes[featureId]);
          }
        });
      }
    }
  } catch (err) {
    console.error('Error syncing user upvoted features with server:', err);
  }
};

// Initialize by loading from server first, then localStorage as fallback
fetchUpdatedUpvotes();

// Start auto-refresh when the service is initialized
startAutoRefresh();

/**
 * Get all feature upvotes
 */
export const getAllUpvotes = (): Upvotes => {
  return { ...featureUpvotes };
};

/**
 * Record an upvote for a feature
 */
export const recordUpvote = async (
  featureId: string, 
  email: string, 
  name: string, 
  company: string
): Promise<void> => {
  // All fields are now required
  if (!email || !name || !company) {
    console.error('Cannot record upvote: name, email, and company are all required');
    return;
  }
  
  // Check if user has already voted
  if (hasUserVoted(featureId)) {
    return; // Don't allow duplicate votes
  }
  
  try {
    // First send to server
    const response = await fetch('/api/features/upvote', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        feature_id: featureId,
        email,
        name,
        company
      }),
    });
    
    if (!response.ok) {
      console.error('Failed to record upvote on server');
      return;
    }
    
    // Store the current upvote count or default to 0
    const currentVotes = featureUpvotes[featureId] || 0;
    
    // Update local state after server confirmation
    featureUpvotes[featureId] = currentVotes + 1;
    
    // Persist to localStorage
    localStorage.setItem('featureUpvotes', JSON.stringify(featureUpvotes));
    
    // Also keep track of which features this user has voted for
    const userVotedFeatures = localStorage.getItem('userVotedFeatures') || '';
    const votedFeatures = userVotedFeatures.split(',').filter(Boolean);
    votedFeatures.push(featureId);
    localStorage.setItem('userVotedFeatures', votedFeatures.join(','));
    
    // Store the user's info for future upvotes in sessionStorage for session-based persistence
    sessionStorage.setItem('userInfo', JSON.stringify({ name, email, company }));
    
    // Notify subscribers
    notifyUpvoteSubscribers(featureId, currentVotes + 1);
    
    // Force upvote count refresh with the force flag
    fetchUpdatedUpvotes(true);
  } catch (error) {
    console.error('Error recording upvote:', error);
  }
};

/**
 * Remove an upvote for a feature
 */
export const removeUpvote = async (featureId: string): Promise<void> => {
  try {
    const email = getUserEmail();
    if (!email) {
      console.error('Cannot remove upvote: email not found');
      return;
    }

    // First send to server
    const response = await fetch('/api/features/remove-upvote', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        feature_id: featureId,
        email
      }),
    });
    
    if (!response.ok) {
      console.error('Failed to remove upvote on server');
      return;
    }
    
    // Store the current upvote count or default to 0
    const currentVotes = featureUpvotes[featureId] || 0;
    
    // Update local state after server confirmation
    featureUpvotes[featureId] = Math.max(0, currentVotes - 1);
    
    // Persist to localStorage
    localStorage.setItem('featureUpvotes', JSON.stringify(featureUpvotes));
    
    // Also update which features this user has voted for
    const userVotedFeatures = localStorage.getItem('userVotedFeatures') || '';
    const votedFeatures = userVotedFeatures.split(',').filter(id => id !== featureId && id !== '');
    localStorage.setItem('userVotedFeatures', votedFeatures.join(','));
    
    // Notify subscribers
    notifyUpvoteSubscribers(featureId, Math.max(0, currentVotes - 1));
    
    // Force upvote count refresh
    fetchUpdatedUpvotes(true);
  } catch (error) {
    console.error('Error removing upvote:', error);
  }
};

/**
 * Check if the user has already voted for a specific feature
 * This uses localStorage for quick response, but also triggers a server check
 * to ensure localStorage stays in sync with the database
 */
export const hasUserVoted = (featureId: string): boolean => {
  // First check localStorage for immediate UI response
  const userVotedFeatures = localStorage.getItem('userVotedFeatures') || '';
  const hasVoted = userVotedFeatures.split(',').includes(featureId);
  
  // Also perform a background sync with the server to update localStorage
  // This ensures that if admin deleted an upvote, we'll eventually reflect that
  const email = getUserEmail();
  if (email) {
    // We don't await this because we want hasUserVoted to return immediately
    // The sync will happen in the background and update subscribers if needed
    syncUserUpvotedFeatures();
  }
  
  return hasVoted;
};

/**
 * Get user info from sessionStorage
 */
const getUserInfo = (): { name: string, email: string, company: string } | null => {
  try {
    const userInfo = sessionStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  } catch (e) {
    console.error('Error getting user info from session:', e);
    return null;
  }
};

/**
 * Get user's email from sessionStorage
 */
export const getUserEmail = (): string | null => {
  const userInfo = getUserInfo();
  // Fallback to localStorage for backward compatibility
  return userInfo?.email || localStorage.getItem('userEmail');
};

/**
 * Get user's name from sessionStorage
 */
export const getUserName = (): string | null => {
  const userInfo = getUserInfo();
  // Fallback to localStorage for backward compatibility
  return userInfo?.name || localStorage.getItem('userName');
};

/**
 * Get user's company from sessionStorage
 */
export const getUserCompany = (): string | null => {
  const userInfo = getUserInfo();
  // Fallback to localStorage for backward compatibility
  return userInfo?.company || localStorage.getItem('userCompany');
};

/**
 * Subscribe to upvote changes
 */
export const subscribeToUpvotes = (callback: UpvoteCallback): (() => void) => {
  upvoteCallbacks.push(callback);
  
  // Return the unsubscribe function
  return () => {
    const index = upvoteCallbacks.indexOf(callback);
    if (index !== -1) {
      upvoteCallbacks.splice(index, 1);
    }
  };
};

/**
 * Notify subscribers of upvote changes
 */
const notifyUpvoteSubscribers = (featureId: string, newVoteCount: number) => {
  upvoteCallbacks.forEach(callback => {
    callback(featureId, newVoteCount);
  });
};

/**
 * Manually refresh upvote counts from the server
 */
export const refreshUpvoteCounts = async (): Promise<void> => {
  await fetchUpdatedUpvotes(true); // Use force=true to bypass cooldown
};

// Make the sync function available for external use
export const syncUserUpvoted = syncUserUpvotedFeatures;

// Export as an object for consistent import style
export const UpvoteService = {
  getAllUpvotes,
  recordUpvote,
  removeUpvote,
  hasUserVoted,
  getUserEmail,
  getUserName,
  getUserCompany,
  subscribeToUpvotes,
  refreshUpvoteCounts,
  startAutoRefresh,
  stopAutoRefresh,
  syncUserUpvoted: syncUserUpvotedFeatures
};