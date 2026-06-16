"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 600); // Delay fade out slightly for smoothness
          return 100;
        }
        // Increment progress by a random amount
        const increment = Math.floor(Math.random() * 18) + 6;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }}
      className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center select-none"
    >
      <div className="w-full max-w-md px-6 flex flex-col items-center">
        {/* Cinematic Title Reveal */}
        <motion.h1
          initial={{ letterSpacing: "0.05em", opacity: 0, filter: "blur(10px)" }}
          animate={{ letterSpacing: "0.3em", opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-white text-3xl md:text-5xl font-extralight text-center mb-8 uppercase"
        >
          BINOY K P
        </motion.h1>

        {/* Premium thin line progress indicator */}
        <div className="w-40 h-[1px] bg-white/10 relative overflow-hidden mb-3">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: `${progress - 100}%` }}
            transition={{ ease: "easeOut", duration: 0.15 }}
            className="absolute top-0 bottom-0 left-0 w-full bg-white"
          />
        </div>

        {/* Progress Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          className="text-[9px] text-white font-mono tracking-[0.2em] uppercase"
        >
          Loading Portfolio // {progress}%
        </motion.div>
      </div>
    </motion.div>
  );
}
