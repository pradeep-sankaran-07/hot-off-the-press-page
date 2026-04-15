import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, RefreshCcw } from 'lucide-react';
import { getFeatureName } from '../services/featureService';

// Types for our feedback data
interface FeedbackItem {
  id: number;
  title: string;
  details: string;
  name: string;
  email: string;
  company: string;
  votes: number;
  timestamp: string;
  feature_id?: string;  // Optional feature ID for feature-specific feedback
  featureName?: string; // For UI display
}

interface FeatureUpvote {
  id?: number;
  feature_id: string;
  email: string;
  name: string;
  company: string;
  timestamp?: string;
  featureName?: string; // For UI display
}

interface EarlyAccessRequest {
  id?: number;
  feature_id: string;
  name: string;
  email: string;
  company: string;
  comments?: string; // Added for additional comments/feedback
  timestamp?: string;
  featureName?: string; // For UI display
}

export default function Admin() {
  // State for different types of feedback data
  const [communityFeedback, setCommunityFeedback] = useState<FeedbackItem[]>([]);
  const [featureUpvotes, setFeatureUpvotes] = useState<FeatureUpvote[]>([]);
  const [earlyAccess, setEarlyAccess] = useState<EarlyAccessRequest[]>([]);
  const [featureFeedback, setFeatureFeedback] = useState<FeedbackItem[]>([]);
  
  // Authentication state - load from localStorage for persistence
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('adminAuthenticated') === 'true';
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Loading states
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('feedback'); // 'feedback' | 'upvotes' | 'earlyaccess'
  
  // When authenticated, fetch data
  useEffect(() => {
    if (isAuthenticated) {
      fetchFeedbackData();
      // No auto-refresh - only refresh on manual action
    }
  }, [isAuthenticated]);
  
  // Fetch all types of feedback data
  const fetchFeedbackData = async () => {
    setLoading(true);
    try {
      console.log("Fetching feedback data...");
      // Fetch community feedback (suggestions)
      const feedbackResponse = await fetch('/api/admin/feedback');
      if (feedbackResponse.ok) {
        const feedbackData = await feedbackResponse.json();
        // Additional client-side filtering to ensure only real community suggestions are shown
        // Exclude any items with "Feedback for" in the title to avoid feature feedback showing up
        const onlyCommunityFeedback = feedbackData.filter(
          (item: FeedbackItem) => !item.title.startsWith('Feedback for')
        );
        setCommunityFeedback(onlyCommunityFeedback);
      }
      
      // Fetch feature upvotes
      const upvotesResponse = await fetch('/api/admin/feature-upvotes');
      if (upvotesResponse.ok) {
        const upvotesData = await upvotesResponse.json();
        
        // Enhance upvotes with feature names
        const upvotesWithNames = await Promise.all(
          upvotesData.map(async (upvote: FeatureUpvote) => {
            const featureName = await getFeatureName(upvote.feature_id);
            return { ...upvote, featureName };
          })
        );
        
        setFeatureUpvotes(upvotesWithNames);
      }
      
      // Fetch early access requests
      const earlyAccessResponse = await fetch('/api/admin/early-access');
      if (earlyAccessResponse.ok) {
        const earlyAccessData = await earlyAccessResponse.json();
        console.log("Early access data from API:", earlyAccessData);
        
        // Enhance early access requests with feature names
        const earlyAccessWithNames = await Promise.all(
          earlyAccessData.map(async (request: EarlyAccessRequest) => {
            const featureName = await getFeatureName(request.feature_id);
            return { ...request, featureName };
          })
        );
        
        console.log("Early access data with feature names:", earlyAccessWithNames);
        setEarlyAccess(earlyAccessWithNames);
      }
      
      // Fetch feature feedback
      const featureFeedbackResponse = await fetch('/api/admin/feature-feedback');
      if (featureFeedbackResponse.ok) {
        const featureFeedbackData = await featureFeedbackResponse.json();
        
        // Enhance feature feedback with feature names
        const featureFeedbackWithNames = await Promise.all(
          featureFeedbackData.map(async (feedback: FeedbackItem) => {
            // First try to get the feature name from our built-in map of feature IDs to names
            let featureName = 'Unknown';
            if (feedback.feature_id) {
              featureName = await getFeatureName(feedback.feature_id);
            }
            return { ...feedback, featureName };
          })
        );
        
        // Further filter to make sure we're only showing feature-specific feedback here
        const onlyFeatureFeedback = featureFeedbackWithNames.filter(item => 
          item.feature_id && item.feature_id !== 'other'
        );
        
        setFeatureFeedback(onlyFeatureFeedback);
      }
    } catch (err) {
      console.error("Error fetching feedback data:", err);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError("");
    
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('adminAuthenticated', 'true');
      } else {
        setError(data.error || "Invalid password");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Login failed. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };
  
  // Handle feedback deletion
  const handleDelete = async (type: string, id: number | string) => {
    if (!confirm("Are you sure you want to delete this item?")) {
      return;
    }
    
    try {
      let endpoint = '';
      
      switch (type) {
        case 'feedback':
          endpoint = `/api/admin/feedback/${id}`;
          break;
        case 'upvote':
          endpoint = `/api/admin/feature-upvotes/${id}`;
          break;
        case 'earlyaccess':
          endpoint = `/api/admin/early-access/${id}`;
          break;
        case 'featurefeedback':
          endpoint = `/api/admin/feature-feedback/${id}`;
          break;
      }
      
      const response = await fetch(endpoint, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data after deletion
        fetchFeedbackData();
      } else {
        setError("Failed to delete item. Please try again.");
      }
    } catch (err) {
      console.error("Error deleting item:", err);
      setError("Failed to delete item. Please try again.");
    }
  };
  
  // If not authenticated, show login form
  if (!isAuthenticated) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="bg-gray-900 p-8 rounded-lg max-w-md w-full border border-gray-800">
          <h1 className="text-2xl font-bold mb-6">Admin Access</h1>
          
          {error && (
            <div className="bg-red-900/50 border border-red-800 text-white p-4 rounded-md mb-6">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-400 mb-2">Password</label>
              <input 
                type="password" 
                id="password"
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
            >
              Access Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }
  
  // Main admin dashboard
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="bg-gradient-to-b from-black to-gray-900 py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">GelatoConnect Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <button 
                onClick={fetchFeedbackData}
                className="flex items-center gap-2 bg-blue-900/80 text-white px-3 py-1.5 rounded-md hover:bg-blue-800 transition-colors"
              >
                <RefreshCcw size={16} />
                <span>Refresh Data</span>
              </button>
              <Link href="/">
                <a className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors">
                  <ArrowLeft size={16} />
                  <span>Back to Roadmap</span>
                </a>
              </Link>
            </div>
          </div>
          
          {/* Data type tabs */}
          <div className="flex space-x-1 mb-6">
            <button 
              className={`px-4 py-2 rounded-t-lg ${activeTab === 'feedback' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-gray-400'}`}
              onClick={() => setActiveTab('feedback')}
            >
              Community Suggestions
            </button>
            <button 
              className={`px-4 py-2 rounded-t-lg ${activeTab === 'upvotes' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-gray-400'}`}
              onClick={() => setActiveTab('upvotes')}
            >
              Feature Upvotes
            </button>
            <button 
              className={`px-4 py-2 rounded-t-lg ${activeTab === 'earlyaccess' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-gray-400'}`}
              onClick={() => setActiveTab('earlyaccess')}
            >
              Early Access Requests
            </button>
            <button 
              className={`px-4 py-2 rounded-t-lg ${activeTab === 'featurefeedback' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-gray-400'}`}
              onClick={() => setActiveTab('featurefeedback')}
            >
              Feature Feedbacks
            </button>
          </div>
          
          {/* Error message */}
          {error && (
            <div className="bg-red-900/50 border border-red-800 text-white p-4 rounded-md mb-6">
              {error}
            </div>
          )}
          
          {/* Loading indicator */}
          {loading && (
            <div className="flex justify-center my-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
            </div>
          )}
          
          {/* Community Feedback Table */}
          {activeTab === 'feedback' && !loading && (
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-800">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Votes</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-900 divide-y divide-gray-800">
                  {communityFeedback.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-4 text-center text-gray-400">
                        No community feedback found
                      </td>
                    </tr>
                  ) : (
                    communityFeedback.map(item => (
                      <tr key={item.id} className="hover:bg-gray-800/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{item.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{item.title}</td>
                        <td className="px-6 py-4 text-sm max-w-xs break-words whitespace-normal">{item.details}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div>{item.name}</div>
                          <div className="text-gray-400 text-xs">{item.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{item.company}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{item.votes}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {new Date(item.timestamp).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            className="text-red-500 hover:text-red-400 text-xs"
                            onClick={() => handleDelete('feedback', item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Feature Upvotes Table */}
          {activeTab === 'upvotes' && !loading && (
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-800">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Feature</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-900 divide-y divide-gray-800">
                  {featureUpvotes.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                        No feature upvotes found
                      </td>
                    </tr>
                  ) : (
                    featureUpvotes.map((upvote, index) => (
                      <tr key={`${upvote.feature_id}-${upvote.email}-${index}`} className="hover:bg-gray-800/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {upvote.featureName || upvote.feature_id}
                          {upvote.featureName && (
                            <div className="text-gray-400 text-xs">{upvote.feature_id}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div>{upvote.name}</div>
                          <div className="text-gray-400 text-xs">{upvote.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{upvote.company}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {upvote.timestamp ? new Date(upvote.timestamp).toLocaleString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            className="text-red-500 hover:text-red-400 text-xs"
                            onClick={() => handleDelete('upvote', upvote.id!)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Early Access Requests Table */}
          {activeTab === 'earlyaccess' && !loading && (
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-800">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Feature</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Comments</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-900 divide-y divide-gray-800">
                  {earlyAccess.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-center text-gray-400">
                        No early access requests found
                      </td>
                    </tr>
                  ) : (
                    earlyAccess.map(request => (
                      <tr key={request.id} className="hover:bg-gray-800/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{request.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {request.featureName || request.feature_id}
                          {request.featureName && (
                            <div className="text-gray-400 text-xs">{request.feature_id}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div>{request.name}</div>
                          <div className="text-gray-400 text-xs">{request.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{request.company}</td>
                        <td className="px-6 py-4 text-sm max-w-xs break-words whitespace-normal">
                          {request.comments ? request.comments : <span className="text-gray-500 italic">No comments provided</span>}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {request.timestamp ? new Date(request.timestamp).toLocaleString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            className="text-red-500 hover:text-red-400 text-xs"
                            onClick={() => handleDelete('earlyaccess', request.id!)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Feature Feedbacks Table */}
          {activeTab === 'featurefeedback' && !loading && (
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-800">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Feature</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Feedback</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-900 divide-y divide-gray-800">
                  {featureFeedback.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-center text-gray-400">
                        No feature feedback found
                      </td>
                    </tr>
                  ) : (
                    featureFeedback.map(item => (
                      <tr key={item.id} className="hover:bg-gray-800/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{item.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {item.featureName || (item.feature_id || 'General')}
                          {item.featureName && item.feature_id && (
                            <div className="text-gray-400 text-xs">{item.feature_id}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm max-w-xs break-words whitespace-normal">{item.details}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div>{item.name}</div>
                          <div className="text-gray-400 text-xs">{item.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{item.company}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {item.timestamp ? new Date(item.timestamp).toLocaleString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            className="text-red-500 hover:text-red-400 text-xs"
                            onClick={() => handleDelete('featurefeedback', item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Refresh button and export option */}
          <div className="mt-6 flex justify-between">
            <button 
              className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
              onClick={fetchFeedbackData}
              disabled={loading}
            >
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>
            
            <div className="flex gap-2">
              <a 
                href="/api/admin/export-csv" 
                className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Export to CSV
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}