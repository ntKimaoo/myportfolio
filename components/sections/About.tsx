"use client";

import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const About = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="about" className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-playfair italic mb-8">
            {t.about.title} <span className="font-inter font-bold not-italic text-text-main">{t.about.subtitle}</span>
          </h2>
          <p className="text-xl text-text-muted font-medium leading-relaxed mb-6">
            {t.about.desc1}
          </p>
          <p className="text-lg text-text-muted/80 leading-relaxed mb-8">
            {t.about.desc2}
          </p>

          <div className="flex items-center space-x-6">
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-text-main mb-1">10+</span>
              <span className="text-sm text-text-muted uppercase tracking-wider">{t.about.stat1}</span>
            </div>
            <div className="w-px h-12 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-text-main mb-1">Lead</span>
              <span className="text-sm text-text-muted uppercase tracking-wider">{t.about.stat2}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="glass-card p-8 rounded-2xl group">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <i className="fas fa-sitemap text-primary text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-text-main mb-3">{t.about.card1.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {t.about.card1.desc}
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl group sm:translate-y-8">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
              <i className="fas fa-tasks text-accent text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-text-main mb-3">{t.about.card2.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {t.about.card2.desc}
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl group">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
              <i className="fas fa-video text-green-400 text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-text-main mb-3">{t.about.card3.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {t.about.card3.desc}
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl group sm:translate-y-8">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
              <i className="fas fa-brain text-orange-400 text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-text-main mb-3">{t.about.card4.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {t.about.card4.desc}
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
