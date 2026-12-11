"use client";

import { useRef, useState } from "react";
import { portfolioData } from "@/lib/data";
import { CARDS_IN_VIEW_OPTIONS, getCornerMotionProps } from "@/lib/motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { motion, useInView } from "framer-motion";

const categories = ["All", "Next.js", "React", "PHP"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, CARDS_IN_VIEW_OPTIONS);

  const filteredProjects = portfolioData.projects.filter((project) => {
    if (activeFilter === "All") return true;
    return project.stack.some((tech) =>
      tech.toLowerCase().includes(activeFilter.toLowerCase())
    );
  });

  return (
    <section
      id="projects"
      className="py-28 px-8 md:px-16 relative bg-transparent overflow-x-clip"
    >
      <SectionHeader num="03" title="Key Projects" />

      {/* ----------------- FILTER BAR (DARK MODE) ----------------- */}
      <div className="hidden dark:block">
        <Reveal>
          <div className="flex flex-wrap gap-4 mb-12 border-b border-[rgba(var(--accent-rgb),0.12)] pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-mono text-xs tracking-wider uppercase pb-2 relative transition-colors duration-300 ${
                  activeFilter === cat ? "text-theme-accent" : "text-theme-muted hover:text-white"
                }`}
              >
                {cat}
                {activeFilter === cat && (
                  <motion.div
                    layoutId="activeFilterDark"
                    className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-theme-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ----------------- FILTER BAR (LIGHT MODE) ----------------- */}
      <div className="block dark:hidden max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${
                  activeFilter === cat
                    ? "bg-theme-accent text-theme-contrast shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ----------------- CARDS GRIDS (OBSERVED FOR SCROLL REVEAL) ----------------- */}
      <div ref={cardsRef}>
        {/* Dark Mode Grid */}
        <div className="hidden dark:block">
          <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.num}
                {...getCornerMotionProps(i, 3, isInView)}
                className="h-full"
              >
                  <div
                    data-hover
                    className="group bg-theme-hover border border-[rgba(var(--accent-rgb),0.15)] p-7 flex flex-col gap-4 relative overflow-hidden transition-all duration-300 hover:border-[rgba(var(--accent-rgb),0.38)] hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(var(--accent-rgb),0.12)] h-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[rgba(var(--accent-rgb),0.03)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <div className="flex items-center justify-between gap-2 relative z-10">
                      <span className="font-mono text-[0.62rem] text-theme-accent opacity-50 tracking-[0.25em]">
                        PROJECT / {project.num}
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        {"status" in project && project.status && (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] text-amber-300 border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 tracking-widest uppercase">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                            {project.status}
                          </span>
                        )}
                        {project.featured && (
                          <span className="font-mono text-[0.6rem] text-theme-accent border border-[rgba(var(--accent-rgb),0.3)] px-2 py-0.5 tracking-widest">
                            FEATURED
                          </span>
                        )}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold leading-tight group-hover:text-theme-accent transition-colors duration-200 text-theme-text">
                      {project.title}
                    </h3>
                    <p className="text-theme-muted text-sm leading-relaxed font-light flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className="font-mono text-[0.62rem] text-theme-accent border border-[rgba(var(--accent-rgb),0.22)] px-2 py-0.5 tracking-wide"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    {(project.live || project.github) && (
                      <a
                        href={project.live || project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-theme-accent flex items-center gap-2 group/link w-fit hover:gap-3 transition-all duration-200 mt-2"
                      >
                        {project.live || (project.github && project.github.includes("vercel.app")) ? "Live Demo" : "View Project"}
                        <span className="group-hover/link:translate-x-1 transition-transform duration-200">→</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
          </div>
        </div>

        {/* Light Mode Grid */}
        <div className="block dark:hidden max-w-6xl mx-auto">
          <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.num}
                {...getCornerMotionProps(i, 2, isInView)}
                className="h-full"
              >
                  <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 h-full flex flex-col group relative overflow-hidden">

                    {/* Decorative background circle */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-theme-accent/10 rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                    {(project.featured || ("status" in project && project.status)) && (
                      <div className="mb-4 flex flex-wrap items-center gap-2 relative z-10">
                        {project.featured && (
                          <span className="px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold uppercase tracking-wider rounded-full border border-amber-100">
                            Featured
                          </span>
                        )}
                        {"status" in project && project.status && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-theme-accent/10 text-theme-accent text-xs font-bold uppercase tracking-wider rounded-full border border-theme-accent/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-theme-accent animate-pulse" />
                            {project.status}
                          </span>
                        )}
                      </div>
                    )}

                    <h3 className="text-2xl font-extrabold text-slate-900 mb-4 group-hover:text-theme-accent transition-colors relative z-10">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 text-base leading-relaxed mb-8 flex-1 relative z-10">
                      {project.description}
                    </p>

                    <div className="mt-auto relative z-10">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.stack.map((s) => (
                          <span
                            key={s}
                            className="px-3 py-1 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-md"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {(project.live || project.github) && (
                        <a
                          href={project.live || project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-full px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-theme-accent hover:text-theme-contrast transition-colors shadow-md"
                        >
                          {project.live || (project.github && project.github.includes("vercel.app")) ? "Launch Live Demo" : "View Source Code"}
                        </a>
                      )}
                    </div>

                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </div>

    </section>
  );
}
