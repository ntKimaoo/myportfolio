"use client";

import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const Contact = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper
      id="contact"
      className="py-24 px-6 md:px-16 lg:px-24 max-w-5xl mx-auto relative z-10"
    >
      <div className="glass-card rounded-[32px] p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t.contact.title} <br />
              <span className="font-playfair italic font-normal text-text-muted">
                {t.contact.subtitle}
              </span>
            </h2>
            <p className="text-text-muted mb-8 font-medium">
              {t.contact.desc}
            </p>

            <div className="space-y-4">
              <a
                href="mailto:kiendev63@gmail.com"
                className="flex items-center space-x-4 text-text-muted hover:text-text-main transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-border-subtle">
                  <i className="far fa-envelope"></i>
                </div>
                <span className="font-mono text-sm font-bold">kiendev63@gmail.com</span>
              </a>
              <a
                href="https://kiendev.io.vn"
                target="_blank"
                className="flex items-center space-x-4 text-text-muted hover:text-text-main transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-border-subtle">
                  <i className="fas fa-globe"></i>
                </div>
                <span className="font-mono text-sm font-bold">kiendev.io.vn</span>
              </a>
              <div className="flex items-center space-x-4 text-text-muted transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-border-subtle">
                  <i className="fas fa-location-dot"></i>
                </div>
                <span className="font-mono text-sm font-bold">Dan Phuong, Ha Noi</span>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted uppercase tracking-wider ml-1 font-bold">
                {t.contact.name}
              </label>
              <input
                type="text"
                className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono text-sm placeholder-text-muted/50"
                placeholder={t.contact.placeholderName}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-text-muted uppercase tracking-wider ml-1 font-bold">
                {t.contact.email}
              </label>
              <input
                type="email"
                className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono text-sm placeholder-text-muted/50"
                placeholder={t.contact.placeholderEmail}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-text-muted uppercase tracking-wider ml-1 font-bold">
                {t.contact.message}
              </label>
              <textarea
                rows={4}
                className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono text-sm placeholder-text-muted/50 resize-none"
                placeholder={t.contact.placeholderMessage}
              ></textarea>
            </div>
            <button
              type="button"
              className="w-full py-4 rounded-xl bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-bold shadow-lg hover:opacity-90 transition-all mt-4 flex items-center justify-center space-x-2"
            >
              <span>{t.contact.send}</span>
              <i className="far fa-paper-plane text-sm"></i>
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
