"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const SocialSidebar = () => {
  const { isLoaded } = useLanguage();

  const socialLinks = [
    {
      icon: "fab fa-github",
      url: "https://github.com/ntKimaoo",
      label: "GitHub",
      color: "hover:text-[#2dba4e]",
    },
    {
      icon: "fab fa-facebook",
      url: "https://www.facebook.com/kien.torung663322/",
      label: "Facebook",
      color: "hover:text-[#1877f2]",
    },
    {
      icon: "fab fa-discord",
      url: "",
      label: "Discord",
      color: "hover:text-[#0a66c2]",
    },
    {
      icon: "fas fa-envelope",
      url: "mailto:kiendev63@gmail.com",
      label: "Email",
      color: "hover:text-primary",
    },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={isLoaded ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center space-y-6"
    >
      <div className="w-px h-20 bg-gradient-to-b from-transparent to-border-subtle mb-2"></div>

      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group relative flex items-center justify-center w-12 h-12 rounded-full glass-card transition-all duration-300 hover:scale-110 shadow-lg ${social.color}`}
          title={social.label}
        >
          <i className={`${social.icon} text-xl`}></i>

          {/* Tooltip */}
          <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-surface border border-border-subtle text-xs font-bold text-text-main opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
            {social.label}
          </span>
        </a>
      ))}

      <div className="w-px h-20 bg-gradient-to-t from-transparent to-border-subtle mt-2"></div>
    </motion.div>
  );
};

export default SocialSidebar;
