"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage, theme, toggleTheme } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 md:px-16 lg:px-24 flex justify-between items-center py-4 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="text-xl font-bold tracking-tighter">
        <span className="text-text-main">KIEN</span>
        <span className="text-primary">.</span>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-text-muted hover:text-text-main transition-colors font-medium"
          >
            {link.label}
          </a>
        ))}

        <div className="h-6 w-px bg-border-subtle"></div>

        {/* Settings In Navbar */}
        <div className="flex items-center space-x-4">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === "en" ? "vi" : "en")}
            className="text-xs font-bold w-8 h-8 rounded-full border border-border-subtle flex items-center justify-center hover:bg-surface transition-colors"
            title="Switch Language"
          >
            {language.toUpperCase()}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-text-muted hover:text-text-main transition-colors p-1"
            title="Toggle Theme"
          >
            <i
              className={`fas ${theme === "dark" ? "fa-moon" : "fa-sun"} text-lg`}
            ></i>
          </button>
        </div>

        <a
          href="#contact"
          className="px-5 py-2.5 rounded-full bg-text-main text-background text-sm font-bold hover:opacity-90 transition-all"
        >
          {t.nav.contact}
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="flex md:hidden items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="text-text-muted p-1"
        >
          <i className={`fas ${theme === "dark" ? "fa-moon" : "fa-sun"}`}></i>
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-text-main"
        >
          <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface border-b border-border-subtle p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-text-main"
              >
                {link.label}
              </a>
            ))}
            <div className="flex justify-between items-center pt-4 border-t border-border-subtle">
              <button
                onClick={() => {
                  setLanguage(language === "en" ? "vi" : "en");
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center space-x-2 text-text-main"
              >
                <i className="fas fa-globe"></i>
                <span>{language === "en" ? "English" : "Tiếng Việt"}</span>
              </button>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-2 rounded-full bg-primary text-white font-bold"
              >
                {t.nav.contact}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
