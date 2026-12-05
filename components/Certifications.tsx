"use client";

import { useRef } from "react";
import { portfolioData } from "@/lib/data";
import { getCornerMotionProps, SHORT_IN_VIEW_OPTIONS } from "@/lib/motion";
import SectionHeader from "./SectionHeader";
import { motion, useInView } from "framer-motion";

export default function Certifications() {
  const certRef = useRef<HTMLDivElement>(null);
  const hobbiesRef = useRef<HTMLDivElement>(null);
  const isCertInView = useInView(certRef, SHORT_IN_VIEW_OPTIONS);
  const isHobbiesInView = useInView(hobbiesRef, SHORT_IN_VIEW_OPTIONS);

  return (
    <section
      id="certifications"
      className="py-28 px-8 md:px-16 bg-theme-bg overflow-x-clip"
    >
      <SectionHeader num="04" title="Certifications" />

      <div
        ref={certRef}
        className="grid max-w-6xl mx-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        {portfolioData.certifications.map((cert, i) => (
          <motion.div
            key={cert.name}
            {...getCornerMotionProps(i, 5, isCertInView)}
            className="h-full"
          >
            <div
              data-hover
              className="bg-theme-card border border-[rgba(var(--accent-rgb),0.15)] p-6 flex flex-col gap-2 transition-all duration-300 hover:border-[rgba(var(--accent-rgb),0.35)] hover:bg-theme-hover hover:-translate-y-1 h-full"
            >
              {/* <span className="text-2xl">{cert.icon}</span> */}
              <p className="font-semibold text-sm leading-tight text-theme-text">{cert.name}</p>
              <p className="font-mono text-theme-accent text-[0.65rem] tracking-wider uppercase">{cert.issuer}</p>
              <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-theme-accent hover:underline mt-auto pt-1" >View </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hobbies */}
      <div ref={hobbiesRef} className="mt-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-5 mb-6">
          <span className="font-mono text-theme-accent text-xs opacity-50 tracking-widest">05</span>
          <h2 className="text-xl font-bold tracking-tight">Hobbies & Interests</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {portfolioData.hobbies.map((hobby, i) => (
            <motion.span
              key={hobby}
              {...getCornerMotionProps(i, 5, isHobbiesInView, undefined, 0.035)}
              className="px-5 py-2 bg-[rgba(var(--accent-rgb),0.04)] border border-[rgba(var(--accent-rgb),0.12)] text-theme-muted text-sm font-medium hover:text-theme-accent hover:border-[rgba(var(--accent-rgb),0.3)] transition-colors cursor-default inline-block"
            >
              {hobby}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
