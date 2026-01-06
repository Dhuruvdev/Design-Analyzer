import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-8 relative w-full"
    >
      <div className="rounded-[2rem] border border-white/5 bg-white/[0.03] p-6 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-5">
          <XCircle className="w-12 h-12 text-[#FF4D4D]" strokeWidth={2.5} />
          <div className="flex flex-col text-left">
            <h3 className="text-2xl font-bold text-[#FCD34D]/90 tracking-tight leading-tight">
              User Not found
            </h3>
            <p className="text-sm text-white/30 font-medium mt-0.5">
              Join <span className="underline decoration-white/20">discord.gg/guns</span> to display your status
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
