import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-4 relative w-full"
    >
      <div className="rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <XCircle className="w-8 h-8 text-[#FF4D4D]/80" strokeWidth={2} />
          <div className="flex flex-col text-left">
            <h3 className="text-xl font-medium text-[#FCD34D]/70 tracking-tight leading-tight">
              User Not found
            </h3>
            <p className="text-[11px] text-white/20 font-medium mt-0.5">
              Join <span className="text-[#FCD34D]/40">discord.gg/guns</span> to display your status
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
