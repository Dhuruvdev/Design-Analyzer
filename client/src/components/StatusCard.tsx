import { Info } from "lucide-react";
import { motion } from "framer-motion";
import { useRoute } from "wouter";
import { useProfile } from "@/hooks/use-profile";

export function StatusCard() {
  const [, params] = useRoute("/:username");
  const username = params?.username || "Navdeep";
  const { data: profile } = useProfile(username);

  if (!profile?.customStatus || profile.customStatus === "User Not found") return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-4 relative w-full"
    >
      <div className="rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Info 
            className="w-8 h-8" 
            style={{ color: profile.usernameColor || "#FCD34D" }} 
            strokeWidth={2} 
          />
          <div className="flex flex-col text-left">
            <h3 
              className="text-xl font-medium tracking-tight leading-tight"
              style={{ color: `${profile.usernameColor || "#FCD34D"}B3` }} // B3 is ~70% opacity in hex
            >
              {profile.customStatus}
            </h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
