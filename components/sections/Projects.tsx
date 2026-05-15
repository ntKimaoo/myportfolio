"use client";

import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const Projects = () => {
  const { t, language } = useLanguage();

  const projects = [
    {
      title: "UniClub Ecosystem",
      tag: language === "en" ? "Project Leader & Lead Developer" : "Trưởng dự án & Phát triển chính",
      description: language === "en" 
        ? "A comprehensive management ecosystem designed to digitize student club operations. Architected a scalable N-tier system with real-time notifications via SignalR, virtual conferencing via WebRTC, and Gemini AI integration."
        : "Hệ sinh thái quản lý toàn diện được thiết kế để số hóa các hoạt động của câu lạc bộ sinh viên. Xây dựng hệ thống N-tier có thể mở rộng với thông báo thời gian thực qua SignalR, hội nghị ảo qua WebRTC và tích hợp Gemini AI.",
      tech: [
        "ASP.NET Core 8",
        "React Router 7",
        "EF Core 9",
        "SignalR",
        "WebRTC",
        "Docker",
        "Gemini AI",
      ],
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      color: "primary",
      link: "https://uniclub.io.vn",
    },
    {
      title: "DX Canteen System",
      tag: language === "en" ? "Fullstack Developer (Intern)" : "Phát triển Fullstack (Thực tập)",
      description: language === "en"
        ? "Company canteen management system for DENSO Vietnam. Automated meal registration with a 3-step approval workflow, reducing food waste and improving operational efficiency through accurate booking."
        : "Hệ thống quản lý nhà ăn công ty cho DENSO Việt Nam. Tự động hóa đăng ký suất ăn hàng ngày với quy trình phê duyệt 3 bước, giảm lãng phí thực phẩm và cải thiện hiệu quả vận hành.",
      tech: ["ASP.NET Core MVC", "Entity Framework Core", "SQL Server"],
      image:
        "https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      color: "accent",
      link: "#",
    },
  ];

  return (
    <SectionWrapper
      id="projects"
      className="py-24 px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto relative z-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {t.projects.title}{" "}
            <span className="font-playfair italic font-normal text-text-muted">
              {t.projects.subtitle}
            </span>
          </h2>
          <p className="text-text-muted max-w-xl font-medium">
            {t.projects.desc}
          </p>
        </div>
        <a
          href="#"
          className="inline-flex items-center space-x-2 text-sm font-medium hover:text-primary text-text-muted transition-colors border-b border-transparent hover:border-primary pb-1"
        >
          <span>{t.projects.viewAll}</span>
          <i className="fas fa-arrow-right"></i>
        </a>
      </div>

      <div className="space-y-32">
        {projects.map((project, i) => (
          <div
            key={i}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
          >
            <div
              className={`lg:col-span-7 relative group ${i % 2 !== 0 ? "lg:order-2" : ""}`}
            >
              <div
                className={`absolute inset-0 bg-${project.color}/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              ></div>
              <div className="glass-card rounded-[24px] p-4 relative overflow-hidden aspect-[16/10]">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-[16px] transition-all duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
            <div
              className={`lg:col-span-5 lg:pl-8 ${i % 2 !== 0 ? "lg:order-1 lg:pr-8" : ""}`}
            >
              <div
                className={`inline-block px-3 py-1 rounded-full bg-${project.color}/10 border border-${project.color}/20 text-${project.color} text-xs font-mono mb-6`}
              >
                {project.tag}
              </div>
              <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
              <p className="text-text-muted mb-8 leading-relaxed font-medium">
                {project.description}
              </p>

              <div className="mb-8">
                <h4 className="text-xs text-text-muted uppercase tracking-wider mb-3">
                  {t.projects.techStack}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span
                      key={j}
                      className="text-sm text-text-muted bg-surface border border-border-subtle px-3 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <a
                  href={project.link}
                  className="px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-bold shadow-lg hover:opacity-90 transition-all"
                >
                  {t.projects.viewCase}
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <i className="fab fa-github text-text-main"></i>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
