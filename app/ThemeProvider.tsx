"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from "next-themes";
import {
  applyPortfolioTheme,
  DEFAULT_THEME_ID,
  PORTFOLIO_THEMES,
} from "@/lib/themes";

interface PaletteContextValue {
  paletteId: string;
  setPaletteId: (id: string) => void;
  customAccent: string | null;
  setCustomAccent: (hex: string | null) => void;
  resetPalette: () => void;
}

const PaletteContext = createContext<PaletteContextValue>({
  paletteId: DEFAULT_THEME_ID,
  setPaletteId: () => {},
  customAccent: null,
  setCustomAccent: () => {},
  resetPalette: () => {},
});

const PALETTE_STORAGE_KEY = "sa-portfolio-palette";
const CUSTOM_COLOR_STORAGE_KEY = "sa-portfolio-custom-accent";

function PaletteSync({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [paletteId, setPaletteIdState] = useState<string>(DEFAULT_THEME_ID);
  const [customAccent, setCustomAccentState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedPalette = localStorage.getItem(PALETTE_STORAGE_KEY);
      const savedCustom = localStorage.getItem(CUSTOM_COLOR_STORAGE_KEY);
      if (
        savedPalette &&
        PORTFOLIO_THEMES.some((t) => t.id === savedPalette)
      ) {
        setPaletteIdState(savedPalette);
      }
      if (savedCustom && /^#[0-9a-fA-F]{6}$/.test(savedCustom)) {
        setCustomAccentState(savedCustom);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const mode = resolvedTheme === "light" ? "light" : "dark";
    applyPortfolioTheme(paletteId, mode, customAccent);
  }, [paletteId, customAccent, resolvedTheme, hydrated]);

  const setPaletteId = (id: string) => {
    setPaletteIdState(id);
    setCustomAccentState(null);
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, id);
      localStorage.removeItem(CUSTOM_COLOR_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const setCustomAccent = (hex: string | null) => {
    setCustomAccentState(hex);
    try {
      if (hex) {
        localStorage.setItem(CUSTOM_COLOR_STORAGE_KEY, hex);
      } else {
        localStorage.removeItem(CUSTOM_COLOR_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const resetPalette = () => {
    setPaletteId(DEFAULT_THEME_ID);
  };

  return (
    <PaletteContext.Provider
      value={{
        paletteId,
        setPaletteId,
        customAccent,
        setCustomAccent,
        resetPalette,
      }}
    >
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  return useContext(PaletteContext);
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <PaletteSync>{children}</PaletteSync>
    </NextThemesProvider>
  );
}
