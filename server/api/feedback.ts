import { Request, Response } from "express";
import { db } from "../db";
import { 
  feedbackItems, insertFeedbackSchema, 
  featureUpvotes, insertUpvoteSchema,
  earlyAccessRequests, insertEarlyAccessSchema
} from "../../shared/schema";
import { eq, and, sql } from "drizzle-orm";
import { z } from "zod";

// Get all feedback items
export async function getAllFeedback(_req: Request, res: Response) {
  try {
    const items = await db.select().from(feedbackItems).orderBy(feedbackItems.votes);
    return res.status(200).json(items);
  } catch (error) {
    console.error("Error getting feedback items:", error);
    return res.status(500).json({ error: "Failed to get feedback items" });
  }
}

// Get a single feedback item by ID
export async function getFeedbackById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: "Feedback ID is required" });
    }
    
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return res.status(400).json({ error: "Invalid feedback ID format" });
    }
    
    const item = await db.select().from(feedbackItems).where(eq(feedbackItems.id, numericId));
    
    if (!item || item.length === 0) {
      return res.status(404).json({ error: "Feedback item not found" });
    }
    
    return res.status(200).json(item[0]);
  } catch (error) {
    console.error("Error getting feedback item:", error);
    return res.status(500).json({ error: "Failed to get feedback item" });
  }
}

// Add a new feedback item
export async function addFeedback(req: Request, res: Response) {
  try {
    // Validate input
    const validatedData = insertFeedbackSchema.parse(req.body);
    
    // Check if this is feature-specific feedback or a community suggestion
    const isFeatureFeedback = validatedData.feature_id && 
                             validatedData.feature_id !== 'other' && 
                             !validatedData.title.startsWith('Suggestion:');
    
    // For feature-specific feedback, prefix the title to make it clear
    if (isFeatureFeedback && !validatedData.title.includes('Feedback for')) {
      validatedData.title = `Feedback for ${validatedData.title}`;
    }
    
    // No longer prefix community suggestions with "Suggestion:"
    // The title should be preserved exactly as entered by the user
    
    // Insert feedback with initial vote of 1 (from the creator)
    const [newFeedback] = await db
      .insert(feedbackItems)
      .values({ ...validatedData, votes: 1 })
      .returning();
    
    return res.status(201).json(newFeedback);
  } catch (error) {
    console.error("Error adding feedback:", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(500).json({ error: "Failed to add feedback" });
  }
}

// Upvote a feedback item
export async function upvoteFeedback(req: Request, res: Response) {
  try {
    const feedbackId = parseInt(req.params.id);
    const { email, name, company } = req.body;
    
    if (!email || !name || !company) {
      return res.status(400).json({ error: "Email, name, and company are required" });
    }
    
    // Check if user has already upvoted this feedback
    const existingUpvote = await db
      .select()
      .from(featureUpvotes)
      .where(
        and(
          eq(featureUpvotes.feature_id, `feedback-${feedbackId}`),
          eq(featureUpvotes.email, email)
        )
      );
    
    if (existingUpvote.length > 0) {
      return res.status(400).json({ error: "You have already upvoted this feedback" });
    }
    
    // Record the upvote
    await db.insert(featureUpvotes).values({
      feature_id: `feedback-${feedbackId}`,
      email,
      name,
      company
    });
    
    // Increment the vote count
    await db
      .update(feedbackItems)
      .set({ votes: sql`${feedbackItems.votes} + 1` })
      .where(eq(feedbackItems.id, feedbackId));
    
    // Get the updated feedback item
    const [updatedFeedback] = await db
      .select()
      .from(feedbackItems)
      .where(eq(feedbackItems.id, feedbackId));
    
    return res.status(200).json(updatedFeedback);
  } catch (error) {
    console.error("Error upvoting feedback:", error);
    return res.status(500).json({ error: "Failed to upvote feedback" });
  }
}

// Get upvote counts for all features
export async function getFeatureUpvoteCounts(_req: Request, res: Response) {
  try {
    // Count upvotes grouped by feature_id
    const counts = await db
      .select({
        feature_id: featureUpvotes.feature_id,
        count: sql<number>`count(*)`.as('count')
      })
      .from(featureUpvotes)
      .groupBy(featureUpvotes.feature_id);
    
    // Convert to a map of feature_id -> count
    const upvoteCounts: Record<string, number> = {};
    counts.forEach(item => {
      upvoteCounts[item.feature_id] = item.count;
    });
    
    return res.status(200).json(upvoteCounts);
  } catch (error) {
    console.error("Error getting upvote counts:", error);
    return res.status(500).json({ error: "Failed to get upvote counts" });
  }
}

// Get user upvoted features
export async function getUserUpvotedFeatures(req: Request, res: Response) {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    
    // Get all features upvoted by this user
    const userUpvotes = await db
      .select({
        feature_id: featureUpvotes.feature_id
      })
      .from(featureUpvotes)
      .where(eq(featureUpvotes.email, email as string));
    
    // Convert to array of feature_ids
    const upvotedFeatureIds = userUpvotes.map(item => item.feature_id);
    
    return res.status(200).json({ upvotedFeatures: upvotedFeatureIds });
  } catch (error) {
    console.error("Error getting user upvoted features:", error);
    return res.status(500).json({ error: "Failed to get user upvoted features" });
  }
}

// Upvote a feature
export async function upvoteFeature(req: Request, res: Response) {
  try {
    const { feature_id, email, name, company } = req.body;
    
    if (!feature_id || !email || !name || !company) {
      return res.status(400).json({ 
        error: "Feature ID, email, name, and company are required" 
      });
    }
    
    // Check if user has already upvoted this feature
    const existingUpvote = await db
      .select()
      .from(featureUpvotes)
      .where(
        and(
          eq(featureUpvotes.feature_id, feature_id),
          eq(featureUpvotes.email, email)
        )
      );
    
    if (existingUpvote.length > 0) {
      return res.status(400).json({ error: "You have already upvoted this feature" });
    }
    
    // Record the upvote
    await db.insert(featureUpvotes).values({
      feature_id,
      email,
      name,
      company
    });
    
    // Get the updated count
    const [{ count }] = await db
      .select({
        count: sql<number>`count(*)`.as('count')
      })
      .from(featureUpvotes)
      .where(eq(featureUpvotes.feature_id, feature_id));
    
    return res.status(200).json({ feature_id, count });
  } catch (error) {
    console.error("Error upvoting feature:", error);
    return res.status(500).json({ error: "Failed to upvote feature" });
  }
}

// Remove an upvote for a feature
export async function removeUpvote(req: Request, res: Response) {
  try {
    const { feature_id, email } = req.body;
    
    if (!feature_id || !email) {
      return res.status(400).json({ 
        error: "Feature ID and email are required" 
      });
    }
    
    // Check if upvote exists
    const existingUpvote = await db
      .select()
      .from(featureUpvotes)
      .where(
        and(
          eq(featureUpvotes.feature_id, feature_id),
          eq(featureUpvotes.email, email)
        )
      );
    
    if (existingUpvote.length === 0) {
      return res.status(404).json({ error: "Upvote not found" });
    }
    
    // Remove the upvote
    await db.delete(featureUpvotes)
      .where(
        and(
          eq(featureUpvotes.feature_id, feature_id),
          eq(featureUpvotes.email, email)
        )
      );
    
    // Get the updated count
    const [{ count }] = await db
      .select({
        count: sql<number>`count(*)`.as('count')
      })
      .from(featureUpvotes)
      .where(eq(featureUpvotes.feature_id, feature_id));
    
    return res.status(200).json({ feature_id, count });
  } catch (error) {
    console.error("Error removing upvote:", error);
    return res.status(500).json({ error: "Failed to remove upvote" });
  }
}

// Request early access to a feature
export async function requestEarlyAccess(req: Request, res: Response) {
  try {
    const validatedData = insertEarlyAccessSchema.parse(req.body);
    
    // Check if user has already requested early access
    const existingRequest = await db
      .select()
      .from(earlyAccessRequests)
      .where(
        and(
          eq(earlyAccessRequests.feature_id, validatedData.feature_id),
          eq(earlyAccessRequests.email, validatedData.email)
        )
      );
    
    if (existingRequest.length > 0) {
      return res.status(400).json({ 
        error: "You have already requested early access to this feature" 
      });
    }
    
    // Record the early access request
    const [newRequest] = await db
      .insert(earlyAccessRequests)
      .values(validatedData)
      .returning();
    
    return res.status(201).json(newRequest);
  } catch (error) {
    console.error("Error requesting early access:", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(500).json({ error: "Failed to request early access" });
  }
}

// Check if user has upvoted a feature
export async function hasUpvotedFeature(req: Request, res: Response) {
  try {
    const { feature_id, email } = req.query;
    
    if (!feature_id || !email) {
      return res.status(400).json({ error: "Feature ID and email are required" });
    }
    
    const existingUpvote = await db
      .select()
      .from(featureUpvotes)
      .where(
        and(
          eq(featureUpvotes.feature_id, feature_id as string),
          eq(featureUpvotes.email, email as string)
        )
      );
    
    return res.status(200).json({ hasUpvoted: existingUpvote.length > 0 });
  } catch (error) {
    console.error("Error checking upvote status:", error);
    return res.status(500).json({ error: "Failed to check upvote status" });
  }
}

// Get all early access requests
export async function getEarlyAccessRequests(_req: Request, res: Response) {
  try {
    const requests = await db.select().from(earlyAccessRequests);
    return res.status(200).json(requests);
  } catch (error) {
    console.error("Error getting early access requests:", error);
    return res.status(500).json({ error: "Failed to get early access requests" });
  }
}