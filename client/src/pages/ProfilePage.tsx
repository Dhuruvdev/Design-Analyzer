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
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center p-4 md:p-8"
          >
            {/* Cinematic Background Layer */}
            <div className="fixed inset-0 z-0">
              <motion.img 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.65 }}
                transition={{ duration: 2, ease: "easeOut" }}
                src={profile.backgroundUrl} 
                alt="Background" 
                className="w-full h-full object-cover" 
              />
              {/* Complex Gradients for Depth */}
              <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              {/* Grain/Noise Overlay */}
              <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </div>

            <SoundButton />

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center justify-center">
              
              {/* Cinematic Header Background Text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[120%] pointer-events-none select-none overflow-hidden w-full">
                <motion.h1 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 0.15 }}
                  transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[12rem] md:text-[22rem] font-black text-[#FCD34D] leading-none tracking-tighter"
                >
                  NLAL
                </motion.h1>
              </div>

              {/* Central Profile Area */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center w-full"
              >
                {/* Profile Picture with Glow */}
                <div className="relative mb-8 group">
                  <div className="absolute -inset-4 bg-[#FCD34D]/20 rounded-full blur-3xl group-hover:bg-[#FCD34D]/30 transition-all duration-1000" />
                  <div className="relative p-1.5 rounded-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-md">
                    <img 
                      src={profile.avatarUrl} 
                      alt={profile.displayName} 
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-[0_0_50px_rgba(0,0,0,0.5)] border-2 border-white/10"
                    />
                  </div>
                </div>

                {/* Display Name with Cinematic Glow */}
                <h2 className="text-6xl md:text-8xl font-bold text-[#FCD34D] font-display tracking-tight drop-shadow-[0_0_30px_rgba(252,211,77,0.3)]">
                  {profile.displayName}
                </h2>

                {/* Refined Status Card */}
                <div className="w-full max-w-md">
                  <StatusCard />
                </div>

                {/* Grid Social Icons */}
                <div className="mt-12">
                  <SocialIcons links={profile.socialLinks} />
                </div>

              </motion.div>
            </div>

            {/* Corner Interface Elements */}
            <div className="fixed bottom-8 left-8 z-20">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl group hover:border-[#FCD34D]/30 transition-all duration-500"
              >
                <div className="relative">
                  <Eye className="w-5 h-5 text-[#FCD34D] group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#FCD34D]/40 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-sm font-medium tracking-wider text-white/80 group-hover:text-white">{profile.viewCount}</span>
              </motion.div>
            </div>

            <div className="fixed bottom-8 right-8 z-20">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
                className="text-[0.65rem] font-bold tracking-[0.4em] text-white/10 uppercase vertical-rl"
              >
                CINEMATIC SHOWCASE
              </motion.div>
            </div>

          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
