import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  fullName: text("full_name").notNull(),
  bloodType: text("blood_type"),
  phone: text("phone"),
});

export const bloodDonations = pgTable("blood_donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  bloodType: text("blood_type").notNull(),
  donationDate: timestamp("donation_date").notNull(),
  location: text("location").notNull(),
  status: text("status").notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  goalAmount: integer("goal_amount").notNull(),
  currentAmount: integer("current_amount").notNull().default(0),
  category: text("category").notNull(),
  status: text("status").notNull(),
});

export const equipmentRequests = pgTable("equipment_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  equipmentName: text("equipment_name").notNull(),
  quantity: integer("quantity").notNull(),
  urgency: text("urgency").notNull(),
  status: text("status").notNull(),
});

export const stories = pgTable("stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  storyType: text("story_type").notNull(),
  imageUrl: text("image_url"),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertBloodDonationSchema = createInsertSchema(bloodDonations).omit({ id: true });
export const insertCampaignSchema = createInsertSchema(campaigns).omit({ id: true });
export const insertEquipmentRequestSchema = createInsertSchema(equipmentRequests).omit({ id: true });
export const insertStorySchema = createInsertSchema(stories).omit({ id: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type BloodDonation = typeof bloodDonations.$inferSelect;
export type Campaign = typeof campaigns.$inferSelect;
export type EquipmentRequest = typeof equipmentRequests.$inferSelect;
export type Story = typeof stories.$inferSelect;
