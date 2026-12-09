import { useEffect, useRef } from "react";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { I18nProvider, useI18n } from "@/i18n";
import AmbientField from "@/components/layout/AmbientField";
import LoginPage from "@/pages/LoginPage";
import TodayPage from "@/pages/TodayPage";
import SharedPlanPage from "@/pages/SharedPlanPage";
import { accountabilityApi } from "@/services/api";
import type { AppearanceSettings } from "@/types";
import { isHexColor, normaliseCustomTheme } from "@/services/customTheme";

/** `?p=<jeton>`: oturum açmadan görülen salt-okunur plan (4.1). */
const SHARED_TOKEN = new URLSearchParams(window.location.search).get("p");

function AppearanceSync() {
  const { token } = useAuth();
  const {
    theme,
    setTheme,
    palette,
    setPalette,
    glassOpacity,
    setGlassOpacity,
    savedCustomTheme,
    adoptSavedCustomTheme,
  } = useTheme();
  const hydrated = useRef(false);
  const lastSent = useRef("");

  // Sunucudan görünüm tercihlerini çek (cihazlar arası senkron).
  useEffect(() => {
    if (!token) {
      hydrated.current = false;
      lastSent.current = "";
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const s = await accountabilityApi.getSettings(token);
        if (cancelled) return;
        const a = (s as any).appearance as AppearanceSettings | null | undefined;
        if (a) {
          if (a.theme === "light" || a.theme === "dark") setTheme(a.theme);
          if (a.palette) setPalette(a.palette);
          if (typeof a.glassOpacity === "number") setGlassOpacity(a.glassOpacity);
          if (a.customTheme && isHexColor(a.customTheme.primary)) {
            adoptSavedCustomTheme(normaliseCustomTheme(a.customTheme));
          }
          // Hydrate sonrası aynı değerleri geri yazmayı engelle.
          lastSent.current = JSON.stringify({
            theme: a.theme ?? theme,
            palette: a.palette ?? palette,
            glassOpacity: typeof a.glassOpacity === "number" ? a.glassOpacity : glassOpacity,
            customTheme: a.customTheme ?? null,
          } satisfies AppearanceSettings);
        }
      } catch {
        /* çevrimdışı/hata: yerel ayarlar geçerli */
      } finally {
        if (!cancelled) hydrated.current = true;
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Değişiklikleri sunucuya yaz (debounce). Yalnızca KAYDEDİLMİŞ özel tema senkronlanır.
  useEffect(() => {
    if (!token || !hydrated.current) return;
    const appearance: AppearanceSettings = {
      theme,
      palette,
      glassOpacity,
      customTheme: savedCustomTheme ?? null,
    };
    const payload = JSON.stringify(appearance);
    if (payload === lastSent.current) return;
    const t = setTimeout(() => {
      lastSent.current = payload;
      void accountabilityApi.updateSettings({ appearance } as any, token).catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [token, theme, palette, glassOpacity, savedCustomTheme]);

  return null;
}

function AppContent() {
  const { user, isLoading } = useAuth();
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="boot-screen">
        <div className="flex flex-col items-center gap-3">
          <span className="boot-mark" aria-hidden="true" />
          <span className="text-sm text-text-muted">{t("common.loading")}</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <>
      <AppearanceSync />
      <TodayPage />
    </>
  );
}

function App() {
  if (SHARED_TOKEN) {
    return (
      <I18nProvider>
        <ThemeProvider>
          <AmbientField />
          <SharedPlanPage token={SHARED_TOKEN} />
        </ThemeProvider>
      </I18nProvider>
    );
  }

  return (
    <I18nProvider>
      <ThemeProvider>
        <AuthProvider>
          <AmbientField />
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </I18nProvider>
  );
}

export default App;
