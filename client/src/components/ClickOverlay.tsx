import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
          exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
          onClick={handleClick}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black cursor-pointer"
        >
          <motion.p
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [0.98, 1.02, 0.98]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="text-white/90 text-xl font-light tracking-[0.2em] font-body select-none"
          >
            click to enter...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
