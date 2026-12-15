import { useMemo } from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BubblesProps {
  count?: number;
  tone?: "light" | "dark";
  className?: string;
}

const LANES = [4, 12, 21, 30, 39, 49, 58, 67, 75, 83, 90, 96];

/** Soft bubbles that drift upward. Purely decorative. */
export function Bubbles({ count = 10, tone = "light", className }: BubblesProps) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 8 + ((i * 37) % 26);
        const left = (LANES[i % LANES.length] + ((i * 5) % 7)) % 100;
        const duration = 12 + ((i * 13) % 11);
        const delay = -((i * 7.3) % duration);
        const drift = (i % 2 === 0 ? 1 : -1) * (10 + ((i * 3) % 24));
        return { id: i, size, left, duration, delay, drift };
      }),
    [count]
  );

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          className={cn("bubble", tone === "dark" && "bubble-dark")}
          style={
            {
              width: bubble.size,
              height: bubble.size,
              left: `${bubble.left}%`,
              animationDuration: `${bubble.duration}s`,
              animationDelay: `${bubble.delay}s`,
              "--drift": `${bubble.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
