"use client";

import { Target, TrendingUp, Calendar, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/ui/card";
import { FeatureBadge } from "@/ui/feature-badge";
import { MandalartLogo } from "@/ui/mandalart-logo";
import { GoogleLoginButton } from "./GoogleLoginButton";
import type { AuthError } from "@/types/auth";

const MOBILE_FEATURES = [
  {
    icon: <Target className="w-4 h-4 text-coral" />,
    label: "目標を9×9グリッドで構造化",
    colorClass: "bg-coral/10",
  },
  {
    icon: <TrendingUp className="w-4 h-4 text-turquoise" />,
    label: "進捗をリアルタイムで可視化",
    colorClass: "bg-turquoise/10",
  },
  {
    icon: <Calendar className="w-4 h-4 text-sunny" />,
    label: "週次で自動振り返り",
    colorClass: "bg-sunny/10",
  },
] as const;

interface LoginCardProps {
  onLogin: () => void;
  isLoading?: boolean;
  error?: AuthError | null;
}

export function LoginCard({
  onLogin,
  isLoading = false,
  error = null,
}: LoginCardProps) {
  return (
    <Card className="w-full max-w-md shadow-xl border-0">
      <CardHeader className="text-center space-y-4 pb-2">
        <MobileLogo />
        <CardTitle className="text-2xl font-bold text-neutral-800">
          ログイン
        </CardTitle>
        <CardDescription className="text-neutral-500">
          Google アカウントで簡単にはじめましょう
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 pt-4">
        {error && <ErrorMessage message={error.message} />}

        <GoogleLoginButton onLogin={onLogin} isLoading={isLoading} />

        <Divider />

        <p className="text-center text-sm text-neutral-500">
          アカウントをお持ちでない場合も
          <br />
          Google ログインで自動的に作成されます
        </p>

        <MobileFeatureList />
      </CardContent>
    </Card>
  );
}

function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-lg">
      <AlertCircle className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

function MobileLogo() {
  return (
    <div className="lg:hidden flex justify-center mb-4">
      <MandalartLogo size={36} />
    </div>
  );
}

function Divider() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-neutral-200" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-white px-2 text-neutral-400">または</span>
      </div>
    </div>
  );
}

function MobileFeatureList() {
  return (
    <div className="lg:hidden pt-6 space-y-4">
      {MOBILE_FEATURES.map((feature) => (
        <FeatureBadge
          key={feature.label}
          icon={feature.icon}
          label={feature.label}
          colorClass={feature.colorClass}
        />
      ))}
    </div>
  );
}
