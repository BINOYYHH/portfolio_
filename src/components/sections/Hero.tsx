"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 1.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen w-full relative flex flex-col justify-center items-center px-6 md:px-12 z-20 overflow-hidden bg-transparent"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center flex flex-col items-center justify-center"
      >
        {/* Available indicator */}
        <motion.div variants={itemVariants} className="mb-6 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[9px] sm:text-[10px] tracking-[0.28em] font-mono text-white/50 uppercase">
            Available For Creative Collaborations
          </span>
        </motion.div>

        {/* Cinematic Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-7xl md:text-9xl font-extrabold tracking-tighter text-white mb-6 uppercase select-none leading-none font-sans"
        >
          Binoy K P
        </motion.h1>

        {/* Subtitle Roles */}
        <motion.p
          variants={itemVariants}
          className="text-[10px] sm:text-xs md:text-sm font-light tracking-[0.22em] text-white/80 mb-6 uppercase"
        >
          Computer Science Student <span className="text-white/20">•</span> Developer <span className="text-white/20">•</span> Multimedia Creator
        </motion.p>

        {/* Short Bio Intro */}
        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm md:text-base font-light text-white/55 max-w-lg mb-10 leading-relaxed font-sans"
        >
          Passionate about software development, creative design, and building impactful digital experiences. Currently pursuing CSE at GEC Sreekrishnapuram.
        </motion.p>

        {/* Interactive Buttons */}
        <motion.div 
          variants={itemVariants} 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-xs sm:max-w-md"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-medium text-[10px] tracking-[0.2em] uppercase hover:bg-black hover:text-white border border-white transition-all duration-500 text-center flex items-center justify-center gap-2 group"
          >
            View Projects
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent text-white font-medium text-[10px] tracking-[0.2em] uppercase border border-white/20 hover:border-white transition-all duration-500 text-center"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.5, y: 5 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 1.6,
          ease: "easeInOut",
          delay: 2.8,
        }}
        className="absolute bottom-8 flex flex-col items-center gap-2.5"
      >
        <span className="text-[8px] uppercase tracking-[0.25em] text-white/40 font-mono">
          Scroll Down
        </span>
        <div className="w-[1.5px] h-8 bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
