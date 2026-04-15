import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Feedback Items Table
export const feedbackItems = pgTable("feedback_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  details: text("details").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(), // Added company field as required
  votes: integer("votes").notNull().default(0),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  feature_id: text("feature_id"), // Optional field for feature-specific feedback
});

export const insertFeedbackSchema = createInsertSchema(feedbackItems).pick({
  title: true,
  details: true,
  name: true,
  email: true,
  company: true,
  feature_id: true,
});

export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type Feedback = typeof feedbackItems.$inferSelect;

// Feature Upvotes Table
export const featureUpvotes = pgTable("feature_upvotes", {
  id: serial("id").primaryKey(),
  feature_id: text("feature_id").notNull(),
  email: text("email").notNull(),
  name: text("name").notNull(), 
  company: text("company").notNull(), // Added company field as required
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertUpvoteSchema = createInsertSchema(featureUpvotes).pick({
  feature_id: true,
  email: true,
  name: true,
  company: true,
});

export type InsertUpvote = z.infer<typeof insertUpvoteSchema>;
export type FeatureUpvote = typeof featureUpvotes.$inferSelect;

// Early Access Requests Table
export const earlyAccessRequests = pgTable("early_access_requests", {
  id: serial("id").primaryKey(),
  feature_id: text("feature_id").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(), // Added company field as required
  comments: text("comments"), // Added comments field for additional feedback
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertEarlyAccessSchema = createInsertSchema(earlyAccessRequests).pick({
  feature_id: true,
  name: true,
  email: true,
  company: true,
  comments: true,
});

export type InsertEarlyAccess = z.infer<typeof insertEarlyAccessSchema>;
export type EarlyAccess = typeof earlyAccessRequests.$inferSelect;
