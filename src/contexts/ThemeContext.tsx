import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  CUSTOM_VAR_KEYS,
  customThemeVars,
  isHexColor,
  normaliseCustomTheme,
  type CustomTheme,
} from "@/services/customTheme";

type Theme = "light" | "dark";
export type Palette =
  | "indigo"
  | "forest"
  | "ocean"
  | "sand"
  | "berry"
  | "custom";
export type Contrast = "normal" | "high";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
  palette: Palette;
  setPalette: (palette: Palette) => void;
  contrast: Contrast;
  setContrast: (contrast: Contrast) => void;
  colorblind: boolean;
  setColorblind: (value: boolean) => void;
  /** Cam panellerin saydamlığı (20-100). 100 = tasarımdaki gibi. */
  glassOpacity: number;
  setGlassOpacity: (value: number) => void;
  /** Ekranda uygulanan özel renkler (kaydedilmemiş olabilir). */
  customTheme: CustomTheme | null;
  /** Kaydedilmiş özel renkler; "geri al" bunu geri yükler. */
  savedCustomTheme: CustomTheme | null;
  /** Anlık önizleme — yalnızca ekrana uygular. */
  previewCustomTheme: (colors: Partial<CustomTheme>) => void;
  /** Önizlemeyi kalıcı hale getirir. */
  saveCustomTheme: () => void;
  /** Özel temayı bırakıp indigo'ya döner. */
  resetCustomTheme: () => void;
  /** Kaydedilmiş renklere geri döner (kaydet düğmesi olmadan). */
  revertCustomTheme: () => void;
  /** Sunucudan gelen kaydedilmiş temayı uygula. */
  adoptSavedCustomTheme: (theme: CustomTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const PALETTES: Palette[] = [
  "indigo",
  "forest",
  "ocean",
  "sand",
  "berry",
  "custom",
];

const CUSTOM_STORAGE_KEY = "adaptime-custom-theme";
const GLASS_OPACITY_KEY = "adaptime-glass-opacity";

function readPalette(): Palette {
  const saved = localStorage.getItem("adaptime-palette") as Palette | null;
  return saved && PALETTES.includes(saved) ? saved : "indigo";
}

function readGlassOpacity(): number {
  const raw = localStorage.getItem(GLASS_OPACITY_KEY);
  const n = raw == null ? 20 : Number(raw);
  if (!Number.isFinite(n)) return 20;
  return Math.min(100, Math.max(20, Math.round(n)));
}

function readCustomTheme(): CustomTheme | null {
  try {
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CustomTheme>;
    if (typeof parsed.primary === "string" && isHexColor(parsed.primary)) {
      // Eski kayıtlarda yalnız iki renk var; kalanlar temaya göre türetilir.
      return normaliseCustomTheme(parsed);
    }
  } catch {
    /* bozuk kayıt: yok say */
  }
  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("adaptime-theme") as Theme | null;
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  });
  const [palette, setPalette] = useState<Palette>(readPalette);
  const [contrast, setContrast] = useState<Contrast>(() =>
    localStorage.getItem("adaptime-contrast") === "high" ? "high" : "normal",
  );
  const [colorblind, setColorblind] = useState<boolean>(
    () => localStorage.getItem("adaptime-colorblind") === "1",
  );
  const [glassOpacity, setGlassOpacity] = useState<number>(readGlassOpacity);
  const [savedCustomTheme, setSavedCustomTheme] = useState<CustomTheme | null>(
    readCustomTheme,
  );
  const [customTheme, setCustomTheme] = useState<CustomTheme | null>(
    readCustomTheme,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.palette = palette;
    root.dataset.contrast = contrast;
    root.dataset.colorblind = colorblind ? "1" : "0";
    localStorage.setItem("adaptime-theme", theme);
    localStorage.setItem("adaptime-palette", palette);
    localStorage.setItem("adaptime-contrast", contrast);
    localStorage.setItem("adaptime-colorblind", colorblind ? "1" : "0");

    /* Telefon/PWA çubukları (durum çubuğu + navigasyon çubuğu) seçili
       temanın zeminini boyar. Sabit indigo kalırsa kum/orman gibi
       paletlerde ekranın kenarları mor kalır. */
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const paint = () => {
        const bg = getComputedStyle(root).backgroundColor;
        if (bg && bg !== "rgba(0, 0, 0, 0)") meta.setAttribute("content", bg);
        else meta.setAttribute("content", theme === "dark" ? "#100e15" : "#f1eee7");
      };
      paint();
      // Renk geçişleri bitmeden okumamak için bir sonraki karede tekrar.
      // Özel tema değişkenleri ayrı effect'te uygulandığı için iki kare bekle.
      const raf = requestAnimationFrame(() => requestAnimationFrame(paint));
      return () => cancelAnimationFrame(raf);
    }
  }, [theme, palette, contrast, colorblind, customTheme]);

  // Cam (liquid) şeffaflık: 20-100. 100 = varsayılan görünüm.
  // Bu effect yüzey renklerinin tek sahibi: custom-theme effect'i bu 4 değişkeni
  // bilerek atlar; böylece mount sırası yüzünden varsayılan değer ezilmez.
  useEffect(() => {
    const root = document.documentElement;
    const v = Math.min(100, Math.max(20, glassOpacity));
    const t = (v - 20) / 80; // 0..1
    const blurMult = (0.08 + t * 0.92).toFixed(3);
    const fill = (0.18 + t * 0.82).toFixed(3);

    root.style.setProperty("--glass-strength", String(t));
    root.style.setProperty("--glass-blur-mult", blurMult);
    root.style.setProperty("--glass-fill", fill);
    localStorage.setItem(GLASS_OPACITY_KEY, String(v));

    const SURFACE_VARS = ["--surface", "--card", "--popover", "--sidebar"] as const;
    const baseMap: Partial<Record<(typeof SURFACE_VARS)[number], string>> = {};

    if (palette === "custom" && customTheme) {
      const vars = customThemeVars(customTheme);
      for (const name of SURFACE_VARS) baseMap[name] = vars[name];
    } else {
      // Önce olası inline override'ları temizle ki gerçek (tema/palet) değeri okuyalım.
      for (const name of SURFACE_VARS) root.style.removeProperty(name);
      const cs = getComputedStyle(root);
      for (const name of SURFACE_VARS) baseMap[name] = cs.getPropertyValue(name).trim();
    }

    for (const name of SURFACE_VARS) {
      const base = baseMap[name];
      if (!base) continue;
      if (v >= 100) {
        // %100: custom modda baz rengi geri yaz, değilse stylesheet'e bırak.
        if (palette === "custom" && customTheme) root.style.setProperty(name, base);
        else root.style.removeProperty(name);
      } else {
        root.style.setProperty(
          name,
          `color-mix(in srgb, ${base} ${Math.round(Number(fill) * 100)}%, transparent)`,
        );
      }
    }
  }, [glassOpacity, theme, palette, contrast, colorblind, customTheme]);

  /* Özel tema satır içi değişken olarak yazılır: iki CSS dosyasındaki
     palet bloklarını da geçersiz kılar, böylece tema bütün uygulamada
     tutarlı kalır. Palet "custom" değilken satır içi değerler silinir.
     NOT: --surface/--card/--popover/--sidebar cam-opacity effect'inde yönetilir. */
  useEffect(() => {
    const root = document.documentElement;
    const SURFACE_VARS = new Set(["--surface", "--card", "--popover", "--sidebar"]);
    if (palette === "custom" && customTheme) {
      const vars = customThemeVars(customTheme);
      for (const [key, value] of Object.entries(vars)) {
        if (SURFACE_VARS.has(key)) continue;
        root.style.setProperty(key, value);
      }
    } else {
      for (const key of CUSTOM_VAR_KEYS) {
        if (SURFACE_VARS.has(key)) continue;
        root.style.removeProperty(key);
      }
    }
  }, [palette, customTheme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const previewCustomTheme = useCallback((colors: Partial<CustomTheme>) => {
    setCustomTheme(normaliseCustomTheme(colors));
  }, []);

  const saveCustomTheme = useCallback(() => {
    if (!customTheme) return;
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customTheme));
    setSavedCustomTheme(customTheme);
  }, [customTheme]);

  const revertCustomTheme = useCallback(() => {
    setCustomTheme(savedCustomTheme);
  }, [savedCustomTheme]);

  const resetCustomTheme = useCallback(() => {
    localStorage.removeItem(CUSTOM_STORAGE_KEY);
    setSavedCustomTheme(null);
    setCustomTheme(null);
    setPalette("indigo");
  }, []);

  const adoptSavedCustomTheme = useCallback((next: CustomTheme) => {
    const normalized = normaliseCustomTheme(next);
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(normalized));
    setSavedCustomTheme(normalized);
    setCustomTheme(normalized);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggle,
        palette,
        setPalette,
        contrast,
        setContrast,
        colorblind,
        setColorblind,
        glassOpacity,
        setGlassOpacity,
        customTheme,
        savedCustomTheme,
        previewCustomTheme,
        saveCustomTheme,
        revertCustomTheme,
        resetCustomTheme,
        adoptSavedCustomTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
