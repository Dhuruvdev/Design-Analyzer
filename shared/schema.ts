import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  displayName: text("display_name").notNull(),
  avatarUrl: text("avatar_url").notNull(),
  backgroundUrl: text("background_url").notNull(),
  socialLinks: jsonb("social_links").$type<{ platform: string; url: string }[]>().notNull(),
  viewCount: integer("view_count").default(0),
  customStatus: text("custom_status"),
  musicUrl: text("music_url"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProfileSchema = createInsertSchema(profiles).omit({ 
  id: true, 
  viewCount: true,
  createdAt: true
});

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type SocialLink = { platform: string; url: string };
