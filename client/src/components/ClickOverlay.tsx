import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ClickOverlayProps {
  onEnter: () => void;
}

export function ClickOverlay({ onEnter }: ClickOverlayProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleClick = () => {
    setIsVisible(false);
    onEnter();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)",
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } 
          }}
          onClick={handleClick}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black cursor-pointer group"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.p
              animate={{ 
                opacity: [0.4, 1, 0.4],
                letterSpacing: ["0.2em", "0.3em", "0.2em"]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="text-white/70 text-sm font-medium uppercase select-none group-hover:text-white transition-colors duration-500"
            >
              click to enter...
            </motion.p>
            <div className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-white/40 transition-all duration-700" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
