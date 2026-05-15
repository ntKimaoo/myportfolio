"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

const SectionWrapper = ({ children, id, className }: SectionWrapperProps) => {
  const { isLoaded } = useLanguage();

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      // Only start observing for scroll (whileInView) once the page isLoaded
      whileInView={isLoaded ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;
