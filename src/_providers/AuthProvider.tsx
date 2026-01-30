"use client";

import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "lendsqr-auth";

type AuthContextValue = {
  isAuthenticated: boolean;
  userEmail?: string;
  login: (email: string, password: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getInitialAuthState() {
  if (typeof window === "undefined") {
    return { isAuthenticated: false, userEmail: undefined };
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return { isAuthenticated: false, userEmail: undefined };
  }

  try {
    const parsed = JSON.parse(stored) as { email?: string };
    return { isAuthenticated: true, userEmail: parsed.email };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return { isAuthenticated: false, userEmail: undefined };
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [{ isAuthenticated, userEmail }, setAuthState] = useState(() =>
    getInitialAuthState(),
  );

  const login = useCallback((email: string, password: string) => {
    if (!email || !password) return;
    setAuthState({ isAuthenticated: true, userEmail: email });
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ email }));
    }
  }, []);

  const logout = useCallback(() => {
    setAuthState({ isAuthenticated: false, userEmail: undefined });
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, userEmail, login, logout }),
    [isAuthenticated, login, logout, userEmail],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
