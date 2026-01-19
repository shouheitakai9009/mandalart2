import type { ReactNode } from "react";

interface FeatureBadgeProps {
  icon: ReactNode;
  label: string;
  colorClass: string;
}

export function FeatureBadge({ icon, label, colorClass }: FeatureBadgeProps) {
  return (
    <div className="flex items-center gap-3 text-sm text-neutral-600">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}
      >
        {icon}
      </div>
      <span>{label}</span>
    </div>
  );
}
