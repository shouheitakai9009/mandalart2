"use client";

import { FcGoogle } from "react-icons/fc";
import { Loader2 } from "lucide-react";
import { Button } from "@/ui/button";

interface GoogleLoginButtonProps {
  onLogin: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function GoogleLoginButton({
  onLogin,
  disabled = false,
  isLoading = false,
}: GoogleLoginButtonProps) {
  return (
    <Button
      onClick={onLogin}
      variant="outline"
      disabled={disabled || isLoading}
      className="w-full h-12 text-base font-medium border-2 hover:bg-neutral-100 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 mr-3 animate-spin" />
          ログイン中...
        </>
      ) : (
        <>
          <FcGoogle className="w-5 h-5 mr-3" />
          Google でログイン
        </>
      )}
    </Button>
  );
}
