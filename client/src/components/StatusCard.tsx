import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.8 }}
      className="mt-12 relative group"
    >
      {/* Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#FCD34D]/0 via-[#FCD34D]/5 to-[#FCD34D]/0 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="relative rounded-[2.5rem] border border-white/5 bg-white/[0.02] p-8 backdrop-blur-2xl shadow-2xl transition-all duration-500 group-hover:bg-white/[0.04] group-hover:border-white/10">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <XCircle className="w-14 h-14 text-[#FF4D4D] relative" strokeWidth={2} />
          </div>
          <div className="flex flex-col text-left">
            <h3 className="text-3xl font-bold text-[#FCD34D]/90 font-display tracking-tight leading-tight">
              User Not found
            </h3>
            <p className="text-sm text-white/30 font-medium tracking-wide mt-1">
              Join <span className="text-[#FCD34D]/40 underline underline-offset-4 decoration-[#FCD34D]/10 group-hover:text-[#FCD34D]/60 transition-colors">discord.gg/guns</span> to display your status
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
