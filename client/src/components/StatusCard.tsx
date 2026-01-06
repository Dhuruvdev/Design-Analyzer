import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="relative mt-6 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-4 backdrop-blur-md shadow-lg max-w-sm w-full mx-auto"
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
          <XCircle className="w-10 h-10 text-red-500/90 drop-shadow-md" />
        </div>
        <div className="flex flex-col text-left">
          <h3 className="text-lg font-bold text-[#FF6B6B] font-display tracking-wide drop-shadow-sm">
            User Not found
          </h3>
          <p className="text-xs text-white/60 font-medium tracking-wide">
            Join discord.gg/guns to display your status
          </p>
        </div>
      </div>
      
      {/* Decorative shine effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
    </motion.div>
  );
}
