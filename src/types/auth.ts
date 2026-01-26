import type { User, Session } from "@supabase/supabase-js";

/**
 * 認証状態を表す型
 */
export type AuthStatus = "authenticated" | "unauthenticated" | "loading";

/**
 * 認証エラーを表す型
 */
export interface AuthError {
  message: string;
  code?: string;
}

/**
 * 認証状態の完全な型
 */
export interface AuthState {
  user: User | null;
  session: Session | null;
  status: AuthStatus;
  error: AuthError | null;
}

/**
 * 簡略化されたユーザー情報
 */
export interface AuthUser {
  id: string;
  email: string | undefined;
  name: string | undefined;
  avatarUrl: string | undefined;
}

/**
 * useAuth フックの戻り値型
 */
export interface UseAuthReturn {
  user: User | null;
  currentUser: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: AuthError | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

/**
 * User から AuthUser への変換関数の型
 */
export type TransformUser = (user: User | null) => AuthUser | null;
