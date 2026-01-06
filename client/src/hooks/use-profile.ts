import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { UpdateProfile, Profile } from "@shared/schema";

// Hook to fetch profile by username
export function useProfile(username: string) {
  return useQuery<Profile | null>({
    queryKey: [api.profiles.getByUsername.path, username],
    queryFn: async () => {
      const url = buildUrl(api.profiles.getByUsername.path, { username });
      const res = await fetch(url);
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch profile");
      
      return api.profiles.getByUsername.responses[200].parse(await res.json()) as Profile;
    },
    // Default data for the specific "Navdeep" user if API is empty/not ready
    initialData: username === "Navdeep" ? {
      id: 1,
      username: "Navdeep",
      displayName: "Navdeep",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop", // Stock avatar
      backgroundUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2568&auto=format&fit=crop", // Sunset anime style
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
      viewCount: 8,
      customStatus: "User Not found",
      musicUrl: "",
      bio: null,
      usernameFont: "sans-serif",
      usernameColor: "#FCD34D",
      usernameEffect: "glow",
      backgroundType: "image",
      socialIconDesign: "pixel",
      createdAt: new Date(),
    } as Profile : undefined
  });
}

// Hook to increment view count
export function useIncrementView() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (username: string) => {
      const url = buildUrl(api.profiles.incrementView.path, { username });
      const res = await fetch(url, { method: api.profiles.incrementView.method });
      
      if (!res.ok) throw new Error("Failed to increment view");
      return api.profiles.incrementView.responses[200].parse(await res.json());
    },
    onSuccess: (_, username) => {
      queryClient.invalidateQueries({ queryKey: [api.profiles.getByUsername.path, username] });
    },
  });
}

// Hook to update profile
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ username, updates }: { username: string; updates: UpdateProfile }) => {
      const res = await fetch(`/api/profiles/${username}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      
      if (!res.ok) throw new Error("Failed to update profile");
      return await res.json();
    },
    onSuccess: (_, { username }) => {
      queryClient.invalidateQueries({ queryKey: [api.profiles.getByUsername.path, username] });
    },
  });
}
