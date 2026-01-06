import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { useProfile, useIncrementView } from "@/hooks/use-profile";
import { ClickOverlay } from "@/components/ClickOverlay";
import { SocialIcons } from "@/components/SocialIcons";
import { StatusCard } from "@/components/StatusCard";
import { SoundButton } from "@/components/SoundButton";
import { motion } from "framer-motion";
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
    <>
      <ClickOverlay onEnter={() => setEntered(true)} />

      <main className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-center text-center">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={profile.backgroundUrl} 
            alt="Background" 
            className="w-full h-full object-cover opacity-80" 
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <SoundButton />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center">
          
          {/* Top Header Text - "NLAL" */}
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            className="absolute top-[-120px] md:top-[-180px] text-[10rem] md:text-[15rem] font-black text-[#FCD34D] select-none pointer-events-none font-display leading-none tracking-tighter"
          >
            NLAL
          </motion.h1>

          {/* Profile Content */}
          <motion.div
            className="flex flex-col items-center w-full"
          >
            {/* Avatar */}
            <div className="relative">
              <img 
                src={profile.avatarUrl} 
                alt={profile.displayName} 
                className="w-32 h-32 md:w-36 md:h-36 rounded-full border-[6px] border-white/10 object-cover shadow-2xl"
              />
            </div>

            {/* Display Name */}
            <h2 className="mt-4 text-5xl md:text-6xl font-bold text-[#FCD34D] font-display tracking-tight text-glow">
              {profile.displayName}
            </h2>

            {/* Custom Status Card */}
            <StatusCard />

            {/* Social Icons */}
            <SocialIcons links={profile.socialLinks} />

          </motion.div>
        </div>

        {/* Footer / View Count */}
        <div className="absolute bottom-10 left-10 flex items-center gap-2 text-[#FCD34D] font-bold text-lg">
          <Eye className="w-6 h-6" strokeWidth={3} />
          <span>{profile.viewCount}</span>
        </div>

      </main>
    </>
  );
}
