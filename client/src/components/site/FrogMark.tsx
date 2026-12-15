import { cn } from "@/lib/utils";

/** Small frog-on-a-lily-pad logo mark used in the header, footer and icons. */
export function FrogMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="Frogish logo: a frog on a lily pad"
    >
      <path d="M32 32 L3.8 42.3 A30 30 0 1 1 60.2 42.3 Z" fill="#3f9156" />
      <path
        d="M32 32 L32 2 M32 32 L10 12 M32 32 L54 12"
        stroke="#6fbb80"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity=".5"
      />
      <circle cx="23" cy="17" r="7.5" fill="#8cc35f" />
      <circle cx="41" cy="17" r="7.5" fill="#8cc35f" />
      <ellipse cx="32" cy="30" rx="17" ry="14" fill="#8cc35f" />
      <circle cx="23" cy="17.5" r="5" fill="#fffdf4" />
      <circle cx="41" cy="17.5" r="5" fill="#fffdf4" />
      <circle cx="23" cy="18.7" r="2.4" fill="#1c3f31" />
      <circle cx="41" cy="18.7" r="2.4" fill="#1c3f31" />
      <circle cx="22" cy="17.2" r="0.9" fill="#fffdf4" />
      <circle cx="40" cy="17.2" r="0.9" fill="#fffdf4" />
      <path
        d="M25 33 Q32 38.5 39 33"
        fill="none"
        stroke="#2c5c46"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="33" r="2.2" fill="#f29db9" opacity=".65" />
      <circle cx="46" cy="33" r="2.2" fill="#f29db9" opacity=".65" />
    </svg>
  );
}
