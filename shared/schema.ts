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
  // New CMS fields
  usernameFont: text("username_font").default("sans-serif"),
  usernameColor: text("username_color").default("#FCD34D"),
  usernameEffect: text("username_effect").default("glow"),
  backgroundType: text("background_type").default("image"), // "image", "video", "gif"
  socialIconDesign: text("social_icon_design").default("pixel"), // "pixel", "standard", "minimal"
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProfileSchema = createInsertSchema(profiles).omit({ 
  id: true, 
  viewCount: true,
  createdAt: true
});

export const updateProfileSchema = insertProfileSchema.partial();

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type UpdateProfile = z.infer<typeof updateProfileSchema>;
export type SocialLink = { platform: string; url: string };
