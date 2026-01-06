import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { useProfile, useIncrementView } from "@/hooks/use-profile";
import { ClickOverlay } from "@/components/ClickOverlay";
import { SocialIcons } from "@/components/SocialIcons";
import { StatusCard } from "@/components/StatusCard";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";

export default function ProfilePage() {
  const [, params] = useRoute("/:username");
  const username = params?.username || "Navdeep"; // Default to Navdeep for demo
  
  const { data: profile, isLoading } = useProfile(username);
  const { mutate: incrementView } = useIncrementView();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (entered && username) {
      incrementView(username);
      // Play audio here if needed
      // const audio = new Audio('/bg-music.mp3');
      // audio.volume = 0.3;
      // audio.play().catch(e => console.log("Audio autoplay failed", e));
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
          {/* Sunset/Anime Landscape */}
          <img 
            src={profile.backgroundUrl} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center">
          
          {/* Top Header Text - "NLAL" */}
          <motion.h1 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-[-150px] md:top-[-200px] text-[8rem] md:text-[12rem] font-black text-[#FCD34D] opacity-10 select-none pointer-events-none font-display leading-none tracking-widest text-glow"
          >
            NLAL
          </motion.h1>

          {/* Profile Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center w-full"
          >
            {/* Avatar */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FCD34D] to-[#FFA000] rounded-full opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200"></div>
              <img 
                src={profile.avatarUrl} 
                alt={profile.displayName} 
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-black/50 object-cover shadow-2xl"
              />
            </div>

            {/* Display Name */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-4xl md:text-5xl font-bold text-[#FCD34D] font-display tracking-wide text-glow drop-shadow-xl"
            >
              {profile.displayName}
            </motion.h2>

            {/* Custom Status Card */}
            <StatusCard />

            {/* Social Links */}
            <SocialIcons links={profile.socialLinks} />

          </motion.div>
        </div>

        {/* Footer / View Count */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-6 flex items-center gap-2 text-[#FCD34D]/80 font-mono text-sm bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm border border-[#FCD34D]/20"
        >
          <Eye className="w-4 h-4" />
          <span>{profile.viewCount}</span>
        </motion.div>

        {/* Footer Watermark (Optional based on screenshot usually having one) */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.2 }}
           className="absolute bottom-6 right-6 text-white/20 text-xs font-light tracking-widest"
        >
           BIO LINK
        </motion.div>

      </main>
    </>
  );
}
