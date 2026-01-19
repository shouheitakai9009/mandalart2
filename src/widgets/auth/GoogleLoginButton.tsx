"use client";

import { FcGoogle } from "react-icons/fc";
import { Button } from "@/ui/button";

interface GoogleLoginButtonProps {
  onLogin: () => void;
}

export function GoogleLoginButton({ onLogin }: GoogleLoginButtonProps) {
  return (
    <Button
      onClick={onLogin}
      variant="outline"
      className="w-full h-12 text-base font-medium border-2 hover:bg-neutral-100 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
    >
      <FcGoogle className="w-5 h-5 mr-3" />
      Google でログイン
    </Button>
  );
}
