"use client";

import { useRef } from "react";
import { portfolioData } from "@/lib/data";
import { CARDS_IN_VIEW_OPTIONS, getCornerMotionProps, SHORT_IN_VIEW_OPTIONS } from "@/lib/motion";
import SectionHeader from "./SectionHeader";
import { motion, useInView } from "framer-motion";

export default function Experience() {
  const experiences = portfolioData.experience;
  const darkExpRef = useRef<HTMLDivElement>(null);
  const darkEduRef = useRef<HTMLDivElement>(null);
  const lightExpRef = useRef<HTMLDivElement>(null);
  const lightEduRef = useRef<HTMLDivElement>(null);

  const isDarkExpInView = useInView(darkExpRef, CARDS_IN_VIEW_OPTIONS);
  const isDarkEduInView = useInView(darkEduRef, SHORT_IN_VIEW_OPTIONS);
  const isLightExpInView = useInView(lightExpRef, CARDS_IN_VIEW_OPTIONS);
  const isLightEduInView = useInView(lightEduRef, SHORT_IN_VIEW_OPTIONS);
  
  const educationItems = [
    {
      type: "Education",
      degree: portfolioData.education.degree,
      institution: portfolioData.education.university,
      location: portfolioData.education.location,
      period: portfolioData.education.period,
      highlightLabel: "CGPA",
      highlightValue: portfolioData.education.cgpa,
    },
    {
      type: "Intermediate",
      degree: portfolioData.intermediate.degree,
      institution: portfolioData.intermediate.school,
      location: portfolioData.intermediate.location,
      period: portfolioData.intermediate.period,
      highlightLabel: "Percentage",
      highlightValue: portfolioData.intermediate.cgpa,
    },
    {
      type: "High School",
      degree: portfolioData.highschool.degree,
      institution: portfolioData.highschool.school,
      location: portfolioData.highschool.location,
      period: portfolioData.highschool.period,
      highlightLabel: "Percentage",
      highlightValue: portfolioData.highschool.cgpa,
    }
  ];

  return (
    <section id="experience" className="py-28 px-8 md:px-16 relative bg-transparent overflow-x-clip">
      <SectionHeader num="02" title="Experience & Education" />

      {/* ----------------- DARK MODE UI ----------------- */}
      <div className="hidden dark:block max-w-5xl mx-auto relative">
        <div className="hidden md:block absolute left-[220px] top-4 bottom-0 w-px bg-gradient-to-b from-theme-accent via-[rgba(var(--accent-rgb),0.2)] to-transparent" />
        <div className="flex flex-col gap-16">
          <div ref={darkExpRef} className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-20 relative group">
                <div className="hidden md:block absolute left-[220px] top-2 w-3 h-3 bg-theme-bg border-2 border-theme-accent rounded-full transform -translate-x-[6px] group-hover:bg-theme-accent group-hover:shadow-[0_0_15px_rgba(var(--accent-rgb),0.8)] transition-all duration-300 z-10" />
                <motion.div
                  {...getCornerMotionProps(i, 2, isDarkExpInView, {
                    x: -140,
                    y: i % 2 === 0 ? -70 : 70,
                    rotate: i % 2 === 0 ? -4 : 4,
                    scale: 0.85,
                  })}
                  className="pt-1"
                >
                  <p className="font-mono text-theme-accent text-sm leading-relaxed">{exp.period}</p>
                  {"status" in exp && exp.status && (
                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-theme-accent/10 text-theme-accent border border-theme-accent/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-theme-accent animate-pulse" />
                        {exp.status}
                      </span>
                    </div>
                  )}
                  <p className="text-theme-muted text-xs font-mono mt-2 opacity-70">{exp.location}</p>
                </motion.div>
                <motion.div
                  {...getCornerMotionProps(i, 2, isDarkExpInView, {
                    x: 230,
                    y: i % 2 === 0 ? -110 : 110,
                    rotate: i % 2 === 0 ? 5 : -5,
                    scale: 0.84,
                  })}
                  className="bg-theme-card border border-[rgba(var(--accent-rgb),0.1)] p-8 rounded-sm hover:border-[rgba(var(--accent-rgb),0.3)] transition-colors relative"
                >
                  <div className="hidden md:block absolute top-3 -left-[9px] w-4 h-4 bg-theme-card border-l border-b border-[rgba(var(--accent-rgb),0.1)] transform rotate-45 group-hover:border-[rgba(var(--accent-rgb),0.3)] transition-colors" />
                  <h3 className="text-2xl font-bold mb-1">{exp.company}</h3>
                  <p className="font-mono text-theme-accent text-sm mb-6">{exp.role}</p>
                  <ul className="space-y-3">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-theme-muted text-[0.95rem] leading-relaxed font-light pl-5 relative">
                        <span className="absolute left-0 text-theme-accent">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(var(--accent-rgb),0.1)] to-transparent my-4" />

          <div ref={darkEduRef} className="flex flex-col gap-12">
            {educationItems.map((item, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-20 relative group">
                <div className="hidden md:block absolute left-[220px] top-2 w-3 h-3 bg-theme-bg border-2 border-theme-muted rounded-full transform -translate-x-[6px] group-hover:bg-theme-accent group-hover:border-theme-accent group-hover:shadow-[0_0_15px_rgba(var(--accent-rgb),0.8)] transition-all duration-300 z-10" />
                <motion.div
                  {...getCornerMotionProps(i, 2, isDarkEduInView, {
                    x: -140,
                    y: i % 2 === 0 ? -70 : 70,
                    rotate: i % 2 === 0 ? -4 : 4,
                    scale: 0.85,
                  })}
                  className="pt-1"
                >
                  <p className="font-mono text-theme-muted group-hover:text-theme-accent transition-colors text-sm leading-relaxed">{item.period}</p>
                  <p className="text-theme-muted text-xs font-mono mt-2 opacity-70">{item.location}</p>
                </motion.div>
                <motion.div
                  {...getCornerMotionProps(i, 2, isDarkEduInView, {
                    x: 230,
                    y: i % 2 === 0 ? -110 : 110,
                    rotate: i % 2 === 0 ? 5 : -5,
                    scale: 0.84,
                  })}
                  className="bg-theme-card border border-[rgba(var(--accent-rgb),0.08)] p-8 rounded-sm hover:border-[rgba(var(--accent-rgb),0.25)] transition-colors relative"
                >
                  <div className="hidden md:block absolute top-3 -left-[9px] w-4 h-4 bg-theme-card border-l border-b border-[rgba(var(--accent-rgb),0.08)] transform rotate-45 group-hover:border-[rgba(var(--accent-rgb),0.25)] transition-colors" />
                  <span className="text-xs font-mono text-theme-accent mb-2 block tracking-widest uppercase opacity-60">{item.type}</span>
                  <h3 className="text-xl font-bold mb-1 text-theme-text">{item.degree}</h3>
                  <p className="font-mono text-theme-muted text-sm mb-6">{item.institution}</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-[rgba(var(--accent-rgb),0.05)] border border-[rgba(var(--accent-rgb),0.15)]">
                    <span className="text-theme-accent font-mono text-sm">{item.highlightLabel}</span>
                    <span className="text-theme-text font-bold">{item.highlightValue}</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ----------------- LIGHT MODE UI ----------------- */}
      <div className="block dark:hidden max-w-6xl mx-auto">
        <div className="space-y-16">
          
          {/* Work Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center gap-2">
              <span className="w-8 h-1 bg-theme-accent rounded-full"></span>
              Work Experience
            </h3>
            <div ref={lightExpRef} className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  {...getCornerMotionProps(i, 2, isLightExpInView, {
                    x: i % 2 === 0 ? -220 : 220,
                    y: i % 2 === 0 ? -90 : 90,
                    rotate: i % 2 === 0 ? -5 : 5,
                    scale: 0.85,
                  })}
                >
                  <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                        <p className="text-theme-accent font-medium">{exp.company}</p>
                      </div>
                      <div className="text-left md:text-right">
                        <div className="flex flex-wrap items-center md:justify-end gap-2 mb-1">
                          <span className="inline-block px-3 py-1 bg-theme-accent/10 text-theme-accent rounded-full text-sm font-medium">
                            {exp.period}
                          </span>
                          {"status" in exp && exp.status && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              {exp.status}
                            </span>
                          )}
                        </div>
                        <p className="text-slate-500 text-sm">{exp.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 mt-6">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-slate-600 text-[0.95rem] leading-relaxed flex items-start gap-3">
                          <span className="text-theme-accent font-bold mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8 pt-8">
            <h3 className="text-2xl font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center gap-2">
              <span className="w-8 h-1 bg-theme-accent rounded-full"></span>
              Education
            </h3>
            <div ref={lightEduRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {educationItems.map((item, i) => (
                <motion.div
                  key={i}
                  {...getCornerMotionProps(i, 2, isLightEduInView)}
                  className="h-full"
                >
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                    <span className="text-xs font-bold text-theme-accent mb-2 uppercase tracking-wider">{item.type}</span>
                    <h4 className="text-lg font-bold text-slate-900 leading-snug mb-1">{item.degree}</h4>
                    <p className="text-slate-600 font-medium text-sm mb-4">{item.institution}</p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="text-sm text-slate-500">{item.period}</div>
                      <div className="px-3 py-1 bg-theme-accent/10 text-theme-accent rounded-lg text-sm font-bold">
                        {item.highlightLabel}: {item.highlightValue}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
