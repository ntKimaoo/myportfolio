"use client";

import React, { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const Experience = () => {
  const { t, language } = useLanguage();

  useEffect(() => {
    const initChart = () => {
      // @ts-ignore
      const Plotly = window.Plotly;
      if (!Plotly) return;

      const chartContainer = document.getElementById("chart-container");
      if (!chartContainer) return;

      const data = [
        {
          x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
          y: [450, 380, 290, 210, 150, 110, 85],
          type: "scatter",
          mode: "lines",
          fill: "tozeroy",
          line: {
            shape: "spline",
            smoothing: 1.3,
            color: "#3b82f6",
            width: 3,
          },
          fillcolor: "rgba(59, 130, 246, 0.1)",
          hoverinfo: "y",
        },
      ];

      const layout = {
        margin: { t: 40, r: 10, b: 20, l: 30 },
        plot_bgcolor: "transparent",
        paper_bgcolor: "transparent",
        showlegend: false,
        xaxis: {
          showgrid: false,
          showline: false,
          zeroline: false,
          tickfont: { color: "#9ca3af", size: 10 },
        },
        yaxis: {
          showgrid: true,
          gridcolor: "rgba(255, 255, 255, 0.05)",
          showline: false,
          zeroline: false,
          tickfont: { color: "#9ca3af", size: 10 },
        },
        hovermode: "closest",
      };

      const config = {
        responsive: true,
        displayModeBar: false,
        displaylogo: false,
      };

      Plotly.newPlot(chartContainer, data, layout, config);
    };

    const timer = setTimeout(initChart, 1000);
    return () => clearTimeout(timer);
  }, [language]);

  const experiences = [
    {
      period: language === "en" ? "Jan 2025 - June 2025" : "Th01/2025 - Th06/2025",
      role: language === "en" ? "Fullstack Developer (Intern)" : "Phát triển Fullstack (Thực tập)",
      company: "DENSO Vietnam",
      description: language === "en"
        ? "Developed and maintained ASP.NET MVC/.NET Core web applications. Built the DX Canteen management system from design to deployment, including an automated meal registration and 3-step approval workflow."
        : "Phát triển và bảo trì các ứng dụng web ASP.NET MVC/.NET Core. Xây dựng hệ thống quản lý DX Canteen từ khâu thiết kế đến triển khai, bao gồm đăng ký suất ăn tự động và quy trình phê duyệt 3 bước.",
      active: true,
    },
    {
      period: "2024",
      role: language === "en" ? "Excellent Student Academic Award" : "Giải thưởng Sinh viên Giỏi",
      company: "Software Engineering",
      description: language === "en"
        ? "Outstanding performance in core technical modules: Database Systems, Data Structures & Algorithms, and Operating Systems."
        : "Thành tích xuất sắc trong các học phần kỹ thuật cốt lõi: Hệ quản trị cơ sở dữ liệu, Cấu trúc dữ liệu & Giải thuật và Hệ điều hành.",
      active: false,
    },
  ];

  return (
    <SectionWrapper
      id="experience"
      className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative z-10 border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-3xl font-bold mb-12">
            {t.experience.title}{" "}
            <span className="font-playfair italic font-normal text-text-muted">
              {t.experience.subtitle}
            </span>
          </h2>
          <div className="relative pl-8 border-l border-white/10 space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative">
                <div
                  className={`absolute w-4 h-4 rounded-full border-4 border-background -left-[25px] top-1 ${exp.active ? "bg-primary" : "bg-white/20"}`}
                ></div>
                <div
                  className={`mb-1 text-sm font-mono ${exp.active ? "text-primary" : "text-text-muted"}`}
                >
                  {exp.period}
                </div>
                <h3 className="text-xl font-bold text-text-main mb-1">
                  {exp.role}
                </h3>
                <div className="text-sm text-text-muted mb-4">
                  {exp.company}
                </div>
                <p className="text-sm text-text-muted/80 leading-relaxed font-medium">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-12">
            {t.experience.impact}{" "}
            <span className="font-playfair italic font-normal text-text-muted">
              {t.experience.impactSubtitle}
            </span>
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass-card p-6 rounded-2xl flex flex-col justify-center items-center text-center">
              <div className="text-4xl font-bold text-text-main mb-2 font-mono">
                500<span className="text-primary text-2xl">ms</span>
              </div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-bold">
                {t.experience.latency}
              </div>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col justify-center items-center text-center">
              <div className="text-4xl font-bold text-text-main mb-2 font-mono">
                100<span className="text-accent text-2xl">%</span>
              </div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-bold">
                {t.experience.agile}
              </div>
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl w-full h-[300px] relative overflow-hidden">
            <div className="absolute top-6 left-6 z-10 text-left">
              <h4 className="text-sm font-bold text-text-main">
                {t.experience.efficiency}
              </h4>
              <p className="text-xs text-text-muted font-medium">
                {t.experience.optimization}
              </p>
            </div>
            <div id="chart-container" className="w-full h-full pt-8"></div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
