import { atom } from "jotai";
import type { AuthState, AuthStatus, AuthError, AuthUser } from "@/types/auth";
import type { User, Session } from "@supabase/supabase-js";
import { transformUser } from "@/lib/supabase/transform";

/**
 * 認証状態の初期値
 */
export const initialAuthState: AuthState = {
  user: null,
  session: null,
  status: "loading",
  error: null,
};

/**
 * 認証状態を管理するプライマリatom
 */
export const authStateAtom = atom<AuthState>(initialAuthState);

/**
 * ユーザー情報を取得する派生atom
 */
export const userAtom = atom<User | null>((get) => get(authStateAtom).user);

/**
 * セッション情報を取得する派生atom
 */
export const sessionAtom = atom<Session | null>(
  (get) => get(authStateAtom).session
);

/**
 * 認証ステータスを取得する派生atom
 */
export const authStatusAtom = atom<AuthStatus>(
  (get) => get(authStateAtom).status
);

/**
 * エラー情報を取得する派生atom
 */
export const authErrorAtom = atom<AuthError | null>(
  (get) => get(authStateAtom).error
);

/**
 * 認証済みかどうかを判定する派生atom
 */
export const isAuthenticatedAtom = atom<boolean>(
  (get) => get(authStateAtom).status === "authenticated"
);

/**
 * ローディング中かどうかを判定する派生atom
 */
export const isLoadingAtom = atom<boolean>(
  (get) => get(authStateAtom).status === "loading"
);

/**
 * 変換されたユーザー情報を取得する派生atom
 */
export const currentUserAtom = atom<AuthUser | null>((get) =>
  transformUser(get(authStateAtom).user)
);
