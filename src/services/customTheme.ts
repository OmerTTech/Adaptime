/**
 * Özel tema: kullanıcı 4 rengi seçer, kalan tokenlar bu renklerden türetilir.
 *
 * Renkler tek tek bağımsızdır: arka planı değiştirmek kart rengini veya
 * vurgu ışığını değiştirmez. Cam etkisi korunur — kart ve yüzey renkleri
 * saydam (rgba) yazılır, böylece arkasındaki blur görünür kalır.
 */

export interface CustomTheme {
  /** Ana renk: butonlar, seçili durumlar, grafikler. */
  primary: string;
  /** Sayfa zemini. */
  background: string;
  /** Kart / panel rengi (saydamlık burada eklenir). */
  surface: string;
  /** Vurgu ışığı: sol üst köşedeki hale ve ikincil vurgular. */
  accent: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function isHexColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = isHexColor(hex) ? hex.slice(1) : "6366f1";
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function toHex(value: number): string {
  return clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");
}

/** a → b karışımı; weight b'nin payıdır (0..1). */
export function mix(a: string, b: string, weight: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  const w = clamp(weight, 0, 1);
  return `#${toHex(x.r + (y.r - x.r) * w)}${toHex(x.g + (y.g - x.g) * w)}${toHex(
    x.b + (y.b - x.b) * w,
  )}`;
}

export function withAlpha(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

/** Göreli parlaklık (0 = siyah, 1 = beyaz). */
export function luminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function readableOn(hex: string): string {
  return luminance(hex) > 0.55 ? "#14111c" : "#ffffff";
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return { h: h * 360, s, l };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 1);
  const lum = clamp(l, 0, 1);
  const c = (1 - Math.abs(2 * lum - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lum - c / 2;
  const seg = Math.floor(hue / 60) % 6;
  const rgb = [
    [c, x, 0],
    [x, c, 0],
    [0, c, x],
    [0, x, c],
    [x, 0, c],
    [c, 0, x],
  ][seg];
  const [r, g, b] = rgb.map((v) => (v + m) * 255);
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Eksik alanları temaya uygun varsayılanlarla doldurur (eski kayıtlar dahil). */
export function normaliseCustomTheme(
  theme: Partial<CustomTheme> | null | undefined,
): CustomTheme {
  const background = isHexColor(theme?.background ?? "")
    ? (theme!.background as string)
    : "#100e15";
  const primary = isHexColor(theme?.primary ?? "")
    ? (theme!.primary as string)
    : "#a99cff";
  const dark = luminance(background) < 0.45;
  const surface = isHexColor(theme?.surface ?? "")
    ? (theme!.surface as string)
    : mix(background, "#ffffff", dark ? 0.12 : 0.85);
  const accent = isHexColor(theme?.accent ?? "")
    ? (theme!.accent as string)
    : primary;
  return { primary, background, surface, accent };
}

export function isCompleteCustomTheme(
  theme: Partial<CustomTheme> | null | undefined,
): theme is CustomTheme {
  return (
    !!theme &&
    isHexColor(theme.primary ?? "") &&
    isHexColor(theme.background ?? "") &&
    isHexColor(theme.surface ?? "") &&
    isHexColor(theme.accent ?? "")
  );
}

export function customThemeVars(input: CustomTheme): Record<string, string> {
  const theme = normaliseCustomTheme(input);
  const bg = theme.background;
  const primary = theme.primary;
  const accent = theme.accent;
  const surface = theme.surface;
  const dark = luminance(bg) < 0.45;
  const text = dark ? "#f4f3f8" : "#16151c";
  const textMuted = mix(text, bg, dark ? 0.42 : 0.44);
  const cardAlpha = dark ? 0.62 : 0.74;
  const surfaceAlpha = dark ? 0.5 : 0.62;
  const hoverAlpha = dark ? 0.68 : 0.9;
  const border = dark ? withAlpha("#ffffff", 0.09) : withAlpha("#1f1c19", 0.09);
  const hover = mix(primary, dark ? "#ffffff" : "#000000", 0.18);
  const veil = dark
    ? "linear-gradient(180deg, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0) 36%, rgba(0, 0, 0, 0.42) 100%)"
    : "linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 40%, rgba(0, 0, 0, 0.06) 100%)";

  return {
    "--primary": primary,
    "--primary-hover": hover,
    "--primary-foreground": readableOn(primary),
    "--primary-soft": mix(accent, "#ffffff", 0.55),
    "--primary-bright": mix(accent, "#ffffff", 0.3),
    "--ring": withAlpha(primary, 0.4),
    "--chart-1": primary,
    "--chart-2": mix(primary, "#ffffff", 0.35),
    "--chart-3": accent,
    "--chart-4": mix(accent, "#f0bd83", 0.55),
    "--chart-5": mix(primary, "#f0a0ba", 0.5),

    "--background": bg,
    "--foreground": text,
    "--text": text,
    "--text-muted": textMuted,
    "--background-veil": veil,

    /* Cam yüzeyler: renk seçilir, saydamlık korunur. */
    "--card": withAlpha(surface, cardAlpha),
    "--card-foreground": text,
    "--popover": withAlpha(surface, dark ? 0.92 : 0.94),
    "--popover-foreground": text,
    "--surface": withAlpha(surface, surfaceAlpha),
    "--surface-hover": withAlpha(mix(surface, text, 0.08), hoverAlpha),
    "--secondary": withAlpha(text, 0.06),
    "--secondary-foreground": text,
    "--muted": withAlpha(text, 0.05),
    "--muted-foreground": textMuted,
    "--accent": withAlpha(primary, dark ? 0.16 : 0.12),
    "--accent-foreground": text,
    "--border": border,
    "--hairline": border,
    "--input": dark ? withAlpha("#ffffff", 0.12) : withAlpha("#1f1c19", 0.14),
    "--sidebar": withAlpha(surface, dark ? 0.6 : 0.5),
    "--sidebar-foreground": text,
    "--sidebar-primary": primary,
    "--sidebar-accent": withAlpha(primary, 0.14),
    "--sidebar-border": border,
    "--sidebar-ring": withAlpha(primary, 0.4),
    "--scrollbar-thumb": withAlpha(text, 0.26),
    "--scrollbar-thumb-hover": withAlpha(text, 0.46),

    /* Sol üstteki renkli hale artık vurgu renginden gelir. */
    "--ambient-1": withAlpha(mix(accent, "#ffffff", 0.08), dark ? 0.56 : 0.5),
    "--ambient-2": withAlpha(mix(primary, "#ffffff", 0.28), dark ? 0.42 : 0.38),
    "--ambient-3": withAlpha(mix(accent, "#000000", 0.25), dark ? 0.3 : 0.26),
    "--ambient-4": withAlpha(mix(primary, bg, 0.45), dark ? 0.34 : 0.28),
  };
}

/** Tema değişince eski satır içi değerleri temizlemek için anahtar listesi. */
export const CUSTOM_VAR_KEYS = Object.keys(
  customThemeVars({
    primary: "#6366f1",
    background: "#100e15",
    surface: "#2a2733",
    accent: "#7e56e8",
  }),
);
