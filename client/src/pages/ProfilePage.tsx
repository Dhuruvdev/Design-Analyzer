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
            {/* Background Image Layer */}
            <div className="fixed inset-0 z-0">
              <img 
                src={profile.backgroundUrl} 
                alt="Background" 
                className="w-full h-full object-cover opacity-50 grayscale-[20%]" 
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            <SoundButton />

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
              
              {/* Giant Background Text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[130%] pointer-events-none select-none w-full">
                <h1 className="text-[12rem] md:text-[18rem] font-black text-[#FCD34D] opacity-[0.12] leading-none tracking-tighter">
                  NLAL
                </h1>
              </div>

              {/* Central Profile Area */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col items-center w-full"
              >
                {/* Profile Picture */}
                <div className="relative mb-6">
                  <img 
                    src={profile.avatarUrl} 
                    alt={profile.displayName} 
                    className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover border-[4px] border-white/10 shadow-2xl"
                  />
                </div>

                {/* Display Name */}
                <h2 className="text-5xl md:text-6xl font-bold text-[#FCD34D] tracking-tight drop-shadow-2xl">
                  {profile.displayName}
                </h2>

                {/* Status Card */}
                <StatusCard />

                {/* Social Icons */}
                <SocialIcons links={profile.socialLinks} />

              </motion.div>
            </div>

            {/* View Count - Bottom Left */}
            <div className="fixed bottom-10 left-10 z-20">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <Eye className="w-5 h-5 text-[#FCD34D]" />
                <span className="text-sm font-bold text-white/90">{profile.viewCount}</span>
              </div>
            </div>

          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
