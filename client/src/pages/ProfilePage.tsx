import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { useProfile, useIncrementView } from "@/hooks/use-profile";
import { ClickOverlay } from "@/components/ClickOverlay";
import { SocialIcons } from "@/components/SocialIcons";
import { StatusCard } from "@/components/StatusCard";
import { SoundButton } from "@/components/SoundButton";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";

export default function ProfilePage() {
  const [, params] = useRoute("/:username");
  const username = params?.username || "Navdeep"; 
  
  const { data: profile, isLoading } = useProfile(username);
  const { mutate: incrementView } = useIncrementView();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (entered && username) {
      incrementView(username);
    }
  }, [entered, username, incrementView]);

  if (isLoading) {
    return <div className="min-h-screen bg-black" />;
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white font-mono">
        Profile not found
      </div>
    );
  }

  return (
    <div className="bg-black text-white selection:bg-[#FCD34D]/30 selection:text-[#FCD34D]">
      <ClickOverlay onEnter={() => setEntered(true)} />

      <AnimatePresence>
        {entered && (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center p-6"
          >
            {/* Background Layer */}
            <div className="fixed inset-0 z-0 bg-black">
              {profile.backgroundUrl ? (
                profile.backgroundType === "video" || profile.backgroundType === "gif" ? (
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover opacity-80"
                    src={profile.backgroundUrl}
                  />
                ) : (
                  <img 
                    src={profile.backgroundUrl} 
                    alt="Background" 
                    className="w-full h-full object-cover opacity-80"
                  />
                )
              ) : null}
            </div>

            {profile.musicUrl !== undefined && profile.musicUrl !== null && profile.musicUrl !== "" && (
              <SoundButton color={profile.usernameColor || "#FCD34D"} musicUrl={profile.musicUrl} />
            )}

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
              
              {/* Central Profile Area */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col items-center w-full"
              >
                {/* Profile Picture */}
                {profile.avatarUrl && (
                  <div className="relative mb-4">
                    <img 
                      src={profile.avatarUrl} 
                      alt={profile.displayName} 
                      className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover shadow-2xl border-2 border-white/10"
                    />
                  </div>
                )}

                {/* Display Name */}
                <h2 
                  style={{ 
                    fontFamily: profile.usernameFont || "inherit",
                    color: profile.usernameColor || "#FCD34D",
                    textShadow: profile.usernameEffect === "glow" ? `0 0 15px ${profile.usernameColor || "#FCD34D"}` : 
                               profile.usernameEffect === "shadow" ? "0 4px 4px rgba(0,0,0,0.5)" : "none"
                  }}
                  className="text-4xl md:text-5xl font-semibold tracking-tight mb-8"
                >
                  {profile.displayName}
                </h2>

                {/* Status Card */}
                <StatusCard />

                {/* Social Icons */}
                <div className="mt-6">
                  <SocialIcons 
                    links={profile.socialLinks} 
                    design={profile.socialIconDesign || "pixel"} 
                    color={profile.usernameColor || "#FCD34D"}
                  />
                </div>

              </motion.div>
            </div>

            {/* View Count - Bottom Left */}
            <div className="fixed bottom-10 left-10 z-20">
              <div className="flex items-center gap-2 px-2 py-1 opacity-60">
                <Eye className="w-4 h-4" style={{ color: profile.usernameColor || "#FCD34D" }} />
                <span className="text-sm font-medium text-white/90">{profile.viewCount}</span>
              </div>
            </div>

          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
