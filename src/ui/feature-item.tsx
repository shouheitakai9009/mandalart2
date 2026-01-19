import type { ReactNode } from "react";

interface FeatureItemProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "light" | "dark";
}

export function FeatureItem({
  icon,
  title,
  description,
  variant = "light",
}: FeatureItemProps) {
  const isLight = variant === "light";

  return (
    <div className="flex items-start gap-5">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
          isLight ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"
        }`}
      >
        {icon}
      </div>
      <div>
        <h3
          className={`font-semibold text-xl ${
            isLight ? "text-white" : "text-neutral-800"
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-base ${
            isLight ? "text-white/70" : "text-neutral-500"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
