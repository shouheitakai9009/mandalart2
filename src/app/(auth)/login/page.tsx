"use client";

import { BrandSection, LoginCard } from "@/widgets/auth";

export default function LoginPage() {
  const handleGoogleLogin = () => {
    // TODO: Supabase Auth 実装時に Google ログイン処理を追加
    console.log("Google login clicked");
  };

  return (
    <div className="flex min-h-screen w-full">
      <BrandSection />

      <div className="flex-1 flex items-center justify-center lg:justify-start p-8 bg-neutral-50">
        <div className="w-full max-w-md lg:ml-12">
          <LoginCard onLogin={handleGoogleLogin} />
        </div>
      </div>
    </div>
  );
}
