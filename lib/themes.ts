export interface ThemePaletteTokens {
  bgMain: string;
  bgCard: string;
  bgCardHover: string;
  textMain: string;
  textMuted: string;
  accent: string;
  accent2: string;
  accentContrast: string;
}

export interface PortfolioTheme {
  id: string;
  name: string;
  tagline: string;
  dark: ThemePaletteTokens;
  light: ThemePaletteTokens;
}

export const DEFAULT_THEME_ID = "cyber-mint";

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: "cyber-mint",
    name: "Cyber Mint",
    tagline: "Classic Grid · Cyan",
    dark: {
      bgMain: "#050a0e",
      bgCard: "#0a1118",
      bgCardHover: "#0f1922",
      textMain: "#e8f4f8",
      textMuted: "#7a99a8",
      accent: "#00f5d4",
      accent2: "#38bdf8",
      accentContrast: "#050a0e",
    },
    light: {
      bgMain: "#f8fafc",
      bgCard: "#ffffff",
      bgCardHover: "#f1f5f9",
      textMain: "#0f172a",
      textMuted: "#64748b",
      accent: "#2563eb",
      accent2: "#38bdf8",
      accentContrast: "#ffffff",
    },
  },
  {
    id: "midnight-violet",
    name: "Midnight Violet",
    tagline: "Linear & Vercel Studio",
    dark: {
      bgMain: "#07060f",
      bgCard: "#0e0c1c",
      bgCardHover: "#151229",
      textMain: "#f1edff",
      textMuted: "#9b92bd",
      accent: "#a855f7",
      accent2: "#38bdf8",
      accentContrast: "#ffffff",
    },
    light: {
      bgMain: "#faf8ff",
      bgCard: "#ffffff",
      bgCardHover: "#f3efff",
      textMain: "#130f26",
      textMuted: "#645c85",
      accent: "#7c3aed",
      accent2: "#0ea5e9",
      accentContrast: "#ffffff",
    },
  },
  {
    id: "emerald-matrix",
    name: "Emerald Matrix",
    tagline: "Supabase Dev Dark",
    dark: {
      bgMain: "#040c09",
      bgCard: "#091611",
      bgCardHover: "#0e2119",
      textMain: "#e7f7f0",
      textMuted: "#7ba594",
      accent: "#10b981",
      accent2: "#2dd4bf",
      accentContrast: "#03120c",
    },
    light: {
      bgMain: "#f6fbf9",
      bgCard: "#ffffff",
      bgCardHover: "#ecf7f2",
      textMain: "#091f16",
      textMuted: "#507063",
      accent: "#059669",
      accent2: "#0d9488",
      accentContrast: "#ffffff",
    },
  },
  {
    id: "solar-amber",
    name: "Solar Amber",
    tagline: "Raycast Copper Glow",
    dark: {
      bgMain: "#0c0804",
      bgCard: "#161009",
      bgCardHover: "#21180e",
      textMain: "#fdf5e6",
      textMuted: "#b09a7d",
      accent: "#f59e0b",
      accent2: "#fb7185",
      accentContrast: "#0c0804",
    },
    light: {
      bgMain: "#fffcf7",
      bgCard: "#ffffff",
      bgCardHover: "#fef6e8",
      textMain: "#1c1409",
      textMuted: "#786349",
      accent: "#d97706",
      accent2: "#e11d48",
      accentContrast: "#ffffff",
    },
  },
  {
    id: "crimson-noir",
    name: "Crimson Noir",
    tagline: "Editorial Neon Rose",
    dark: {
      bgMain: "#0c0508",
      bgCard: "#160a10",
      bgCardHover: "#210f18",
      textMain: "#fceef2",
      textMuted: "#ad8392",
      accent: "#fb7185",
      accent2: "#c084fc",
      accentContrast: "#0c0508",
    },
    light: {
      bgMain: "#fff8fa",
      bgCard: "#ffffff",
      bgCardHover: "#ffeef3",
      textMain: "#1f0a12",
      textMuted: "#785260",
      accent: "#e11d48",
      accent2: "#9333ea",
      accentContrast: "#ffffff",
    },
  },
  {
    id: "arctic-sky",
    name: "Arctic Sky",
    tagline: "Stripe & Apple Crisp",
    dark: {
      bgMain: "#040912",
      bgCard: "#091220",
      bgCardHover: "#0f1c30",
      textMain: "#ebf5ff",
      textMuted: "#7c96b3",
      accent: "#38bdf8",
      accent2: "#818cf8",
      accentContrast: "#040912",
    },
    light: {
      bgMain: "#f5faff",
      bgCard: "#ffffff",
      bgCardHover: "#eaf4ff",
      textMain: "#09192b",
      textMuted: "#526d8a",
      accent: "#0284c7",
      accent2: "#4f46e5",
      accentContrast: "#ffffff",
    },
  },
];

export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0, 245, 212];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function getContrastHex(hex: string): string {
  const [r, g, b] = hexToRgbTuple(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#050a0e" : "#ffffff";
}

export function applyPortfolioTheme(
  themeId: string,
  mode: "dark" | "light",
  customAccent?: string | null
) {
  if (typeof document === "undefined") return;
  const preset =
    PORTFOLIO_THEMES.find((t) => t.id === themeId) ?? PORTFOLIO_THEMES[0];
  const base = mode === "dark" ? preset.dark : preset.light;

  const accent = customAccent || base.accent;
  const accent2 = customAccent || base.accent2;
  const contrast = customAccent ? getContrastHex(customAccent) : base.accentContrast;
  const [r, g, b] = hexToRgbTuple(accent);
  const [r2, g2, b2] = hexToRgbTuple(accent2);
  const bgMainRgb = hexToRgbTuple(base.bgMain).join(" ");
  const bgCardRgb = hexToRgbTuple(base.bgCard).join(" ");
  const bgHoverRgb = hexToRgbTuple(base.bgCardHover).join(" ");
  const textMainRgb = hexToRgbTuple(base.textMain).join(" ");
  const textMutedRgb = hexToRgbTuple(base.textMuted).join(" ");
  const contrastRgb = hexToRgbTuple(contrast).join(" ");

  const root = document.documentElement;
  root.setAttribute("data-palette", customAccent ? "custom" : preset.id);
  root.style.setProperty("--bg-main", base.bgMain);
  root.style.setProperty("--bg-main-ch", bgMainRgb);
  root.style.setProperty("--bg-card", base.bgCard);
  root.style.setProperty("--bg-card-ch", bgCardRgb);
  root.style.setProperty("--bg-card-hover", base.bgCardHover);
  root.style.setProperty("--bg-card-hover-ch", bgHoverRgb);
  root.style.setProperty("--text-main", base.textMain);
  root.style.setProperty("--text-main-ch", textMainRgb);
  root.style.setProperty("--text-muted", base.textMuted);
  root.style.setProperty("--text-muted-ch", textMutedRgb);
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-rgb", `${r}, ${g}, ${b}`);
  root.style.setProperty("--accent-ch", `${r} ${g} ${b}`);
  root.style.setProperty("--accent-2-rgb", `${r2}, ${g2}, ${b2}`);
  root.style.setProperty("--accent-contrast", contrast);
  root.style.setProperty("--accent-contrast-ch", contrastRgb);
  root.style.setProperty(
    "--border-subtle",
    mode === "dark" ? `rgba(${r}, ${g}, ${b}, 0.18)` : "rgba(15, 23, 42, 0.1)"
  );
}
