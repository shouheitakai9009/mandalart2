"use client";

import { useEffect, useCallback } from "react";
import { useAtom, useAtomValue } from "jotai";
import {
  authStateAtom,
  currentUserAtom,
  isAuthenticatedAtom,
  isLoadingAtom,
} from "@/store/authAtom";
import { createClient } from "@/lib/supabase/client";
import type { UseAuthReturn } from "@/types/auth";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

export function useAuth(): UseAuthReturn {
  const [authState, setAuthState] = useAtom(authStateAtom);
  const currentUser = useAtomValue(currentUserAtom);
  const isAuthenticated = useAtomValue(isAuthenticatedAtom);
  const isLoading = useAtomValue(isLoadingAtom);

  const supabase = createClient();

  // 認証状態の変更を監視
  useEffect(() => {
    // 初期セッションを取得
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setAuthState({
          user: session.user,
          session,
          status: "authenticated",
          error: null,
        });
      } else {
        setAuthState({
          user: null,
          session: null,
          status: "unauthenticated",
          error: null,
        });
      }
    });

    // 認証状態の変更をリッスン
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, session: Session | null) => {
        if (event === "SIGNED_IN" && session) {
          setAuthState({
            user: session.user,
            session,
            status: "authenticated",
            error: null,
          });
        } else if (event === "SIGNED_OUT") {
          setAuthState({
            user: null,
            session: null,
            status: "unauthenticated",
            error: null,
          });
        } else if (event === "TOKEN_REFRESHED" && session) {
          setAuthState({
            user: session.user,
            session,
            status: "authenticated",
            error: null,
          });
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, setAuthState]);

  // Google ログイン
  const signInWithGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setAuthState((prev) => ({
        ...prev,
        error: {
          message: error.message,
          code: error.code,
        },
      }));
    }
  }, [supabase, setAuthState]);

  // サインアウト
  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthState((prev) => ({
        ...prev,
        error: {
          message: error.message,
          code: error.code,
        },
      }));
    }
  }, [supabase, setAuthState]);

  return {
    user: authState.user,
    currentUser,
    status: authState.status,
    isAuthenticated,
    isLoading,
    error: authState.error,
    signInWithGoogle,
    signOut,
  };
}
