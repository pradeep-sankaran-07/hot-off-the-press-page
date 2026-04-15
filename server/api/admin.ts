import { Request, Response } from 'express';
import { db } from '../db';
import { feedbackItems, featureUpvotes, earlyAccessRequests } from '../../shared/schema';
import { eq, sql, and, or } from 'drizzle-orm';

// Fetch all community feedback items
export async function getAllFeedback(_req: Request, res: Response) {
  try {
    const feedbackData = await db.select().from(feedbackItems)
      .orderBy(feedbackItems.id);
    res.json(feedbackData);
  } catch (error) {
    console.error("Error fetching feedback:", error);
    res.status(500).json({ error: "Failed to fetch feedback data" });
  }
}

// Fetch feedback items - either general community feedback or feature-specific feedback
export async function getAdminFeedback(req: Request, res: Response) {
  const endpoint = req.path;
  
  try {
    let feedbackData;
    
    // Check which endpoint was called to determine if we want feature-specific feedback
    if (endpoint.includes('feature-feedback')) {
      // Get only feature-specific feedback - must have feature_id and feature_id must not be 'other'
      // Also, only get feedback submitted through the Modal for specific features (title starts with "Feedback for")
      feedbackData = await db.select().from(feedbackItems)
        .where(
          and(
            // Must have a feature_id
            sql`${feedbackItems.feature_id} IS NOT NULL`,
            // Feature_id must not be 'other' to be considered feature-specific
            sql`${feedbackItems.feature_id} != 'other'`,
            // Must be feedback for a specific feature (comes from the Share Feedback button)
            sql`${feedbackItems.title} LIKE 'Feedback for%'`
          )
        )
        .orderBy(feedbackItems.id);
    } else {
      // Get only community suggestions (submissions from the community feedback page)
      // These should be either submissions with no feature_id or feature_id is 'other'
      // and also should NOT start with "Feedback for" to exclude feature-specific feedback
      feedbackData = await db.select().from(feedbackItems)
        .where(
          and(
            // Either (no feature_id) OR (feature_id is 'other')
            or(
              sql`${feedbackItems.feature_id} IS NULL`,
              sql`${feedbackItems.feature_id} = 'other'`
            ),
            // AND title should NOT start with "Feedback for" to ensure separation from feature feedback
            sql`${feedbackItems.title} NOT LIKE 'Feedback for%'`
          )
        )
        .orderBy(feedbackItems.id);
    }
    
    res.json(feedbackData);
  } catch (error) {
    console.error("Error fetching feedback:", error);
    res.status(500).json({ error: "Failed to fetch feedback data" });
  }
}

// Fetch all feature upvotes
export async function getAllFeatureUpvotes(_req: Request, res: Response) {
  try {
    const upvoteData = await db.select().from(featureUpvotes);
    res.json(upvoteData);
  } catch (error) {
    console.error("Error fetching feature upvotes:", error);
    res.status(500).json({ error: "Failed to fetch feature upvote data" });
  }
}

// Fetch all early access requests
export async function getAllEarlyAccessRequests(_req: Request, res: Response) {
  try {
    const earlyAccessData = await db.select().from(earlyAccessRequests).orderBy(earlyAccessRequests.id);
    res.json(earlyAccessData);
  } catch (error) {
    console.error("Error fetching early access requests:", error);
    res.status(500).json({ error: "Failed to fetch early access request data" });
  }
}

// Delete a feedback item by ID
export async function deleteFeedback(req: Request, res: Response) {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ error: "ID is required" });
  }
  
  try {
    const numericId = parseInt(id);
    await db.delete(feedbackItems).where(eq(feedbackItems.id, numericId));
    res.status(200).json({ message: "Feedback item deleted successfully" });
  } catch (error) {
    console.error("Error deleting feedback:", error);
    res.status(500).json({ error: "Failed to delete feedback item" });
  }
}

// Delete a feature upvote by ID or compound ID (feature_id-email)
export async function deleteFeatureUpvote(req: Request, res: Response) {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ error: "ID is required" });
  }
  
  try {
    // Check if id is numeric (direct database id) or composite (feature_id-email)
    if (!isNaN(Number(id))) {
      // If numeric id, delete by id
      const numericId = Number(id);
      await db.delete(featureUpvotes)
        .where(eq(featureUpvotes.id, numericId));
    } else {
      // Split the compound ID into feature_id and email
      const [featureId, email] = id.split('-');
      
      if (!featureId || !email) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      // For combined conditions with delete, we need to use and() operator instead of chaining
      const { and } = await import('drizzle-orm');
      
      await db.delete(featureUpvotes)
        .where(and(
          eq(featureUpvotes.feature_id, featureId),
          eq(featureUpvotes.email, email)
        ));
    }
      
    res.status(200).json({ message: "Feature upvote deleted successfully" });
  } catch (error) {
    console.error("Error deleting feature upvote:", error);
    res.status(500).json({ error: "Failed to delete feature upvote" });
  }
}

// Delete an early access request by ID
export async function deleteEarlyAccessRequest(req: Request, res: Response) {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ error: "ID is required" });
  }
  
  try {
    const numericId = parseInt(id);
    await db.delete(earlyAccessRequests).where(eq(earlyAccessRequests.id, numericId));
    res.status(200).json({ message: "Early access request deleted successfully" });
  } catch (error) {
    console.error("Error deleting early access request:", error);
    res.status(500).json({ error: "Failed to delete early access request" });
  }
}

// Export data to CSV format for download
export async function exportToCSV(_req: Request, res: Response) {
  try {
    // Fetch all data
    const feedbackData = await db.select().from(feedbackItems);
    const upvoteData = await db.select().from(featureUpvotes);
    const earlyAccessData = await db.select().from(earlyAccessRequests);
    
    // Function to convert array of objects to CSV
    const objectsToCSV = (data: any[], headers: string[]) => {
      // Header row
      let csv = headers.join(',') + '\n';
      
      // Data rows
      data.forEach(item => {
        const row = headers.map(header => {
          const value = item[header];
          // Handle values that might contain commas
          if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        });
        csv += row.join(',') + '\n';
      });
      
      return csv;
    };
    
    // Create separate CSV sections
    const feedbackCSV = objectsToCSV(
      feedbackData, 
      ['id', 'title', 'details', 'name', 'email', 'company', 'votes', 'timestamp', 'feature_id']
    );
    
    const upvotesCSV = objectsToCSV(
      upvoteData,
      ['feature_id', 'name', 'email', 'company', 'timestamp']
    );
    
    const earlyAccessCSV = objectsToCSV(
      earlyAccessData,
      ['id', 'feature_id', 'name', 'email', 'company', 'timestamp']
    );
    
    // Combine into a single CSV file with sections
    const combinedCSV = 
      '# FEEDBACK ITEMS\n' + feedbackCSV + '\n' +
      '# FEATURE UPVOTES\n' + upvotesCSV + '\n' +
      '# EARLY ACCESS REQUESTS\n' + earlyAccessCSV;
    
    // Set headers for file download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=gelatoconnect_feedback_export.csv');
    
    // Send the CSV data
    res.send(combinedCSV);
  } catch (error) {
    console.error("Error exporting data to CSV:", error);
    res.status(500).json({ error: "Failed to export data" });
  }
}