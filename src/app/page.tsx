import Link from "next/link";
import { Target, TrendingUp, Calendar, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/ui/button";
import { MandalartLogo } from "@/ui/mandalart-logo";
import { FeatureItem } from "@/ui/feature-item";

const FEATURES = [
  {
    icon: <Target className="w-7 h-7" />,
    title: "目標を構造化",
    description: "9×9のグリッドで大きな目標を小さなアクションに分解。何をすべきかが一目でわかります。",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: "進捗を可視化",
    description: "達成率をリアルタイムで確認。小さな成功を積み重ねてモチベーションを維持できます。",
  },
  {
    icon: <Calendar className="w-7 h-7" />,
    title: "継続をサポート",
    description: "クラウド同期で複数デバイスからアクセス。いつでもどこでも目標を確認できます。",
  },
] as const;

const BENEFITS = [
  "大谷翔平選手も活用した目標達成メソッド",
  "複数のマンダラートを作成・管理",
  "Google アカウントで簡単ログイン",
  "完全無料で利用可能",
] as const;

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MandalartLogo size={36} />
            <span className="text-xl font-bold text-neutral-800">Mandalart</span>
          </div>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              ログイン
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left: Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-turquoise/10 text-turquoise mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">目標達成をサポート</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-800 leading-tight mb-6">
                夢を
                <span className="text-transparent bg-clip-text bg-linear-to-r from-coral to-turquoise">
                  81のアクション
                </span>
                に変える
              </h1>

              <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-xl mx-auto lg:mx-0">
                マンダラートは、大きな目標を達成可能な小さなステップに分解する思考整理ツールです。
                あなたの夢を具体的なアクションプランに変換しましょう。
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto bg-linear-to-r from-coral to-turquoise hover:opacity-90 text-white border-0">
                    無料で始める
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    詳しく見る
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="flex-1 flex justify-center">
              <div className="relative">
                {/* Decorative background */}
                <div className="absolute -inset-4 bg-linear-to-br from-coral/20 to-turquoise/20 rounded-3xl blur-2xl" />

                {/* Mini Mandalart Preview */}
                <div className="relative bg-white rounded-2xl shadow-xl p-6 border border-neutral-200">
                  <div className="grid grid-cols-3 gap-2 w-64 h-64">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
                          i === 4
                            ? "bg-linear-to-br from-coral to-turquoise text-white shadow-lg"
                            : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                        }`}
                      >
                        {i === 4 ? "目標" : `要素${i + 1}`}
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-sm text-neutral-500 mt-4">
                    中心に目標、周囲に要素を配置
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
              なぜマンダラートが効果的なのか
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              シンプルな9×9のグリッドが、複雑な目標を達成可能なタスクに変換します
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors"
              >
                <FeatureItem
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  variant="dark"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-linear-to-br from-coral to-turquoise">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                今すぐ始めよう
              </h2>
              <ul className="space-y-4">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-white/80 shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full">
                <div className="flex items-center gap-4 mb-6">
                  <MandalartLogo size={48} />
                  <div>
                    <h3 className="text-xl font-bold text-neutral-800">Mandalart</h3>
                    <p className="text-neutral-500">目標達成への第一歩</p>
                  </div>
                </div>
                <p className="text-neutral-600 mb-6">
                  Google アカウントで簡単にログインして、今日から目標達成の旅を始めましょう。
                </p>
                <Link href="/login" className="block">
                  <Button className="w-full bg-linear-to-r from-coral to-turquoise hover:opacity-90 text-white border-0" size="lg">
                    Google で始める
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-neutral-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MandalartLogo size={28} />
            <span className="text-white font-medium">Mandalart</span>
          </div>
          <p className="text-neutral-400 text-sm">
            © {new Date().getFullYear()} Mandalart. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
