"use client";

import { useAuthContext } from "@/providers/AuthProvider";
import { BrandSection, LoginCard } from "@/widgets/auth";

export default function LoginPage() {
  const { signInWithGoogle, isLoading, error } = useAuthContext();

  return (
    <div className="flex min-h-screen w-full">
      <BrandSection />

      <div className="flex-1 flex items-center justify-center lg:justify-start p-8 bg-neutral-50">
        <div className="w-full max-w-md lg:ml-12">
          <LoginCard
            onLogin={signInWithGoogle}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
