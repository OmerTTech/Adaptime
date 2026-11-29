import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { I18nProvider, useI18n } from "@/i18n";
import AmbientField from "@/components/layout/AmbientField";
import LoginPage from "@/pages/LoginPage";
import TodayPage from "@/pages/TodayPage";
import SharedPlanPage from "@/pages/SharedPlanPage";

/** `?p=<jeton>`: oturum açmadan görülen salt-okunur plan (4.1). */
const SHARED_TOKEN = new URLSearchParams(window.location.search).get("p");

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

  return <TodayPage />;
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
