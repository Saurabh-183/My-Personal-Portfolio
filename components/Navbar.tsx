"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Palette, Check, RotateCcw, Sparkles } from "lucide-react";
import { PORTFOLIO_THEMES } from "@/lib/themes";
import { usePalette } from "@/app/ThemeProvider";

const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { paletteId, setPaletteId, customAccent, setCustomAccent, resetPalette } =
    usePalette();
  const [mounted, setMounted] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pickerOpen]);

  const isDark = !mounted || theme !== "light";
  const activePreset =
    PORTFOLIO_THEMES.find((t) => t.id === paletteId) ?? PORTFOLIO_THEMES[0];
  const activeAccentHex =
    customAccent || (isDark ? activePreset.dark.accent : activePreset.light.accent);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-16 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-[rgb(var(--bg-main-ch)/0.92)] backdrop-blur-xl border-b border-theme-border"
          : "bg-transparent"
      }`}
    >
      <Link
        href="#hero"
        className="font-mono text-theme-accent text-lg tracking-widest hover:opacity-80 transition-opacity"
      >
        SA_
      </Link>

      {/* Right side: Desktop links + Theme Studio + Mode Toggle + Mobile hamburger */}
      <div className="flex items-center gap-4 md:gap-8">
        <ul className="hidden md:flex items-center gap-9 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-theme-muted text-[0.8rem] tracking-[0.1em] uppercase font-medium hover:text-theme-accent transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {mounted && (
          <div ref={pickerRef} className="relative flex items-center gap-2">
            {/* UI Theme & Color Picker Button */}
            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              aria-label="Choose Portfolio UI Theme and Color"
              aria-expanded={pickerOpen}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(var(--accent-rgb),0.3)] bg-[rgb(var(--bg-card-ch)/0.9)] backdrop-blur-md text-theme-text hover:border-theme-accent hover:text-theme-accent transition-all text-xs font-mono shadow-sm"
            >
              <span
                className="w-2.5 h-2.5 rounded-full ring-2 ring-white/20 shrink-0"
                style={{ backgroundColor: activeAccentHex }}
              />
              <Palette size={14} className="text-theme-accent shrink-0" />
              <span className="hidden sm:inline tracking-wide">
                {customAccent ? "Custom" : activePreset.name}
              </span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full border border-[rgba(var(--accent-rgb),0.2)] bg-[rgb(var(--bg-card-ch)/0.85)] text-theme-muted hover:text-theme-accent hover:border-theme-accent/50 transition-all"
              aria-label="Toggle Dark or Light Mode"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Popover Theme Studio */}
            {pickerOpen && (
              <div className="absolute right-0 top-full mt-3 w-[320px] sm:w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[rgba(var(--accent-rgb),0.28)] bg-theme-card p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] z-50">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-theme-border">
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-theme-accent" />
                    <div>
                      <p className="text-sm font-bold text-theme-text leading-none">
                        Portfolio UI Theme
                      </p>
                      <p className="text-[11px] font-mono text-theme-muted mt-1">
                        Choose palette &amp; mode live
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetPalette}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-theme-muted hover:text-theme-accent hover:bg-theme-accent/10 transition-colors"
                    title="Reset to default theme"
                  >
                    <RotateCcw size={12} />
                    Reset
                  </button>
                </div>

                {/* Dark / Light Segmented Switcher */}
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-theme-bg border border-theme-border mb-3.5">
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      isDark
                        ? "bg-theme-accent text-theme-contrast font-bold shadow-sm"
                        : "text-theme-muted hover:text-theme-text"
                    }`}
                  >
                    <Moon size={13} />
                    Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      !isDark
                        ? "bg-theme-accent text-theme-contrast font-bold shadow-sm"
                        : "text-theme-muted hover:text-theme-text"
                    }`}
                  >
                    <Sun size={13} />
                    Light
                  </button>
                </div>

                {/* Preset Palettes Grid */}
                <div className="grid grid-cols-2 gap-2 mb-3.5">
                  {PORTFOLIO_THEMES.map((item) => {
                    const tokens = isDark ? item.dark : item.light;
                    const isSelected = !customAccent && paletteId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPaletteId(item.id)}
                        className={`text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                          isSelected
                            ? "border-theme-accent bg-theme-accent/10"
                            : "border-theme-border bg-[rgb(var(--bg-main-ch)/0.65)] hover:border-theme-accent/40 hover:bg-theme-hover"
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-lg shrink-0 mt-0.5 shadow-sm border border-white/15"
                          style={{
                            background: `linear-gradient(135deg, ${tokens.accent} 0%, ${tokens.accent2} 100%)`,
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-theme-text truncate">
                              {item.name}
                            </span>
                            {isSelected && (
                              <Check size={12} className="text-theme-accent shrink-0" />
                            )}
                          </div>
                          <p className="text-[10px] text-theme-muted truncate mt-0.5">
                            {item.tagline}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Picker */}
                <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-theme-border bg-[rgb(var(--bg-main-ch)/0.65)] hover:border-theme-accent/40 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-lg border border-white/20 shrink-0"
                      style={{ backgroundColor: activeAccentHex }}
                    />
                    <div>
                      <span className="text-xs font-semibold text-theme-text block">
                        Custom Accent Color
                      </span>
                      <span className="text-[10px] font-mono text-theme-muted uppercase">
                        {activeAccentHex}
                      </span>
                    </div>
                  </div>
                  <input
                    type="color"
                    value={activeAccentHex}
                    onChange={(e) => setCustomAccent(e.target.value)}
                    aria-label="Pick custom accent color"
                    className="w-8 h-7 rounded cursor-pointer bg-transparent border-0 p-0"
                  />
                </label>
              </div>
            )}
          </div>
        )}

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px bg-theme-accent transition-all ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-theme-accent transition-all ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-theme-accent transition-all ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 bg-theme-bg flex flex-col items-center justify-center gap-8 z-40">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-theme-text text-2xl font-bold hover:text-theme-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
