"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Creative", href: "#creative" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Determine active section by scroll position
      const sections = ["home", "about", "projects", "creative", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay: 1 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 py-5 px-6 md:px-12 flex justify-between items-center ${
        isScrolled 
          ? "bg-black/40 backdrop-blur-lg border-b border-white/5 py-4" 
          : "bg-transparent"
      }`}
    >
      {/* Brand Name */}
      <a 
        href="#home" 
        className="text-white text-sm tracking-[0.25em] font-light uppercase select-none hover:opacity-80 transition-opacity"
      >
        Binoy K P
      </a>

      {/* Nav Menu for Desktop */}
      <nav className="hidden md:flex space-x-10">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.href.substring(1);
          return (
            <a
              key={item.label}
              href={item.href}
              className={`text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 relative py-1 ${
                isActive ? "text-white" : "text-white/40 hover:text-white/80"
              }`}
            >
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </a>
          );
        })}
      </nav>

      {/* Quick CTA button for mobile/tablet */}
      <div className="flex items-center">
        <a 
          href="#contact" 
          className="text-[9px] uppercase tracking-[0.18em] text-white border border-white/25 px-4 py-2 rounded-none hover:bg-white hover:text-black hover:border-white transition-all duration-300"
        >
          Connect
        </a>
      </div>
    </motion.header>
  );
}
