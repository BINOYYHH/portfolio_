"use client";

import { motion } from "framer-motion";
import { Film, Image as ImageIcon, Layers, Palette, Play, Sparkles } from "lucide-react";

const CREATIVE_CATEGORIES = [
  {
    title: "Video Editing",
    tag: "Post-Production",
    description: "High-energy transition editing, cinematic pacing, sound design, and narrative flow compiled for maximum social media engagement.",
    icon: Film,
  },
  {
    title: "Motion Graphics",
    tag: "Visual FX",
    description: "Fluid typography, animated titles, overlay transitions, and vector animation built with After Effects and Alight Motion.",
    icon: Layers,
  },
  {
    title: "Poster Designing",
    tag: "Graphic Design",
    description: "Corporate flyers, social media banners, event posters, and minimalist layouts composed in Figma and PicsArt.",
    icon: ImageIcon,
  },
  {
    title: "Color Grading",
    tag: "Color Science",
    description: "Applying cinematic color palettes, tone mapping, lighting adjustments, and detail enhancements in Lightroom.",
    icon: Palette,
  },
];

export default function Creative() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(3px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="creative" className="py-24 md:py-36 w-full relative z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center">
      {/* Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-16 md:mb-24">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="flex flex-col space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-mono text-white/40 uppercase">
              04 // Creative Studio
            </span>
            <h2 className="text-3xl md:text-5xl font-extralight tracking-tight uppercase text-white">
              Multimedia & Media
            </h2>
            <div className="w-12 h-[1px] bg-white/40 my-2" />
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-sm md:text-base font-light text-white/60 leading-relaxed font-sans max-w-xl">
            Providing freelance multimedia editing services and delivering paid creative projects through social media. Consistently publishing motion concepts and reel designs.
          </p>
        </div>
      </div>

      {/* Gallery Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {CREATIVE_CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glassmorphism-card p-6 rounded-none flex flex-col justify-between group h-[310px] hover:-translate-y-1.5 hover:border-white/20 transition-all duration-500 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-white/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                    {cat.tag}
                  </span>
                  <Icon className="w-4 h-4 text-white/35 group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="text-base font-light text-white uppercase tracking-wider group-hover:text-white transition-colors">
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] text-white/50 leading-relaxed font-sans font-light">
                  {cat.description}
                </p>

                <div className="flex items-center gap-2 text-[9px] font-mono text-white/30 group-hover:text-white/70 transition-colors uppercase pt-4 border-t border-white/5">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>View Creative Reels</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Freelance CTA Panel */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
        className="mt-16 border border-white/10 p-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-white/2 backdrop-blur-md"
      >
        <div className="flex items-center gap-4 text-left">
          <div className="p-3 bg-white/5 border border-white/10 text-white">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs uppercase tracking-widest font-mono text-white/70">
              Freelance Work & Portfolios
            </h4>
            <p className="text-xs text-white/50 font-sans font-light">
              Open for paid creative projects including reels, video editing, and custom poster graphics.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <a
            href="https://www.instagram.com/binoyyhh_"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 bg-white text-black text-[10px] font-mono tracking-wider uppercase text-center hover:bg-black hover:text-white border border-white transition-all duration-300"
          >
            @binoyyhh_
          </a>
          <a
            href="https://www.instagram.com/lucid_pixx"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 bg-transparent text-white text-[10px] font-mono tracking-wider uppercase text-center hover:bg-white hover:text-black border border-white/20 hover:border-white transition-all duration-300"
          >
            @lucid_pixx
          </a>
        </div>
      </motion.div>
    </section>
  );
}
