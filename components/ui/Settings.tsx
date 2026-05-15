"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const Settings = () => {
  const { language, setLanguage, theme, toggleTheme } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end space-y-4">
      {/* Menu */}
      {isOpen && (
        <div className="glass-card p-4 rounded-2xl mb-2 flex flex-col space-y-4 min-w-[160px] animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Language Toggle */}
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-text-muted ml-1">Language</span>
            <div className="flex bg-white/5 rounded-lg p-1">
              <button
                onClick={() => setLanguage("en")}
                className={`flex-1 py-1 px-3 rounded-md text-xs font-medium transition-all ${
                  language === "en" ? "bg-primary text-white shadow-lg" : "text-text-muted hover:text-text-main"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("vi")}
                className={`flex-1 py-1 px-3 rounded-md text-xs font-medium transition-all ${
                  language === "vi" ? "bg-primary text-white shadow-lg" : "text-text-muted hover:text-text-main"
                }`}
              >
                VI
              </button>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-text-muted ml-1">Appearance</span>
            <button
              onClick={toggleTheme}
              className="flex items-center justify-between w-full p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-all group"
            >
              <span className="text-xs font-medium text-text-main">
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
              </span>
              <i className={`fas ${theme === "dark" ? "fa-moon text-accent" : "fa-sun text-yellow-400"} transition-transform group-active:scale-90`}></i>
            </button>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full glass-card flex items-center justify-center text-xl shadow-2xl transition-all duration-300 hover:scale-110 active:scale-90 ${
          isOpen ? "rotate-90 text-primary" : "text-text-main"
        }`}
      >
        <i className="fas fa-cog"></i>
      </button>
    </div>
  );
};

export default Settings;
