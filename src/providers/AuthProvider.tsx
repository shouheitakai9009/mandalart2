"use client";

import { createContext, useContext, type ReactNode } from "react";
import { Provider as JotaiProvider } from "jotai";
import { useAuth } from "@/hooks/useAuth";
import type { UseAuthReturn } from "@/types/auth";

const AuthContext = createContext<UseAuthReturn | null>(null);

interface AuthProviderInnerProps {
  children: ReactNode;
}

function AuthProviderInner({ children }: AuthProviderInnerProps) {
  const auth = useAuth();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <JotaiProvider>
      <AuthProviderInner>{children}</AuthProviderInner>
    </JotaiProvider>
  );
}

export function useAuthContext(): UseAuthReturn {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
