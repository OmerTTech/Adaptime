import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider, FIREBASE_CONFIGURED } from "@/services/firebase";
import { Clock } from "lucide-react";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function firebaseErrorMessage(code: string | undefined): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "E-posta veya şifre hatalı.";
    case "auth/invalid-email":
      return "Geçersiz e-posta adresi.";
    case "auth/weak-password":
      return "Şifre en az 6 karakter olmalı.";
    case "auth/email-already-in-use":
      return "Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.";
    case "auth/unauthorized-domain":
      return "Bu domain Firebase'de yetkili değil. Firebase Console → Authentication → Settings → Authorized domains'e sitenizi ekleyin.";
    case "auth/network-request-failed":
      return "Ağ hatası. İnternet bağlantınızı kontrol edin.";
    case "auth/missing-password":
      return "Şifre gerekli.";
    default:
      return code
        ? `Giriş başarısız (${code}). Lütfen tekrar deneyin.`
        : "Giriş başarısız. Lütfen tekrar deneyin.";
  }
}

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "login") setError(null);
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsLoading(true);
    setError(null);

    try {
      let credential;
      if (mode === "register") {
        if (!name) {
          setError("Lütfen adınızı girin.");
          return;
        }
        if (password !== confirmPassword) {
          setError("Şifreler eşleşmiyor.");
          return;
        }
        credential = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        await updateProfile(credential.user, { displayName: name });
      } else {
        credential = await signInWithEmailAndPassword(auth, email, password);
      }
      const idToken = await credential.user.getIdToken();
      if (!credential.user.displayName) {
        await updateProfile(credential.user, { displayName: name || undefined });
      }
      await loginWithEmail(idToken, mode === "register" ? name : undefined);
    } catch (err) {
      console.error("[Email] giriş hatası:", err);
      if (err instanceof TypeError) {
        setError(
          "Sunucuya ulaşılamadı. Backend ayakta mı ve CORS allowlist'inde bu site var mı kontrol edin."
        );
      } else {
        setError(firebaseErrorMessage((err as { code?: string })?.code));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setIsGoogleLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      await loginWithGoogle(idToken);
    } catch (err) {
      console.error("[Google] giriş hatası:", err);
      const code = (err as { code?: string })?.code;
      if (err instanceof TypeError) {
        // Firebase girişi başarılı ama kendi API'miz kapalı (ERR_CONNECTION_REFUSED).
        setError(
          "Google hesabın doğrulandı ama sunucuya ulaşılamadı. API çalışmıyor: `npm run dev:server` ile 3001 portunu başlatıp tekrar dene.",
        );
      } else if (code === "auth/unauthorized-domain") {
        setError(
          "Netlify domain'i Firebase'de yetkili degil. Firebase Console → Authentication → Settings → Authorized domains'e adaptime.netlify.app ekleyin."
        );
      } else {
        setError(
          code
            ? `Google ile giriş başlatılamadı (${code}). Lütfen tekrar deneyin.`
            : "Google ile giriş başlatılamadı. Lütfen tekrar deneyin."
        );
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-y-auto px-3 py-6 sm:px-6">
      <div className="panel glow-edge animate-enter grid w-full max-w-5xl overflow-hidden lg:grid-cols-[1.04fr_1fr]">
        <div className="p-6 sm:p-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(150deg,var(--primary),color-mix(in_oklab,var(--primary)_55%,var(--primary-bright)))] shadow-[0_16px_34px_-16px_var(--primary)]">
              <Clock size={20} strokeWidth={2.2} className="text-primary-foreground" />
            </div>
            <div>
              <p className="text-[17px] font-semibold tracking-tight text-text">
                Adaptime
              </p>
              <p className="text-[11.5px] text-text-muted">
                ADHD dostu rutin asistanı
              </p>
            </div>
          </div>

          <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-text sm:text-[30px]">
            {mode === "login" ? "Tekrar hoş geldin." : "Bugün başla."}
          </h1>
          <p className="mt-2 mb-7 text-[13.5px] leading-relaxed text-text-muted">
            Planını kur, odağını koru, günü kapat. Fazlası yok.
          </p>

        {FIREBASE_CONFIGURED && (
          <div className="mb-4">
            <div className="flex justify-center">
              {isGoogleLoading ? (
                <div className="text-sm text-text-muted py-3">
                  Google ile bağlanılıyor...
                </div>
              ) : (
                <button
                  onClick={handleGoogleLogin}
                  className="ghost-btn w-full py-3.5 text-[13.5px] font-medium"
                >
                  <GoogleIcon />
                  Google ile Giriş Yap
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-text-muted">veya</span>
              <div className="flex-1 h-px bg-border" />
            </div>
          </div>
        )}

        <div className="mb-5 flex rounded-full border border-border/70 bg-surface/60 p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`tap flex-1 py-2 rounded-full text-sm font-medium ${
                mode === m
                  ? "bg-[linear-gradient(135deg,var(--primary),color-mix(in_oklab,var(--primary)_76%,var(--primary-bright)))] text-primary-foreground shadow-[0_6px_18px_-10px_var(--primary)]"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {m === "login" ? "Giriş Yap" : "Kayıt Ol"}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {mode === "register" && (
            <div>
              <label className="text-xs text-text-muted mb-1 block">
                Adınız
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ömer"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-2xl bg-background/60 border border-border/80 text-text transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/40"
                required
              />
            </div>
          )}

          <div>
            <label className="text-xs text-text-muted mb-1 block">
              E-posta
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="omer@example.com"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
          </div>

          <div>
            <label className="text-xs text-text-muted mb-1 block">Şifre</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
              minLength={6}
            />
          </div>

          {mode === "register" && (
            <div>
              <label className="text-xs text-text-muted mb-1 block">
                Şifre (Tekrar)
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
                minLength={6}
              />
            </div>
          )}

          {error && <p className="text-sm text-danger">{error}</p>}

          <button
            type="submit"
            disabled={isLoading || !FIREBASE_CONFIGURED}
            className="tap w-full rounded-2xl bg-[linear-gradient(135deg,var(--primary),color-mix(in_oklab,var(--primary)_74%,var(--primary-bright)))] py-3 font-semibold text-primary-foreground shadow-[0_14px_30px_-14px_var(--primary)] hover:brightness-105 disabled:opacity-50"
          >
            {isLoading
              ? "Giriş yapılıyor..."
              : mode === "login"
                ? "Giriş Yap"
                : "Hesap Oluştur"}
          </button>

          {!FIREBASE_CONFIGURED && (
            <p className="text-xs text-text-muted text-center">
              Firebase yapılandırması eksik olduğu için giriş kapalı.
            </p>
          )}
        </form>
        </div>

        {/* Sağ vitrin — geniş ekranlarda sakin bir vaat */}
        <div className="login-stage relative hidden lg:block">
          <div className="relative z-10 flex h-full min-h-[600px] flex-col justify-between p-10 text-white">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-white/55">
              Sakin · Net · Nazik
            </p>
            <div>
              <h2 className="display text-white">
                Günü değil,
                <br />
                ritmini kur.
              </h2>
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-white/75">
                Karmaşık panolar yok. Sadece bugün, sıradaki adım ve seni
                yormayan bir akış.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Odak", "Rutin", "Günlük"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/12 px-3 py-1.5 text-[11.5px] font-medium text-white/90 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}