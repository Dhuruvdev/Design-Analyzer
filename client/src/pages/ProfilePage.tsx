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
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered && username) {
      incrementView(username);
    }
  }, [hasEntered, username, incrementView]);

  if (isLoading) return <div className="min-h-screen bg-black" />;

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white font-mono text-center p-4">
        User not found
      </div>
    );
  }

  const {
    backgroundUrl,
    backgroundType,
    musicUrl,
    usernameColor,
    avatarUrl,
    displayName,
    usernameFont,
    usernameEffect,
    socialIconDesign,
    socialLinks,
    viewCount
  } = profile;

  const themeColor = usernameColor || "#FCD34D";

  return (
    <div className="bg-black text-white selection:bg-white/20">
      <ClickOverlay onEnter={() => setHasEntered(true)} />

      <AnimatePresence>
        {hasEntered && (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center p-6"
          >
            {/* Background */}
            <div className="fixed inset-0 z-0 bg-black">
              {backgroundUrl && (
                backgroundType === "video" || backgroundType === "gif" ? (
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover opacity-80"
                    src={backgroundUrl}
                  />
                ) : (
                  <img 
                    src={backgroundUrl} 
                    alt="" 
                    className="w-full h-full object-cover opacity-80"
                  />
                )
              )}
            </div>

            {musicUrl && (
              <SoundButton color={themeColor} musicUrl={musicUrl} />
            )}

            <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center w-full"
              >
                {avatarUrl && (
                  <div className="mb-6">
                    <img 
                      src={avatarUrl} 
                      alt={displayName} 
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl border border-white/10"
                    />
                  </div>
                )}

                <h2 
                  style={{ 
                    fontFamily: usernameFont || "inherit",
                    color: themeColor,
                    textShadow: usernameEffect === "glow" ? `0 0 15px ${themeColor}` : 
                               usernameEffect === "shadow" ? "0 4px 8px rgba(0,0,0,0.5)" : "none"
                  }}
                  className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
                >
                  {displayName}
                </h2>

                <StatusCard />

                <div className="mt-8">
                  <SocialIcons 
                    links={socialLinks} 
                    design={socialIconDesign || "pixel"} 
                    color={themeColor}
                  />
                </div>
              </motion.div>
            </div>

            <div className="fixed bottom-8 left-8 z-20">
              <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" style={{ color: themeColor }} />
                <span className="text-sm font-medium">{viewCount}</span>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
