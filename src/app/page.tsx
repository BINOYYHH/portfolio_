"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import BackgroundParticles from "@/components/BackgroundParticles";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Creative from "@/components/sections/Creative";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Content */}
      <div className="relative min-h-screen bg-black text-white w-full select-text">
        <BackgroundParticles />
        <CustomCursor />
        
        {!isLoading && (
          <>
            <Navbar />
            <main className="relative z-20 flex flex-col items-center w-full">
              <Hero />
              <About />
              <Projects />
              <Creative />
              <Contact />
            </main>
          </>
        )}
      </div>
    </>
  );
}
