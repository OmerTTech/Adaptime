import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { ApiError, authApi } from "@/services/api";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  loginWithEmail: (idToken: string, name?: string) => Promise<void>;
  loginWithGoogle: (idToken: string) => Promise<void>;
  logout: () => void;
}

const TOKEN_KEY = "adaptime-token";
const USER_KEY = "adaptime-user";

/** Son bilinen profil: açılışta ağ beklemeden ekranı çizmek için. */
function readCachedUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<User> | null;
    if (!parsed || typeof parsed.id !== "string") return null;
    return {
      id: parsed.id,
      email: String(parsed.email ?? ""),
      name: String(parsed.name ?? ""),
      avatar: parsed.avatar,
    };
  } catch {
    return null;
  }
}

function cacheUser(user: User | null) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {
    /* depolama kapalı: önbellek atlanır */
  }
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Jeton varsa ekran hemen açılır: profil önbellekten gelir, doğrulama
  // arka planda yapılır. Böylece açılışta "Yükleniyor…" ekranı görünmez.
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY),
  );
  const [user, setUser] = useState<User | null>(() => readCachedUser());
  const [isLoading, setIsLoading] = useState(
    () => Boolean(localStorage.getItem(TOKEN_KEY)) && !readCachedUser(),
  );

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (!savedToken) {
      setIsLoading(false);
      return;
    }

    let alive = true;
    authApi
      .getMe(savedToken)
      .then((userData) => {
        if (!alive) return;
        setUser(userData);
        setToken(savedToken);
        cacheUser(userData);
      })
      .catch((error: unknown) => {
        if (!alive) return;
        // Jeton gerçekten geçersizse oturumu kapat; ağ hatasında önbellekle devam et.
        const status = error instanceof ApiError ? error.status : 0;
        if (status === 401 || status === 403) {
          localStorage.removeItem(TOKEN_KEY);
          cacheUser(null);
          setUser(null);
          setToken(null);
        }
      })
      .finally(() => {
        if (alive) setIsLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const loginWithEmail = useCallback(
    async (idToken: string, name?: string) => {
      const result = await authApi.emailLogin({ idToken, name });
      localStorage.setItem(TOKEN_KEY, result.token);
      cacheUser(result.user);
      setToken(result.token);
      setUser(result.user);
    },
    [],
  );

  const loginWithGoogle = useCallback(async (idToken: string) => {
    const result = await authApi.googleLogin({ idToken });
    localStorage.setItem(TOKEN_KEY, result.token);
    cacheUser(result.user);
    setToken(result.token);
    setUser(result.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    cacheUser(null);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, loginWithEmail, loginWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
