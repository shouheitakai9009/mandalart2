import type { User } from "@supabase/supabase-js";
import type { AuthUser, TransformUser } from "@/types/auth";

/**
 * Supabase User を AuthUser に変換する
 */
export const transformUser: TransformUser = (user: User | null): AuthUser | null => {
  if (!user) return null;

  const { user_metadata } = user;

  return {
    id: user.id,
    email: user.email,
    name: user_metadata?.full_name || user_metadata?.name,
    avatarUrl: user_metadata?.avatar_url,
  };
};
