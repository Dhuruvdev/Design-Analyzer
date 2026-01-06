import { db } from "./db";
import { profiles, type InsertProfile, type Profile } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getProfileByUsername(username: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  incrementViewCount(username: string): Promise<number>;
  updateProfile(username: string, updates: Partial<Profile>): Promise<Profile>;
}

export class DatabaseStorage implements IStorage {
  async getProfileByUsername(username: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.username, username));
    return profile;
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const [profile] = await db.insert(profiles).values(insertProfile).returning();
    return profile;
  }

  async incrementViewCount(username: string): Promise<number> {
    const [profile] = await db
      .update(profiles)
      .set({ viewCount: sql`${profiles.viewCount} + 1` })
      .where(eq(profiles.username, username))
      .returning({ viewCount: profiles.viewCount });
    return profile?.viewCount || 0;
  }

  async updateProfile(username: string, updates: Partial<Profile>): Promise<Profile> {
    const [updated] = await db
      .update(profiles)
      .set(updates)
      .where(eq(profiles.username, username))
      .returning();
      
    if (!updated) {
      throw new Error(`Profile ${username} not found`);
    }
    
    return updated as Profile;
  }
}

export const storage = new DatabaseStorage();
