"use client";

import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t.skills.cat1,
      icon: "fas fa-code",
      color: "text-primary",
      skills: [
        "C#",
        "ASP.NET Core 8",
        "Entity Framework",
        "SignalR",
        "OData",
        "Microservices",
        "MS SQL Server",
        "PostgreSQL",
        "Redis",
      ],
    },
    {
      title: t.skills.cat2,
      icon: "fab fa-react",
      color: "text-accent",
      skills: [
        "ReactJS",
        "Redux Toolkit",
        "Next.js 14",
        "TypeScript",
        "TailwindCSS",
        "Ant Design",
        "Framer Motion",
      ],
    },
    {
      title: t.skills.cat3,
      icon: "fas fa-cloud",
      color: "text-green-400",
      skills: [
        "WebRTC",
        "Docker",
        "Git",
        "CI/CD Pipeline",
        "Gemini AI API",
        "OOP & SOLID",
        "N-Tier Architecture",
        "Agile/Scrum",
      ],
    },
  ];

  return (
    <SectionWrapper
      id="skills"
      className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative z-10"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          {t.skills.title}{" "}
          <span className="font-playfair italic font-normal text-text-muted">
            {t.skills.subtitle}
          </span>
        </h2>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
          {t.skills.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillCategories.map((cat, i) => (
          <div key={i} className="glass-card p-8 rounded-[24px]">
            <h3 className="text-lg font-mono text-text-main mb-6 flex items-center border-b border-border-subtle pb-4">
              <i className={`${cat.icon} mr-3 ${cat.color}`}></i> {cat.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, j) => (
                <span
                  key={j}
                  className="px-4 py-2 rounded-lg bg-surface border border-border-subtle text-sm hover:bg-white/10 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
