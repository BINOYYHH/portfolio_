"use client";

import { motion } from "framer-motion";

const SKILLS = [
  {
    category: "Programming",
    items: [
      { name: "Java", level: 85 },
      { name: "Python", level: 80 },
      { name: "C", level: 75 },
    ],
  },
  {
    category: "Web & Apps",
    items: [
      { name: "Flutter", level: 82 },
      { name: "HTML & CSS", level: 88 },
    ],
  },
  {
    category: "Creative Tools",
    items: [
      { name: "Figma", level: 90 },
      { name: "After Effects", level: 86 },
      { name: "Alight Motion", level: 80 },
    ],
  },
  {
    category: "Editing & Production",
    items: [
      { name: "CapCut & PicsArt", level: 92 },
      { name: "Lightroom & Color Grading", level: 88 },
    ],
  },
];

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="about" className="py-24 md:py-36 w-full relative z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24"
      >
        {/* Left: Summary & Education */}
        <div className="lg:col-span-5 flex flex-col justify-start space-y-12">
          <motion.div variants={itemVariants} className="space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-mono text-white/40 uppercase">
              01 // Profile
            </span>
            <h2 className="text-3xl md:text-5xl font-extralight tracking-tight uppercase text-white">
              Who I Am
            </h2>
            <div className="w-12 h-[1px] bg-white/40 my-2" />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-8">
            <p className="text-sm md:text-base font-light text-white/70 leading-relaxed font-sans">
              Dedicated Computer Science Engineering student at Government Engineering College Sreekrishnapuram (2023–2027).
            </p>
            <p className="text-sm md:text-base font-light text-white/70 leading-relaxed font-sans">
              Equipped with a strong foundation in programming, software development, UI design, multimedia production, and emerging technologies. Passionate about creating innovative solutions and continuously learning new skills.
            </p>

            {/* Timeline Element */}
            <div className="border-l border-white/10 pl-6 py-2 space-y-4 mt-8">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono">
                Current Pathway
              </h3>
              <div>
                <p className="text-sm font-normal text-white">
                  B.Tech in Computer Science & Engineering
                </p>
                <p className="text-xs text-white/60 mt-1">
                  Government Engineering College Sreekrishnapuram, Palakkad
                </p>
                <p className="text-[9px] font-mono text-white/40 mt-1.5 uppercase tracking-wider">
                  2023 — 2027 // Active Student
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Skill Cards */}
        <div className="lg:col-span-7 flex flex-col space-y-12">
          <motion.div variants={itemVariants} className="space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-mono text-white/40 uppercase">
              02 // Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-extralight tracking-tight uppercase text-white">
              Skills & Tech
            </h2>
            <div className="w-12 h-[1px] bg-white/40 my-2" />
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILLS.map((skillGroup, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glassmorphism-card p-6 rounded-none flex flex-col justify-between"
              >
                <h3 className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-mono mb-6 border-b border-white/5 pb-2">
                  {skillGroup.category}
                </h3>
                
                <div className="space-y-5">
                  {skillGroup.items.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-[11px] font-mono tracking-wider">
                        <span className="text-white/80">{skill.name}</span>
                        <span className="text-white/40">{skill.level}%</span>
                      </div>
                      <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
                          className="absolute top-0 bottom-0 left-0 bg-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
