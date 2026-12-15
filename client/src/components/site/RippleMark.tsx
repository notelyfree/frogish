import { cn } from "@/lib/utils";

/** Concentric ripple rings used as a soft decorative accent. */
export function RippleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={cn("ripple-mark", className)}>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="60" cy="60" rx="58" ry="46" opacity=".2" />
        <ellipse cx="60" cy="60" rx="44" ry="34" opacity=".3" />
        <ellipse cx="60" cy="60" rx="30" ry="22" opacity=".42" />
        <ellipse cx="60" cy="60" rx="16" ry="11" opacity=".55" />
      </g>
    </svg>
  );
}
