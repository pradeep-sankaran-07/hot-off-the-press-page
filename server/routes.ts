import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendEmail } from "./sendgrid";
import { saveFeedback, getAllFeedback } from "./feedback-storage";
import {
  getAllFeedback as getFeedbackItems,
  getFeedbackById,
  addFeedback,
  upvoteFeedback,
  getFeatureUpvoteCounts,
  upvoteFeature,
  removeUpvote,
  requestEarlyAccess,
  getEarlyAccessRequests,
  hasUpvotedFeature,
  getUserUpvotedFeatures
} from "./api/feedback";
import {
  getAllFeedback as getAdminFeedback,
  getAllFeatureUpvotes,
  getAllEarlyAccessRequests,
  deleteFeedback,
  deleteFeatureUpvote,
  deleteEarlyAccessRequest,
  exportToCSV
} from "./api/admin";

export async function registerRoutes(app: Express): Promise<Server> {
  // Original feedback endpoint (for compatibility)
  app.post("/api/feedback", async (req: Request, res: Response) => {
    try {
      const { name, email, feedback } = req.body;
      
      if (!name || !email || !feedback) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      // Save to local storage first (this always happens)
      const saved = saveFeedback({ name, email, feedback });
      
      if (!saved) {
        console.error('Failed to save feedback locally');
        return res.status(500).json({ error: "Failed to save feedback" });
      }
      
      console.log('Feedback saved locally successfully');
      
      // Try to send email via SendGrid 
      try {
        const emailSent = await sendEmail({
          to: "pradeep@gelato.com",
          from: "roadmap@gelatoconnect.com", // Replace with your verified sender
          subject: "GelatoConnect Roadmap Feedback",
          html: `
            <h2>New Feedback for GelatoConnect Roadmap</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Feedback:</strong><br>${feedback.replace(/\n/g, '<br>')}</p>
          `,
        });
        
        if (emailSent) {
          console.log('Feedback email sent successfully');
        } else {
          console.log('Email delivery unavailable, but feedback was saved locally');
        }
      } catch (emailError) {
        console.error('Error sending email, but feedback was saved:', emailError);
      }
      
      // Always return success as long as the feedback was saved locally
      return res.status(200).json({ 
        message: "Feedback submitted successfully"
      });
    } catch (error) {
      console.error("Error processing feedback:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get all saved feedback (admin endpoint)
  app.get("/api/feedback", async (_req: Request, res: Response) => {
    try {
      const allFeedback = getAllFeedback();
      return res.status(200).json(allFeedback);
    } catch (error) {
      console.error("Error retrieving feedback:", error);
      return res.status(500).json({ error: "Failed to retrieve feedback" });
    }
  });

  // New database-backed feedback API endpoints
  app.get("/api/feedback/items", getFeedbackItems);
  app.get("/api/feedback/items/:id", getFeedbackById);
  app.post("/api/feedback/items", addFeedback);
  app.post("/api/feedback/items/:id/upvote", upvoteFeedback);
  
  // Feature upvote endpoints
  app.get("/api/features/upvotes", getFeatureUpvoteCounts);
  app.post("/api/features/upvote", upvoteFeature);
  app.post("/api/features/remove-upvote", removeUpvote);
  app.get("/api/features/has-upvoted", hasUpvotedFeature);
  app.get("/api/features/user-upvotes", getUserUpvotedFeatures);
  
  // Early access endpoints
  app.get("/api/early-access", getEarlyAccessRequests);
  app.post("/api/early-access", requestEarlyAccess);
  
  // Admin authentication endpoint
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "gelato2025";
  
  app.post("/api/admin/login", (req: Request, res: Response) => {
    try {
      const { password } = req.body;
      
      if (!password) {
        return res.status(400).json({ error: "Password is required" });
      }
      
      if (password === ADMIN_PASSWORD) {
        return res.status(200).json({ 
          success: true, 
          message: "Login successful" 
        });
      } else {
        return res.status(401).json({ 
          success: false, 
          error: "Invalid password" 
        });
      }
    } catch (error) {
      console.error("Admin login error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Admin dashboard endpoints
  app.get("/api/admin/feedback", getAdminFeedback);
  app.get("/api/admin/feature-upvotes", getAllFeatureUpvotes);
  app.get("/api/admin/early-access", getAllEarlyAccessRequests);
  app.get("/api/admin/feature-feedback", getAdminFeedback); // For feature-specific feedback
  app.delete("/api/admin/feedback/:id", deleteFeedback);
  app.delete("/api/admin/feature-upvotes/:id", deleteFeatureUpvote);
  app.delete("/api/admin/early-access/:id", deleteEarlyAccessRequest);
  app.delete("/api/admin/feature-feedback/:id", deleteFeedback); // Handle deletion through the same handler
  app.get("/api/admin/export-csv", exportToCSV);

  const httpServer = createServer(app);

  return httpServer;
}
