interface MandalartLogoProps {
  size?: number;
  className?: string;
}

const COLORS = [
  "#00A896", // deep teal
  "#F77F00", // vivid orange
  "#7B2CBF", // deep purple
  "#E63946", // bold red
  "#D62828", // deep coral (center)
  "#2EC4B6", // strong cyan
  "#FCBF49", // golden yellow
  "#9D4EDD", // bright purple
  "#118AB2", // deep blue
] as const;

export function MandalartLogo({ size = 40, className }: MandalartLogoProps) {
  const cellSize = size / 3;
  const gap = size * 0.05;
  const cellInner = cellSize - gap;
  const radius = size * 0.06;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={className}
      aria-label="Mandalart Logo"
    >
      {COLORS.map((color, index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;
        const x = col * cellSize + gap / 2;
        const y = row * cellSize + gap / 2;

        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={cellInner}
            height={cellInner}
            rx={radius}
            ry={radius}
            fill={color}
          />
        );
      })}
    </svg>
  );
}
