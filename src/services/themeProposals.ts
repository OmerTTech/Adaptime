/**
 * Renk önerisi üreticisi.
 *
 * Elimizdeki renklerden (ana renk + zemin) renk çarkı kurallarına göre
 * 3 uyumlu tema üretir: komşu, zıt ve üçlü. Kullanıcı birini seçip
 * önizler, beğenirse kaydeder. Kural tabanlıdır: çevrimdışı da çalışır.
 */

import {
  hexToHsl,
  hslToHex,
  isHexColor,
  luminance,
  mix,
  normaliseCustomTheme,
  type CustomTheme,
} from "./customTheme";

export interface ThemeProposal {
  id: string;
  /** Önerinin kısa adı (çeviri anahtarı). */
  name: string;
  theme: CustomTheme;
}

function deriveSurface(background: string, accent: string): string {
  const dark = luminance(background) < 0.45;
  const base = mix(background, "#ffffff", dark ? 0.12 : 0.85);
  return mix(base, accent, dark ? 0.16 : 0.08);
}

/** Zemin tonunu koruyup tonu verilen açıya kaydırır. */
function shiftBackground(background: string, hueShift: number): string {
  const { h, s, l } = hexToHsl(background);
  if (s < 0.04) return background;
  return hslToHex(h + hueShift, Math.min(0.9, s), l);
}

export function suggestThemes(
  base: Partial<CustomTheme>,
  variation = Math.random(),
): ThemeProposal[] {
  const theme = normaliseCustomTheme(base);
  const { h, s } = hexToHsl(theme.primary);
  const jitter = (variation * 2 - 1) * 14;
  const sat = Math.max(0.3, Math.min(0.92, s));

  const make = (
    hueOffset: number,
    accentSat: number,
    name: string,
    id: string,
  ): ThemeProposal => {
    const accent = hslToHex(h + hueOffset + jitter, accentSat, 0.58);
    const background = shiftBackground(theme.background, hueOffset * 0.12);
    const primary = hslToHex(
      h + hueOffset / 6,
      sat,
      luminance(background) < 0.45 ? 0.72 : 0.5,
    );
    return {
      id,
      name,
      theme: {
        primary,
        background,
        surface: deriveSurface(background, accent),
        accent,
      },
    };
  };

  return [
    make(32, Math.min(0.85, sat + 0.1), "Yakın tonlar", "analog"),
    make(180, Math.min(0.9, sat + 0.18), "Zıt vurgu", "complement"),
    make(120, Math.max(0.35, sat - 0.1), "Üçlü denge", "triad"),
  ];
}

/** Kullanıcının seçtiği anlık renkleri öneri tabanı olarak toparlar. */
export function proposalBase(input: Partial<CustomTheme>): CustomTheme {
  const theme = normaliseCustomTheme(input);
  return {
    primary: isHexColor(theme.primary) ? theme.primary : "#6366f1",
    background: theme.background,
    surface: theme.surface,
    accent: theme.accent,
  };
}
