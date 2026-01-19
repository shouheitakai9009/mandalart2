import { Target, TrendingUp, Calendar } from "lucide-react";
import { FeatureItem } from "@/ui/feature-item";
import { MandalartLogo } from "@/ui/mandalart-logo";

const FEATURES = [
  {
    icon: <Target className="w-7 h-7" />,
    title: "目標を構造化",
    description: "9×9のグリッドで大きな目標を小さなアクションに分解",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: "進捗を可視化",
    description: "達成率をリアルタイムで確認してモチベーションを維持",
  },
  {
    icon: <Calendar className="w-7 h-7" />,
    title: "週次で振り返り",
    description: "毎週の成果を自動で記録、継続的な成長をサポート",
  },
] as const;

export function BrandSection() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-coral to-turquoise items-center justify-end">
      <div className="flex flex-col justify-between h-full max-w-2xl w-full p-12">
        <div className="flex items-center gap-5">
          <MandalartLogo size={72} />
          <div>
            <h1 className="text-5xl font-bold text-white">Mandalart</h1>
            <p className="text-white/80 text-xl">目標達成への第一歩</p>
          </div>
        </div>

        <div className="space-y-8">
          {FEATURES.map((feature) => (
            <FeatureItem
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              variant="light"
            />
          ))}
        </div>

        <p className="text-white/60 text-base">
          大谷翔平選手も使用した目標達成メソッド
        </p>
      </div>
    </div>
  );
}
