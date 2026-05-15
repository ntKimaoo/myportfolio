"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const { t, language, isLoaded } = useLanguage();

  const textArray = [
    t.hero.fresher,
    language === "en"
      ? "building modern web apps"
      : "xây dựng ứng dụng web hiện đại",
    language === "en"
      ? "specializing in WebRTC & SignalR"
      : "chuyên gia WebRTC & SignalR",
    language === "en"
      ? "passionate about clean architecture"
      : "đam mê kiến trúc sạch",
  ];

  useEffect(() => {
    if (!isLoaded) return; // Don't start typing until loaded

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const typeEffect = () => {
      const currentText = textArray[textIndex];

      if (isDeleting) {
        setDisplayText(currentText.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setDisplayText(currentText.substring(0, charIndex + 1));
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
      }

      timeout = setTimeout(typeEffect, typeSpeed);
    };

    timeout = setTimeout(typeEffect, 500);
    return () => clearTimeout(timeout);
  }, [language, isLoaded]);

  return (
    <section
      id="hero"
      className="relative min-h-[900px] flex items-center px-6 md:px-16 lg:px-24 pt-10 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="blob bg-primary/20 w-[600px] h-[600px] top-[-200px] left-[-200px]"></div>
        <div className="blob bg-accent/20 w-[500px] h-[500px] top-[40%] right-[-100px]"></div>
      </div>

      <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-surface border border-border-subtle shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
              {t.hero.badge}
            </span>
          </div>

          <div>
            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 leading-[1.1] text-text-main">
              {t.hero.hi} <br />
              <span className="gradient-text">Nhu Trung Kien</span>
            </h1>
            <div className="h-16 mb-6">
              <p className="text-2xl lg:text-3xl text-text-muted font-mono font-bold">
                &gt;{" "}
                <span className="text-text-main font-bold typing-container">
                  {displayText}
                </span>
              </p>
            </div>
          </div>

          <p className="text-lg text-text-muted font-bold leading-relaxed max-w-xl">
            {t.hero.desc}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-bold shadow-xl hover:scale-105 transition-all flex items-center space-x-2"
            >
              <span>{t.hero.viewProjects}</span>
              <i className="fas fa-arrow-right text-sm"></i>
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full glass-card text-text-main font-bold border-2 border-border-subtle hover:bg-surface transition-all flex items-center space-x-2"
            >
              <i className="far fa-envelope text-lg"></i>
              <span>{t.hero.contactMe}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
          }
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="relative flex justify-center items-center"
        >
          <div className="relative w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] xl:w-[600px] xl:h-[600px]">
            <div className="absolute inset-0 rounded-full portrait-glow border-2 border-primary/30"></div>
            <div className="absolute inset-4 rounded-full overflow-hidden glass-card border-4 border-border-subtle">
              <img
                className="w-full h-full object-cover"
                src="/images/Kien_Avatar.png"
                alt="Nhu Trung Kien"
              />
            </div>

            {/* Floating Tech Icons - Only animate when loaded */}
            {isLoaded && (
              <>
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-4 -right-4 sm:-top-8 sm:-right-8 glass-card rounded-2xl p-2 sm:p-4 shadow-xl"
                >
                  <i className="fab fa-react text-2xl sm:text-4xl text-[#61DAFB]"></i>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute top-1/4 -left-6 sm:-left-12 glass-card rounded-2xl p-2 sm:p-4 shadow-xl flex items-center"
                >
                  <span className="text-xl sm:text-4xl font-bold text-[#512BD4] mr-1 sm:mr-2">
                    C
                  </span>
                  <i className="fas fa-hashtag text-lg sm:text-3xl text-[#512BD4] -ml-1 mt-1"></i>
                </motion.div>
                <motion.div
                  animate={{ x: [0, 15, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -bottom-2 -left-4 sm:-bottom-4 sm:-left-8 glass-card rounded-2xl p-2 sm:p-4 shadow-xl"
                >
                  <i className="fab fa-docker text-2xl sm:text-4xl text-[#2496ED]"></i>
                </motion.div>
                <motion.div
                  animate={{ x: [0, -15, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                  className="absolute bottom-1/3 -right-6 sm:-right-12 glass-card rounded-2xl p-2 sm:p-4 shadow-xl"
                >
                  <i className="fas fa-database text-2xl sm:text-4xl text-[#CC2927]"></i>
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-4 right-1/4 sm:-bottom-8 glass-card rounded-2xl px-2 sm:px-4 py-1.5 sm:py-3 shadow-xl"
                >
                  <span className="text-[10px] sm:text-sm font-bold text-text-main">
                    .NET
                  </span>
                </motion.div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
