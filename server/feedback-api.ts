import { Request, Response } from 'express';
import { db } from './db';

// Types
export interface FeedbackItem {
  id: number;
  title: string;
  details: string;
  name: string;
  email: string;
  votes: number;
  timestamp: string;
}

export interface EarlyAccessRequest {
  id?: number;
  feature_id: string;
  name: string;
  email: string;
  timestamp?: string;
}

export interface FeatureUpvote {
  feature_id: string;
  email: string;
}

// Get all feedback items
export async function getAllFeedback(_req: Request, res: Response) {
  try {
    const result = await db.query(
      'SELECT * FROM feedback_items ORDER BY votes DESC, timestamp DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback items' });
  }
}

// Get a single feedback item by ID
export async function getFeedbackById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Feedback ID is required' });
    }
    
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return res.status(400).json({ error: 'Invalid feedback ID format' });
    }
    
    const result = await db.query(
      'SELECT * FROM feedback_items WHERE id = $1',
      [numericId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Feedback item not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching feedback item:', error);
    res.status(500).json({ error: 'Failed to fetch feedback item' });
  }
}

// Add a new feedback item
export async function addFeedback(req: Request, res: Response) {
  try {
    const { title, details, name, email } = req.body;
    
    // Validate required fields
    if (!title || !details || !name || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Insert into database
    const result = await db.query(
      'INSERT INTO feedback_items (title, details, name, email) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, details, name, email]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding feedback:', error);
    res.status(500).json({ error: 'Failed to add feedback' });
  }
}

// Upvote a feedback item
export async function upvoteFeedbackItem(req: Request, res: Response) {
  try {
    const feedbackId = parseInt(req.params.id);
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    
    // Check if user has already voted for this item
    const checkResult = await db.query(
      'SELECT * FROM feedback_votes WHERE feedback_id = $1 AND email = $2',
      [feedbackId, email]
    );
    
    if (checkResult.rows.length > 0) {
      return res.status(400).json({ error: 'You have already voted for this item' });
    }
    
    // Update votes count
    await db.query(
      'UPDATE feedback_items SET votes = votes + 1 WHERE id = $1',
      [feedbackId]
    );
    
    // Record the vote
    await db.query(
      'INSERT INTO feedback_votes (feedback_id, email) VALUES ($1, $2)',
      [feedbackId, email]
    );
    
    // Get updated item
    const result = await db.query(
      'SELECT * FROM feedback_items WHERE id = $1',
      [feedbackId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Feedback item not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error upvoting feedback:', error);
    res.status(500).json({ error: 'Failed to upvote feedback' });
  }
}

// Get all feature upvote counts
export async function getFeatureUpvoteCounts(_req: Request, res: Response) {
  try {
    const result = await db.query(
      'SELECT * FROM feature_upvote_counts'
    );
    
    // Convert to object with feature_id as key
    const counts: Record<string, number> = {};
    result.rows.forEach((row: any) => {
      counts[row.feature_id] = row.count;
    });
    
    res.json(counts);
  } catch (error) {
    console.error('Error fetching upvote counts:', error);
    res.status(500).json({ error: 'Failed to fetch upvote counts' });
  }
}

// Upvote a feature
export async function upvoteFeature(req: Request, res: Response) {
  try {
    const { feature_id, email } = req.body;
    
    if (!feature_id || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Begin transaction
    await db.query('BEGIN');
    
    try {
      // Try to insert the upvote
      await db.query(
        'INSERT INTO feature_upvotes (feature_id, email) VALUES ($1, $2)',
        [feature_id, email]
      );
      
      // Update or insert the count
      await db.query(`
        INSERT INTO feature_upvote_counts (feature_id, count)
        VALUES ($1, 1)
        ON CONFLICT (feature_id)
        DO UPDATE SET count = feature_upvote_counts.count + 1
      `, [feature_id]);
      
      // Commit transaction
      await db.query('COMMIT');
      
      // Get the updated count
      const countResult = await db.query(
        'SELECT count FROM feature_upvote_counts WHERE feature_id = $1',
        [feature_id]
      );
      
      res.json({ 
        feature_id,
        count: countResult.rows[0]?.count || 1
      });
    } catch (error) {
      // Rollback transaction
      await db.query('ROLLBACK');
      
      // Check if error is a duplicate key violation
      if ((error as any).code === '23505') {
        return res.status(400).json({ error: 'You have already upvoted this feature' });
      }
      
      throw error;
    }
  } catch (error) {
    console.error('Error upvoting feature:', error);
    res.status(500).json({ error: 'Failed to upvote feature' });
  }
}

// Request early access to a feature
export async function requestEarlyAccess(req: Request, res: Response) {
  try {
    const { feature_id, name, email } = req.body;
    
    if (!feature_id || !name || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Insert early access request
    const result = await db.query(
      'INSERT INTO early_access_requests (feature_id, name, email) VALUES ($1, $2, $3) RETURNING *',
      [feature_id, name, email]
    ).catch(error => {
      // Check if error is a duplicate key violation
      if ((error as any).code === '23505') {
        throw new Error('You have already requested early access to this feature');
      }
      throw error;
    });
    
    // Attempt to upvote the feature as well
    try {
      await upvoteFeatureInternal(feature_id, email);
    } catch (error) {
      // Ignore duplicate upvote errors
      console.log('Note: User already upvoted this feature');
    }
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error requesting early access:', error);
    const message = error instanceof Error ? error.message : 'Failed to request early access';
    res.status(500).json({ error: message });
  }
}

// Internal function to upvote a feature
async function upvoteFeatureInternal(feature_id: string, email: string) {
  try {
    // Begin transaction
    await db.query('BEGIN');
    
    // Try to insert the upvote
    await db.query(
      'INSERT INTO feature_upvotes (feature_id, email) VALUES ($1, $2)',
      [feature_id, email]
    );
    
    // Update or insert the count
    await db.query(`
      INSERT INTO feature_upvote_counts (feature_id, count)
      VALUES ($1, 1)
      ON CONFLICT (feature_id)
      DO UPDATE SET count = feature_upvote_counts.count + 1
    `, [feature_id]);
    
    // Commit transaction
    await db.query('COMMIT');
  } catch (error) {
    // Rollback transaction
    await db.query('ROLLBACK');
    throw error;
  }
}

// Get all early access requests
export async function getEarlyAccessRequests(_req: Request, res: Response) {
  try {
    const result = await db.query(
      'SELECT * FROM early_access_requests ORDER BY timestamp DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching early access requests:', error);
    res.status(500).json({ error: 'Failed to fetch early access requests' });
  }
}