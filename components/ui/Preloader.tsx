"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { setIsLoaded } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Small delay after preloader starts exiting to trigger internal animations
      setTimeout(() => setIsLoaded(true), 500);
    }, 2000);
    return () => clearTimeout(timer);
  }, [setIsLoaded]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Progress Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 h-1 bg-primary z-10"
          />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: [0, -20, 0], opacity: 1 }}
              transition={{
                y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.5 },
              }}
              className="text-4xl md:text-6xl font-bold tracking-tighter text-white"
            >
              KIEN<span className="text-primary">.</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-4 text-xs font-mono text-gray-500 uppercase tracking-[0.5em]"
            >
              Loading Portfolio
            </motion.div>
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full animate-pulse delay-75"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
