import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertProfileSchema, updateProfileSchema } from "@shared/schema";

// Import stock images directly from assets for seeding
// Note: In a real app we would use the actual file paths or URLs
const BACKGROUND_IMAGE = "/attached_assets/stock_images/anime_style_sunset_l_be35d7f5.jpg";
const AVATAR_IMAGE = "/attached_assets/stock_images/anime_boy_profile_pi_7eff7798.jpg";

import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  registerObjectStorageRoutes(app);
  // Seed the profile if it doesn't exist
  try {
    const existing = await storage.getProfileByUsername("Navdeep");
    if (!existing) {
      console.log("Seeding Navdeep profile...");
      await storage.createProfile({
        username: "Navdeep",
        displayName: "Navdeep",
        // In frontend, we'll map these to the actual imported assets or public paths
        // For now, we store the filename/path
        avatarUrl: "/stock_images/anime_boy_profile_pi_7eff7798.jpg",
        backgroundUrl: "/stock_images/anime_style_sunset_l_be35d7f5.jpg",
        customStatus: "Welcome to my profile",
        socialLinks: [
          { platform: "instagram", url: "#" },
          { platform: "snapchat", url: "#" },
          { platform: "pinterest", url: "#" },
          { platform: "facebook", url: "#" },
          { platform: "reddit", url: "#" },
          { platform: "spotify", url: "#" },
          { platform: "github", url: "#" },
          { platform: "telegram", url: "#" },
          { platform: "youtube", url: "#" },
        ],
      });
    }
  } catch (err) {
    console.error("Error seeding data:", err);
  }

  app.get(api.profiles.getByUsername.path, async (req, res) => {
    const profile = await storage.getProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  });

  app.post(api.profiles.incrementView.path, async (req, res) => {
    try {
      const viewCount = await storage.incrementViewCount(req.params.username);
      res.json({ viewCount });
    } catch (err) {
      res.status(404).json({ message: 'Profile not found' });
    }
  });

  app.patch("/api/profiles/:username", async (req, res) => {
    try {
      const updates = updateProfileSchema.parse(req.body);
      const profile = await storage.updateProfile(req.params.username, updates as any);
      res.json(profile);
    } catch (err) {
      res.status(400).json({ message: err instanceof Error ? err.message : "Update failed" });
    }
  });

  return httpServer;
}
