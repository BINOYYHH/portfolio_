"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Globe, Lock } from "lucide-react";

const PROJECTS = [
  {
    title: "IoT Based Fuse Guard",
    description: "Safety monitoring and fault detection solution developed for Kerala State Electricity Board (KSEB). Features hardware sensors and embedded logic to detect anomalies.",
    status: "Development In Progress",
    tech: ["IoT", "Hardware", "Sensors", "Embedded C"],
    icon: Cpu,
  },
  {
    title: "Globe Engineering",
    description: "Digital platform for a family-owned steel welding business. Enables project showcases, service listings, customer reviews, and order placing mechanism.",
    status: "Completed",
    tech: ["Web Development", "UI/UX Design", "Business Portal"],
    icon: Globe,
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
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
    <section id="projects" className="py-24 md:py-36 w-full relative z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center">
      {/* Section Header */}
      <div className="flex flex-col space-y-4 mb-16 md:mb-24">
        <span className="text-[10px] tracking-[0.3em] font-mono text-white/40 uppercase">
          03 // Portfolio
        </span>
        <h2 className="text-3xl md:text-5xl font-extralight tracking-tight uppercase text-white">
          Selected Works
        </h2>
        <div className="w-12 h-[1px] bg-white/40 my-2" />
      </div>

      {/* Grid of Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {PROJECTS.map((proj, idx) => {
          const Icon = proj.icon;
          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glassmorphism-card p-8 rounded-none flex flex-col justify-between group relative overflow-hidden h-[390px]"
            >
              {/* Corner hover line accents */}
              <div className="absolute top-0 right-0 w-[1px] h-0 bg-white group-hover:h-full transition-all duration-700" />
              <div className="absolute bottom-0 left-0 w-[1px] h-0 bg-white group-hover:h-full transition-all duration-700" />

              <div className="space-y-6">
                {/* Header of Project Card */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-none text-white/80 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  {/* Status Indicator */}
                  <span className={`text-[9px] font-mono tracking-widest uppercase border px-2.5 py-1 ${
                    proj.status.includes("Progress") 
                      ? "border-amber-500/30 text-amber-400 bg-amber-500/5 animate-pulse" 
                      : "border-white/20 text-white/60 bg-white/5"
                  }`}>
                    {proj.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <h3 className="text-lg md:text-xl font-light text-white tracking-tight uppercase group-hover:translate-x-1.5 transition-transform duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed font-sans font-light">
                    {proj.description}
                  </p>
                </div>
              </div>

              {/* Technologies and Action indicator */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t, tIdx) => (
                    <span key={tIdx} className="text-[9px] font-mono text-white/45 uppercase bg-white/5 px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono tracking-wider uppercase text-white/40 group-hover:text-white transition-colors duration-300">
                  <span>Technical details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Upcoming staging slot placeholder */}
        <motion.div
          variants={cardVariants}
          className="border border-dashed border-white/15 p-8 flex flex-col justify-between items-center text-center group h-[390px] hover:border-white/30 transition-colors duration-500 relative"
        >
          <div className="my-auto flex flex-col items-center space-y-4">
            <div className="p-3 bg-white/3 border border-white/5 rounded-none text-white/30 group-hover:text-white/50 transition-colors">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xs font-mono tracking-[0.25em] text-white/40 uppercase">
                System Standby
              </h3>
              <p className="text-[10px] font-sans text-white/30 max-w-[200px] leading-relaxed">
                Next container staging. Checking dependencies for upcoming deployments.
              </p>
            </div>
          </div>
          <div className="text-[8px] font-mono text-white/20 uppercase tracking-[0.2em] border-t border-white/5 w-full pt-4">
            [ SECURE_STAGING_CONTAINER ]
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
