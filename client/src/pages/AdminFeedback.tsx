import { useEffect, useState } from "react";

interface FeedbackItem {
  id: number;
  title: string;
  details: string;
  votes: number;
  name: string;
  email: string;
  company?: string;
  timestamp?: string;
}

export default function AdminFeedback() {
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<"votes" | "timestamp" | "title">("votes");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('adminAuthenticated') === 'true';
  });
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError("");
    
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
        setAuthError(data.error || "Invalid password");
      }
    } catch (err) {
      console.error("Login error:", err);
      setAuthError("Login failed. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/feedback');
      if (response.ok) {
        const data = await response.json();
        const onlyCommunityFeedback = data.filter(
          (item: FeedbackItem) => !item.title.startsWith('Feedback for')
        );
        setFeedbackItems(onlyCommunityFeedback);
        setError("");
      } else {
        setError("Failed to load feedback from server.");
      }
    } catch (err) {
      console.error("Error fetching feedback:", err);
      setError("Failed to load feedback. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Sort feedback items
  const sortFeedback = (items: FeedbackItem[]) => {
    return [...items].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === "votes") {
        comparison = a.votes - b.votes;
      } else if (sortBy === "timestamp") {
        const dateA = new Date(a.timestamp || '').getTime();
        const dateB = new Date(b.timestamp || '').getTime();
        comparison = dateA - dateB;
      } else if (sortBy === "title") {
        comparison = a.title.localeCompare(b.title);
      }
      
      return sortOrder === "desc" ? -comparison : comparison;
    });
  };

  // Toggle sort order
  const toggleSort = (field: "votes" | "timestamp" | "title") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this feedback item?")) {
      try {
        const response = await fetch(`/api/admin/feedback/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchFeedback();
        } else {
          setError("Failed to delete item. Please try again.");
        }
      } catch (err) {
        console.error("Error deleting item:", err);
        setError("Failed to delete item. Please try again.");
      }
    }
  };

  // Export feedback to CSV
  const exportToCSV = () => {
    // Create CSV header row
    const headers = ["ID", "Title", "Details", "Votes", "Name", "Email", "Timestamp"];
    
    // Create CSV data rows
    const dataRows = feedbackItems.map(item => [
      item.id.toString(),
      `"${item.title.replace(/"/g, '""')}"`, // Escape quotes in title
      `"${item.details.replace(/"/g, '""')}"`, // Escape quotes in details
      item.votes.toString(),
      `"${item.name}"`,
      `"${item.email}"`,
      item.timestamp || ''
    ]);
    
    // Combine header and data rows
    const csvContent = [headers.join(","), ...dataRows.map(row => row.join(","))].join("\n");
    
    // Create a download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `feedback_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (isAuthenticated && feedbackItems.length === 0) {
      fetchFeedback();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    setFeedbackItems(prevItems => sortFeedback(prevItems));
  }, [sortBy, sortOrder]);

  if (!isAuthenticated) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="bg-gray-900 p-8 rounded-lg max-w-md w-full border border-gray-800">
          <h1 className="text-2xl font-bold mb-6">Admin Access</h1>
          
          {authError && (
            <div className="bg-red-900/50 border border-red-800 text-white p-4 rounded-md mb-6">
              {authError}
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

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-black to-gray-900 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <img 
              src="/images/gelatoconnect-logo-white.png" 
              alt="GelatoConnect Logo" 
              className="h-8" 
            />
            <a 
              href="/" 
              className="text-gray-400 hover:text-white transition-colors"
            >
              Back to Roadmap
            </a>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admin Feedback Dashboard</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            View, manage, and respond to user feedback for the Q4 2025 & Q1 2026 roadmap.
          </p>
          <div className="mt-6">
            <button 
              onClick={exportToCSV}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition duration-200"
            >
              Export to CSV
            </button>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Error Message */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-white px-4 py-3 rounded mb-6">
            <p>{error}</p>
          </div>
        )}
        
        {/* Loading State */}
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
            <p className="mt-4 text-gray-400">Loading feedback...</p>
          </div>
        ) : (
          <>
            {/* Sort Controls */}
            <div className="mb-6 bg-gray-900 p-4 rounded-lg border border-gray-800">
              <div className="flex flex-wrap gap-4 items-center">
                <span className="text-gray-400">Sort by:</span>
                <button 
                  className={`px-3 py-1 rounded ${sortBy === 'votes' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300'}`}
                  onClick={() => toggleSort('votes')}
                >
                  Votes {sortBy === 'votes' && (sortOrder === 'desc' ? '▼' : '▲')}
                </button>
                <button 
                  className={`px-3 py-1 rounded ${sortBy === 'timestamp' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300'}`}
                  onClick={() => toggleSort('timestamp')}
                >
                  Date {sortBy === 'timestamp' && (sortOrder === 'desc' ? '▼' : '▲')}
                </button>
                <button 
                  className={`px-3 py-1 rounded ${sortBy === 'title' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300'}`}
                  onClick={() => toggleSort('title')}
                >
                  Title {sortBy === 'title' && (sortOrder === 'desc' ? '▼' : '▲')}
                </button>
              </div>
            </div>
            
            {/* Feedback Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full bg-gray-900 rounded-lg border border-gray-800">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Votes</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Submitted By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {feedbackItems.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-10 text-center text-gray-400">
                        No feedback items available
                      </td>
                    </tr>
                  ) : (
                    feedbackItems.map(item => (
                      <tr key={item.id} className="hover:bg-gray-800">
                        <td className="px-6 py-4 whitespace-nowrap text-gray-300">{item.id}</td>
                        <td className="px-6 py-4 text-white font-medium">{item.title}</td>
                        <td className="px-6 py-4 text-gray-300">
                          <div className="max-w-xs overflow-hidden text-ellipsis">
                            {item.details.length > 100 ? `${item.details.substring(0, 100)}...` : item.details}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center font-bold text-indigo-400">{item.votes}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-300">{item.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-300">{item.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                          {new Date(item.timestamp || '').toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button 
                            onClick={() => handleDelete(item.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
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
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6 mt-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-8">
            <div className="mb-8 md:mb-0">
              <img src="/images/gelatoconnect-logo-white.png" alt="GelatoConnect Logo" className="h-8 mb-4" />
              <p className="text-sm">GelatoConnect © 2025. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}