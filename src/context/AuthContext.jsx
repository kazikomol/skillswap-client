"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const check = async (attempt = 0) => {
      try {
        const data = await api("/api/auth/me");
        if (!cancelled) {
          setUser(data.user);
          setLoading(false);
        }
      } catch {
        // A cold serverless start can fail the first check; retry once
        // before treating the visitor as logged out.
        if (attempt === 0 && !cancelled) {
          await new Promise((resolve) => setTimeout(resolve, 1200));
          if (!cancelled) check(1);
          return;
        }
        if (!cancelled) {
          setUser(null);
          setLoading(false);
        }
      }
    };
    check();
    return () => { cancelled = true; };
  }, []);

  const login = async (email, password) => {
    const data = await api("/api/auth/login", { method: "POST", body: { email, password } });
    setUser(data.user);
    return data.user;
  };

  const register = async (form) => {
    const data = await api("/api/auth/register", { method: "POST", body: form });
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    await api("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
