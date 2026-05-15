"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import { useLanguage } from "@/lib/LanguageContext";
import Preloader from "@/components/ui/Preloader";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLanguage();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for preloader to finish
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen">
      <Preloader />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />

        <footer className="py-12 border-t border-white/5 text-center px-6">
          <p className="text-text-muted text-sm font-mono">
            &copy; {new Date().getFullYear()} Nhu Trung Kien. {t.footer.builtWith}
          </p>
        </footer>
      </motion.div>
    </main>
  );
}
