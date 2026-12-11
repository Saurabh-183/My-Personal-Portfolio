"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { portfolioData } from "@/lib/data";
import { motion } from "framer-motion";

const bubbleData = [
  { size: 40, left: 10, duration: 15, delay: 0 },
  { size: 80, left: 25, duration: 20, delay: 2 },
  { size: 30, left: 40, duration: 12, delay: 5 },
  { size: 60, left: 65, duration: 18, delay: 1 },
  { size: 50, left: 80, duration: 16, delay: 4 },
  { size: 90, left: 90, duration: 22, delay: 0 },
  { size: 45, left: 50, duration: 14, delay: 3 },
  { size: 25, left: 15, duration: 10, delay: 1 },
  { size: 70, left: 75, duration: 19, delay: 6 },
  { size: 35, left: 35, duration: 13, delay: 2 },
];

const PORTRAIT_MASK_STYLE: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 86%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 86%, transparent 100%)",
  WebkitMaskComposite: "source-in",
};

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="hero" className="relative min-h-screen">
      
      {/* ----------------- UNIVERSAL BACKGROUND ANIMATIONS ----------------- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        
        {/* 1. Floating Upward Bubbles */}
        {bubbleData.map((b, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-slate-300 dark:border-theme-accent/20 bg-slate-200/50 dark:bg-theme-accent/10 backdrop-blur-[2px]"
            style={{
              width: b.size,
              height: b.size,
              left: `${b.left}%`,
              bottom: -100,
            }}
            animate={{
              y: [0, -1200],
              x: [0, 30, -30, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: b.duration,
              repeat: Infinity,
              ease: "linear",
              delay: b.delay,
            }}
          />
        ))}

        {/* 2. Floating Animated Small Particles */}
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }} 
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-theme-accent blur-sm"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.5, 0.2] }} 
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/3 w-4 h-4 rounded-full bg-theme-accent blur-md"
        />

        {/* 3. Floating 3D Ball Animations */}
        <motion.div
          animate={{ y: [0, -40, 0], x: [0, 20, 0], rotate: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.65), rgba(var(--accent-rgb), 0.38) 45%, rgba(var(--accent-2-rgb), 0.14) 80%, transparent)",
            boxShadow:
              "0 20px 40px -10px rgba(var(--accent-rgb), 0.25), inset -10px -10px 20px rgba(0,0,0,0.3)",
          }}
        />

        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[25%] left-[5%] w-20 h-20 rounded-full pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), rgba(var(--accent-rgb), 0.35) 45%, rgba(var(--accent-2-rgb), 0.14) 80%, transparent)",
            boxShadow:
              "0 10px 20px -5px rgba(var(--accent-rgb), 0.22), inset -5px -5px 10px rgba(0,0,0,0.3)",
          }}
        />

      </div>

      {/* ----------------- DARK MODE UI ----------------- */}
      <div className="hidden dark:block min-h-screen px-8 md:px-16 relative overflow-hidden pointer-events-none">
        
        {/* Content */}
        <div className="relative z-10 max-w-2xl pt-32 h-full flex flex-col justify-center min-h-screen pointer-events-auto">
          <div className="flex flex-wrap items-center gap-3 mb-6 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="w-10 h-px bg-theme-accent" />
              <span className="font-mono text-theme-accent text-xs tracking-[0.2em] uppercase">
                {personal.role}
              </span>
            </div>
            {personal.noticePeriod && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent/10 border border-theme-accent/30 text-theme-accent text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse" />
                {personal.noticePeriod}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-extrabold leading-none mb-4 tracking-tight animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Saurabh
            <span className="text-theme-accent block">Agnihotri</span>
          </h1>

          <p className="font-mono text-theme-muted text-sm md:text-base mb-6 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            React.js · Next.js · Node.js · Tailwind CSS · MySQL
          </p>

          <p className="text-theme-muted text-base md:text-lg leading-relaxed max-w-lg mb-10 font-light animate-fade-up" style={{ animationDelay: "0.6s" }}>
            {personal.summary}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.8s" }}>
            <a
              href="#projects"
              className="clip-btn px-8 py-3 bg-theme-accent text-theme-contrast font-bold text-sm tracking-wide hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(var(--accent-rgb),0.3)] transition-all"
            >
              View Projects
            </a>
            <a
              href={personal.resume || "https://drive.google.com/file/d/1qVB4yCz0UhHOiTtZUdHW2XlhbMVbR0kS/view?usp=sharing"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-theme-accent text-theme-accent font-semibold text-sm tracking-wide hover:bg-theme-accent/10 hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              View Resume
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-14 pt-8 border-t border-[rgba(var(--accent-rgb),0.1)] animate-fade-up" style={{ animationDelay: "1s" }}>
            <div>
              <div className="text-2xl font-bold text-theme-accent">2+</div>
              <div className="text-xs text-theme-muted font-mono tracking-wider uppercase mt-0.5">Years Exp.</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-theme-accent">9+</div>
              <div className="text-xs text-theme-muted font-mono tracking-wider uppercase mt-0.5">Projects</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-theme-accent">8.1</div>
              <div className="text-xs text-theme-muted font-mono tracking-wider uppercase mt-0.5">CGPA</div>
            </div>
          </div>
        </div>

        {/* Photo */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="hidden lg:block absolute right-[6%] top-[25%] -translate-y-1/2 z-10 animate-fade-up pointer-events-auto"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="relative w-[360px] xl:w-[420px]">
            {/* Soft ambient background glow */}
            <div className="absolute inset-0 rounded-full bg-theme-accent/15 blur-3xl scale-110 pointer-events-none" />
            <div className="relative w-full rounded-3xl overflow-hidden" style={PORTRAIT_MASK_STYLE}>
              <Image
                src={personal.avatarDark}
                alt="Saurabh Agnihotri"
                width={420}
                height={420}
                className="w-full h-auto object-cover saturate-110"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* ----------------- LIGHT MODE UI ----------------- */}
      <div className="block dark:hidden min-h-screen px-8 md:px-16 relative border-b border-slate-200 overflow-hidden pointer-events-none">
        
        <div className="relative z-10 max-w-6xl mx-auto pt-32 h-full flex flex-col lg:flex-row items-center justify-between min-h-screen gap-12 pointer-events-auto">
          
          {/* Text Content */}
          <div className="flex-1 text-left">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 font-mono text-xs font-semibold uppercase tracking-wider rounded-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse" />
                {personal.role}
              </div>
              {personal.noticePeriod && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-semibold rounded-md shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {personal.noticePeriod}
                </div>
              )}
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 font-sans">
              Hi, I'm <br/><span className="text-theme-accent">Saurabh.</span>
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed max-w-xl mb-8 font-medium">
              {personal.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {['React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'MySQL'].map(tech => (
                <span key={tech} className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 font-mono text-xs font-semibold shadow-sm rounded-sm">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3.5 bg-slate-900 text-white font-medium text-sm hover:bg-theme-accent hover:text-theme-contrast transition-colors rounded-sm shadow-md"
              >
                Explore Projects
              </a>
              <a
                href={personal.resume || "https://drive.google.com/file/d/1qVB4yCz0UhHOiTtZUdHW2XlhbMVbR0kS/view?usp=sharing"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-white text-slate-900 border border-slate-200 font-medium text-sm hover:bg-slate-50 transition-colors rounded-sm shadow-sm"
              >
                View Resume
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14 pt-8 border-t border-slate-200">
              <div>
                <div className="text-2xl font-bold text-slate-900">2+</div>
                <div className="text-xs text-slate-500 font-mono tracking-wider uppercase mt-1 font-semibold">Years Exp.</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">9+</div>
                <div className="text-xs text-slate-500 font-mono tracking-wider uppercase mt-1 font-semibold">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">8.1</div>
                <div className="text-xs text-slate-500 font-mono tracking-wider uppercase mt-1 font-semibold">CGPA</div>
              </div>
            </div>
          </div>

          {/* Profile Image - Full size, borderless with soft edge transparency */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-full lg:w-[420px] relative mt-12 lg:mt-0 flex items-center justify-center"
          >
            {/* Soft ambient background glow */}
            <div className="absolute inset-4 rounded-full bg-theme-accent/10 blur-3xl pointer-events-none" />
            <div
              className="relative w-[320px] sm:w-[380px] lg:w-[420px] rounded-3xl overflow-hidden"
              style={PORTRAIT_MASK_STYLE}
            >
              <Image
                src={personal.avatarLight}
                alt="Saurabh Agnihotri"
                width={420}
                height={420}
                className="w-full h-auto object-cover brightness-[1.04] contrast-[1.04] saturate-[1.08] transition-all duration-500"
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}